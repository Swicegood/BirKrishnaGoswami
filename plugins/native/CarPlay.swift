import CarPlay

// Keep one React surface across CarPlay-first launch and later phone connection.
// The staging window never becomes visible or key on the phone.
final class BKGBackgroundWindow: UIWindow {
  override func makeKeyAndVisible() {}
}

final class BKGReactNativeHost {
  static let shared = BKGReactNativeHost()
  private var content: UIViewController?

  func start(in window: UIWindow?, launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil) {
    if content == nil {
      guard let app = UIApplication.shared.delegate as? AppDelegate,
        let factory = app.reactNativeFactory else { return }
      let staging = BKGBackgroundWindow(frame: .zero)
      factory.startReactNative(withModuleName: "main", in: staging, launchOptions: launchOptions)
      content = staging.rootViewController
      staging.rootViewController = nil
    }
    if let window = window {
      window.rootViewController = content
      window.makeKeyAndVisible()
    }
  }
}

class BKGCarPlaySceneDelegate: UIResponder, CPTemplateApplicationSceneDelegate {
  private var playbackDelegate: CPTemplateApplicationSceneDelegate?

  func templateApplicationScene(_ scene: CPTemplateApplicationScene, didConnect controller: CPInterfaceController) {
    BKGReactNativeHost.shared.start(in: nil)
    // RNTP's public Obj-C scene delegate uses the same native player as the phone.
    guard let type = NSClassFromString("RNTPCarPlaySceneDelegate") as? NSObject.Type,
      let delegate = type.init() as? CPTemplateApplicationSceneDelegate else {
      let message = CPListItem(text: "Audio unavailable", detailText: "Please reconnect CarPlay.")
      message.isEnabled = false
      controller.setRootTemplate(CPListTemplate(title: "Audio", sections: [CPListSection(items: [message])]), animated: false, completion: nil)
      return
    }
    playbackDelegate = delegate
    delegate.templateApplicationScene?(scene, didConnect: controller)
  }

  func templateApplicationScene(_ scene: CPTemplateApplicationScene, didDisconnectInterfaceController controller: CPInterfaceController) {
    playbackDelegate?.templateApplicationScene?(scene, didDisconnectInterfaceController: controller)
    playbackDelegate = nil
    // Disconnecting a display must not stop audio or destroy the shared player.
  }
}
