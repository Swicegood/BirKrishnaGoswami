package com.iskcon.birkrishnagoswami

import android.content.Context
import android.util.Log
import com.doublesymmetry.trackplayer.models.PlayerConfig
import com.doublesymmetry.trackplayer.models.PlayerCommand
import com.doublesymmetry.trackplayer.models.WakeMode

/** Runs before a car can start MediaLibraryService, including a fresh install. */
object BkgAutoCatalog {
  fun initialize(context: Context) {
    try {
      // RNTP 5.9.2's persisted browse format. Pin and test when upgrading RNTP.
      val prefs = context.getSharedPreferences("TrackPlayerPrefs", Context.MODE_PRIVATE)
      if (!prefs.contains("browse_tree")) {
        val tree = context.resources.openRawResource(R.raw.bkg_audio_catalog)
          .bufferedReader().use { it.readText() }
        prefs.edit().putString("browse_tree", tree).apply()
      }
      if (!prefs.contains("player_config")) {
        PlayerConfig(
          contentType = "speech",
          wakeMode = WakeMode.NETWORK,
          availableCommands = listOf(PlayerCommand.PLAY_PAUSE, PlayerCommand.NEXT,
            PlayerCommand.PREVIOUS, PlayerCommand.SEEK)
        ).store(context)
      }
    } catch (error: Exception) {
      Log.e("BkgAutoCatalog", "Unable to initialize Android Auto catalog", error)
    }
  }
}
