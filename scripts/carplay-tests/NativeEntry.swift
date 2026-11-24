import UIKit
import CarPlay
import AVFoundation
import Darwin

final class HarnessFactory {
  var starts = 0
  func startReactNative(withModuleName: String, in window: UIWindow?, launchOptions: [UIApplication.LaunchOptionsKey: Any]?) {
    starts += 1
    window?.rootViewController = UIViewController()
    window?.makeKeyAndVisible()
  }
}

enum CheckError: Error { case failed(String) }
func check(_ condition: @autoclosure () -> Bool, _ message: String) throws {
  if !condition() { throw CheckError.failed(message) }
}
func tap(_ item: CPListItem) throws {
  var completed = false
  try check(item.handler != nil, "row must have a real selection handler")
  item.handler?(item) { completed = true }
  try check(completed, "selection must finish its CarPlay completion")
}
func rows(_ template: CPListTemplate) -> [CPListItem] {
  template.sections.flatMap { $0.items.compactMap { $0 as? CPListItem } }
}

func selectTrackRow(_ title: String, in template: CPListTemplate) throws {
  for _ in 0..<1000 {
    let current = rows(template)
    try check(current.count <= CPListTemplate.maximumItemCount, "rendered rows must respect the vehicle limit")
    if let item = current.first(where: { $0.text == title }) { try tap(item); return }
    guard let next = current.first(where: { $0.userInfo as? String == "bkg-next-page" }) else {
      throw CheckError.failed("track is unreachable through native pages: " + title)
    }
    try tap(next)
  }
  throw CheckError.failed("pagination did not terminate")
}

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
  var window: UIWindow?
  var reactNativeFactory: HarnessFactory? = HarnessFactory()
  let player = AudioPlayer()
  var checks: [String] = []

  func application(_ app: UIApplication, didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
    DispatchQueue.main.async { self.run() }
    return true
  }

  func finish(_ error: Error? = nil) {
    let result: [String: Any] = ["passed": error == nil, "checks": checks,
      "error": error.map(String.init(describing:)) ?? "",
      "boundaries": ["Vehicle CPInterfaceController transport", "React Native factory startup", "Remote stream replaced by local PCM audio"],
      "realComponents": ["App CarPlay scene delegate", "RNTP CarPlay template renderer and selection handlers", "RNTP AudioPlayer", "AVPlayerEngine", "UIKit/CarPlay templates"]]
    let data = try! JSONSerialization.data(withJSONObject: result, options: [.prettyPrinted, .sortedKeys])
    let destination = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("carplay-native-result.json")
    try! data.write(to: destination)
    print(String(data: data, encoding: .utf8)!)
    exit(error == nil ? 0 : 1)
  }

  func trace(_ message: String) {
    print(message); fflush(stdout)
    let url = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("carplay-native-trace.txt")
    let previous = (try? String(contentsOf: url, encoding: .utf8)) ?? ""
    try? (previous + message + "\n").write(to: url, atomically: true, encoding: .utf8)
  }

  func run() {
    trace("entered app test")
    do {
      let url = Bundle.main.url(forResource: "catalog", withExtension: "json")!
      var categories = try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as! [[String: Any]]
      let audio = Bundle.main.url(forResource: "sample", withExtension: "wav")!.absoluteString
      func local(_ rows: [[String: Any]]) -> [[String: Any]] {
        rows.map { row in
          var copy = row
          if copy["url"] != nil { copy["url"] = audio }
          if let children = copy["children"] as? [[String: Any]] { copy["children"] = local(children) }
          return copy
        }
      }
      for i in categories.indices { categories[i]["items"] = local(categories[i]["items"] as! [[String: Any]]) }
      try AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio)
      BrowseTreeStore.shared.player = player
      BrowseTreeStore.shared.update(categories: categories)
      let vehicle = BKGVehicle()!
      let scene = BKGVehicleScene()!
      let delegate = BKGCarPlaySceneDelegate()
      trace("connecting CarPlay scene")
      delegate.templateApplicationScene(scene, didConnect: vehicle)
      try check(reactNativeFactory!.starts == 1, "CarPlay-first connection must start RN")
      try check(player.items.isEmpty, "browsing must not autoplay")
      trace("completed check")
      checks.append("CarPlay-first entry starts one host without autoplay")
      let tabs = vehicle.rootTemplate as! CPTabBarTemplate
      try check(tabs.templates.count == 2, "expected 2 tabs; got \(tabs.templates.count), native maximum \(CPTabBarTemplate.maximumTabCount)")
      let all = tabs.templates[1] as! CPListTemplate
      try check(rows(all).count >= 6, "expected 6 range rows; got \(rows(all).count), native maximum \(CPListTemplate.maximumItemCount)")
      trace("tapping last range")
      try tap(rows(all).last!)
      let lastPage = vehicle.topTemplate as! CPListTemplate
      try check(!rows(lastPage).isEmpty, "last page must contain track 501")
      trace("tapping last track")
      try tap(rows(lastPage).last!)
      try check((player.currentItem as? MediaItem)?.mediaId.hasSuffix("Track_500.mp3") == true, "track beyond first 100 must be selected exactly")
      trace("completed check")
      checks.append("Real list handlers reach and select track 501 beyond the list limit")
      try tap(rows(all)[1])
      let secondPage = vehicle.topTemplate as! CPListTemplate
      try selectTrackRow("Track 149", in: secondPage)
      try check(player.items.count == 501 && player.currentIndex == 149, "selected row must map to native sibling queue")
      try check((player.currentItem as? MediaItem)?.mediaId.hasSuffix("Track_149.mp3") == true, "selected media ID must match row")
      player.next()
      try check((player.currentItem as? MediaItem)?.mediaId.hasSuffix("Track_150.mp3") == true, "next follows selected page")
      player.previous()
      try check((player.currentItem as? MediaItem)?.mediaId.hasSuffix("Track_149.mp3") == true, "previous follows selected page")
      try selectTrackRow("Track 199", in: secondPage)
      try check(player.currentIndex == 199, "last row on second page must retain original queue index")
      player.next()
      try check((player.currentItem as? MediaItem)?.mediaId.hasSuffix("Track_200.mp3") == true, "next must cross display page boundaries")
      trace("completed check")
      checks.append("Selected row, whole collection queue, next/previous and page-boundary navigation agree")
      let phone = UIWindow(frame: UIScreen.main.bounds)
      BKGReactNativeHost.shared.start(in: phone)
      window = phone
      try check(phone.rootViewController != nil && reactNativeFactory!.starts == 1, "phone connection must reuse CarPlay host")
      trace("completed check")
      checks.append("Later phone connection reuses the existing root and host")
      let roots = BKGRootChanges(vehicle)
      delegate.templateApplicationScene(scene, didDisconnectInterfaceController: vehicle)
      BrowseTreeStore.shared.update(categories: categories)
      try check(BKGRootChanges(vehicle) == roots, "disconnected delegate must remove catalog observers")
      let again = BKGVehicle()!
      delegate.templateApplicationScene(scene, didConnect: again)
      try check(again.rootTemplate is CPTabBarTemplate && reactNativeFactory!.starts == 1, "reconnect restores browse UI without restarting playback host")
      trace("completed check")
      checks.append("Disconnect removes observers; reconnect retains catalog and player")
      let limitedDelegate = RNTPCarPlaySceneDelegate()
      let limitedVehicle = BKGVehicle()!
      limitedDelegate.templateApplicationScene(scene, didConnect: limitedVehicle)
      BKGSetVehicleRowLimit(5)
      limitedDelegate.sessionConfiguration(CPSessionConfiguration(delegate: limitedDelegate), limitedUserInterfacesChanged: .lists)
      let limitedTabs = limitedVehicle.rootTemplate as! CPTabBarTemplate
      let limitedAll = limitedTabs.templates[1] as! CPListTemplate
      try selectTrackRow("101–200", in: limitedAll)
      try selectTrackRow("Track 149", in: limitedVehicle.topTemplate as! CPListTemplate)
      try check(player.currentIndex == 149, "vehicle limit changes must preserve exact selection")
      BKGSetVehicleRowLimit(0)
      limitedDelegate.templateApplicationScene(scene, didDisconnectInterfaceController: limitedVehicle)
      checks.append("Changing the vehicle limit to five rows preserves all navigation and exact selection")
      DispatchQueue.main.asyncAfter(deadline: .now() + 2) {
        do {
          try check(self.player.state == .playing, "selected row must reach AVPlayer playback")
          self.player.pause()
          DispatchQueue.main.asyncAfter(deadline: .now() + 0.2) {
            do {
              try check(self.player.state != .playing, "native pause works without JS")
              self.player.play()
              DispatchQueue.main.asyncAfter(deadline: .now() + 0.2) {
                do {
                  try check(self.player.state == .playing, "native resume works without JS")
                  self.checks.append("Real AVPlayer reaches playback and handles native pause/resume without JS")
                  self.finish()
                } catch { self.finish(error) }
              }
            } catch { self.finish(error) }
          }
        } catch { self.finish(error) }
      }
    } catch { finish(error) }
  }
}
