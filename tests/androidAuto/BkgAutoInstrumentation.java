package com.iskcon.birkrishnagoswami;

import android.app.Activity;
import android.app.Instrumentation;
import android.content.ComponentName;
import android.content.Intent;
import android.media.MediaMetadata;
import android.media.browse.MediaBrowser;
import android.media.session.MediaController;
import android.media.session.PlaybackState;
import android.os.Bundle;
import android.os.SystemClock;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/** Exercises Android Auto media browsing; phone mode additionally opens the real Activity. */
public class BkgAutoInstrumentation extends Instrumentation {
  private MediaBrowser browser;
  private MediaController controller;
  private String mode;
  private final StringBuilder evidence = new StringBuilder();
  @Override public void onCreate(Bundle arguments) {
    super.onCreate(arguments);
    mode = arguments == null ? null : arguments.getString("mode");
    selectionFolder = arguments == null ? null : arguments.getString("folder");
    selectionPage = arguments == null ? 0 : Integer.parseInt(arguments.getString("page", "0"));
    start();
  }
  private String selectionFolder;
  private int selectionPage;
  private void check(boolean condition, String message) {
    if (!condition) throw new AssertionError(message);
    evidence.append("PASS ").append(message).append('\n');
  }
  private void await(CountDownLatch latch, String message) throws Exception {
    check(latch.await(30, TimeUnit.SECONDS), message);
  }
  private List<MediaBrowser.MediaItem> children(String id) throws Exception {
    CountDownLatch latch = new CountDownLatch(1);
    final List<MediaBrowser.MediaItem>[] result = new List[1];
    runOnMainSync(() -> browser.subscribe(id, new MediaBrowser.SubscriptionCallback() {
      @Override public void onChildrenLoaded(String parent, List<MediaBrowser.MediaItem> list) {
        result[0] = list; latch.countDown();
      }
      @Override public void onError(String parent) { latch.countDown(); }
    }));
    await(latch, "browser response " + id);
    check(result[0] != null && !result[0].isEmpty(), "nonempty " + id);
    runOnMainSync(() -> browser.unsubscribe(id));
    return result[0];
  }
  private void waitForPlaying(String id) throws Exception {
    long deadline = SystemClock.elapsedRealtime() + 45000;
    do {
      MediaMetadata metadata = controller.getMetadata();
      PlaybackState state = controller.getPlaybackState();
      if (metadata != null && id.equals(metadata.getString(MediaMetadata.METADATA_KEY_MEDIA_ID)) &&
          state != null && state.getState() == PlaybackState.STATE_PLAYING) return;
      SystemClock.sleep(250);
    } while (SystemClock.elapsedRealtime() < deadline);
    throw new AssertionError("Playback did not start for " + id + "; state=" + controller.getPlaybackState());
  }
  @Override public void onStart() {
    Bundle report = new Bundle();
    int resultCode = Activity.RESULT_OK;
    try {
      CountDownLatch connected = new CountDownLatch(1);
      runOnMainSync(() -> {
        browser = new MediaBrowser(getTargetContext(), new ComponentName(getTargetContext(),
          "com.doublesymmetry.trackplayer.TrackPlayerPlaybackService"), new MediaBrowser.ConnectionCallback() {
            @Override public void onConnected() {
              controller = new MediaController(getTargetContext(), browser.getSessionToken());
              connected.countDown();
            }
            @Override public void onConnectionFailed() { connected.countDown(); }
          }, null);
        browser.connect();
      });
      await(connected, "connected without opening phone Activity");
      check(controller != null, "exported media service accepted browser");
      List<MediaBrowser.MediaItem> root = children(browser.getRoot());
      check(root.size() == 2, "two root categories");
      List<MediaBrowser.MediaItem> folders = children("bkg:library");
      check(folders.size() >= 100, "complete library folder list (" + folders.size() + ")");
      List<MediaBrowser.MediaItem> tracks = children(selectionFolder == null ? folders.get(0).getMediaId() : selectionFolder);
      while (tracks.get(0).isBrowsable()) {
        check(selectionPage < tracks.size(), "selected library page exists");
        tracks = children(tracks.get(selectionPage).getMediaId());
        selectionPage = 0;
      }
      check(tracks.size() > 0 && tracks.size() <= 60, "bounded playable sibling queue");
      for (MediaBrowser.MediaItem item : tracks) check(item.isPlayable(), "playable " + item.getDescription().getTitle());
      if (!"browse".equals(mode)) {
        int selectedIndex = Math.min(1, tracks.size() - 1);
        String selected = tracks.get(selectedIndex).getMediaId();
        controller.getTransportControls().playFromMediaId(selected, null);
        waitForPlaying(selected);
        check(true, "selected track resolved by media ID and began playback");
        check(controller.getQueue() != null && controller.getQueue().size() == tracks.size(), "native queue contains selected folder siblings");
        SystemClock.sleep(2500);
        check(controller.getPlaybackState().getPosition() > 500, "decoded stream advanced playback position");
        check(controller.getMetadata().getLong(MediaMetadata.METADATA_KEY_DURATION) > 0, "stream duration discovered");
        if ((controller.getPlaybackState().getActions() & PlaybackState.ACTION_SEEK_TO) != 0) {
          long seekPosition = Math.min(30000, controller.getMetadata().getLong(MediaMetadata.METADATA_KEY_DURATION) / 3);
          controller.getTransportControls().seekTo(seekPosition);
          SystemClock.sleep(1500);
          check(controller.getPlaybackState().getPosition() >= Math.max(0, seekPosition - 500), "car seek command");
        } else {
          check(true, "stream does not expose seeking to the car controller");
        }
        controller.getTransportControls().pause();
        SystemClock.sleep(750);
        check(controller.getPlaybackState().getState() == PlaybackState.STATE_PAUSED, "car pause command");
        controller.getTransportControls().play();
        waitForPlaying(selected);
        check(true, "car resume command");
        if (selectedIndex + 1 < tracks.size()) {
          controller.getTransportControls().skipToNext();
          waitForPlaying(tracks.get(selectedIndex + 1).getMediaId());
          check(true, "car next selected correct sibling");
          controller.getTransportControls().skipToPrevious();
          waitForPlaying(selected);
          check(true, "car previous selected correct sibling");
        } else {
          check(true, "single-track final page plays without requiring a next sibling");
        }
        // Recent and library IDs deliberately differ, preserving the selected queue context.
        List<MediaBrowser.MediaItem> recent = children("bkg:recent");
        controller.getTransportControls().playFromMediaId(recent.get(1).getMediaId(), null);
        waitForPlaying(recent.get(1).getMediaId());
        check(true, "recent category selection uses its own native queue");
        if ("phone".equals(mode)) {
          int queueSize = controller.getQueue().size();
          long position = controller.getPlaybackState().getPosition();
          Intent launch = getTargetContext().getPackageManager().getLaunchIntentForPackage(getTargetContext().getPackageName());
          check(launch != null, "phone launcher entry exists");
          Activity phone = startActivitySync(launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
          SystemClock.sleep(6000);
          check(phone != null && !phone.isFinishing(), "actual phone Activity remains open after car selection");
          waitForPlaying(recent.get(1).getMediaId());
          check(controller.getQueue().size() == queueSize, "opening phone preserves car queue");
          check(controller.getPlaybackState().getPosition() > position + 500, "opening phone preserves advancing car playback");
        }
        controller.getTransportControls().pause();
      }
    } catch (Throwable error) {
      resultCode = Activity.RESULT_CANCELED;
      evidence.append("FAIL ").append(error).append('\n');
    } finally {
      if (browser != null) runOnMainSync(() -> browser.disconnect());
      report.putString("stream", evidence.toString());
      finish(resultCode, report);
    }
  }
}
