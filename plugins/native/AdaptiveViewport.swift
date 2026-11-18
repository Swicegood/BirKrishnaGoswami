import UIKit

// Use one continuous pane for this app's existing single-pane navigation. The
// React controller stays mounted as the pane changes, preserving audio and state.
func bkgAvailableFrame(in bounds: CGRect, avoiding regions: [CGRect]) -> CGRect {
  var candidates = [bounds]
  for region in regions {
    candidates = candidates.flatMap { rect -> [CGRect] in
      let cut = rect.intersection(region)
      guard !cut.isNull, !cut.isEmpty else { return [rect] }
      return [
        CGRect(x: rect.minX, y: rect.minY, width: cut.minX - rect.minX, height: rect.height),
        CGRect(x: cut.maxX, y: rect.minY, width: rect.maxX - cut.maxX, height: rect.height),
        CGRect(x: rect.minX, y: rect.minY, width: rect.width, height: cut.minY - rect.minY),
        CGRect(x: rect.minX, y: cut.maxY, width: rect.width, height: rect.maxY - cut.maxY),
      ].filter { $0.width > 0 && $0.height > 0 }
    }
  }
  return candidates.enumerated().max { lhs, rhs in
    let leftArea = lhs.element.width * lhs.element.height
    let rightArea = rhs.element.width * rhs.element.height
    return leftArea == rightArea ? lhs.offset > rhs.offset : leftArea < rightArea
  }?.element ?? .zero
}

@available(iOS 27.1, *)
final class BKGAdaptiveViewportView: UIView {
  private var placement: [NSLayoutConstraint] = []
  private var previousBounds = CGRect.null
  private var previousInsets = UIEdgeInsets.zero

  func install(_ content: UIView) {
    content.translatesAutoresizingMaskIntoConstraints = false
    addSubview(content)
    placement = [
      content.leadingAnchor.constraint(equalTo: leadingAnchor),
      content.topAnchor.constraint(equalTo: topAnchor),
      content.widthAnchor.constraint(equalToConstant: 0),
      content.heightAnchor.constraint(equalToConstant: 0),
    ]
    NSLayoutConstraint.activate(placement)
    setNeedsUpdateConstraints()
  }

  override func updateConstraints() {
    // UIKit tracks these reads here and invalidates constraints when the fold or
    // camera changes, even when the window bounds stay exactly the same.
    let regions = reservedRegions(kind: .division) + reservedRegions(kind: .occlusion)
    let frame = bkgAvailableFrame(
      in: safeAreaLayoutGuide.layoutFrame,
      avoiding: regions.filter(\.isActive).map(\.frame))
    if placement.count == 4 {
      for (constraint, value) in zip(placement, [frame.minX, frame.minY, frame.width, frame.height]) {
        if constraint.constant != value { constraint.constant = value }
      }
    }
    super.updateConstraints()
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    if previousBounds != bounds || previousInsets != safeAreaInsets {
      previousBounds = bounds
      previousInsets = safeAreaInsets
      setNeedsUpdateConstraints()
    }
  }

  override func safeAreaInsetsDidChange() {
    super.safeAreaInsetsDidChange()
    setNeedsUpdateConstraints()
  }
}

@available(iOS 27.1, *)
final class BKGAdaptiveViewportController: UIViewController {
  private let content: UIViewController

  init(content: UIViewController) {
    self.content = content
    super.init(nibName: nil, bundle: nil)
  }

  required init?(coder: NSCoder) { fatalError("init(coder:) is unavailable") }

  override func loadView() { view = BKGAdaptiveViewportView() }

  override func viewDidLoad() {
    super.viewDidLoad()
    view.backgroundColor = UIColor(red: 0.60, green: 0.24, blue: 0.22, alpha: 1)
    addChild(content)
    (view as? BKGAdaptiveViewportView)?.install(content.view)
    content.didMove(toParent: self)
  }

  override var childForStatusBarStyle: UIViewController? { content }
  override var childForStatusBarHidden: UIViewController? { content }
  override var supportedInterfaceOrientations: UIInterfaceOrientationMask { content.supportedInterfaceOrientations }
  override var prefersHomeIndicatorAutoHidden: Bool { content.prefersHomeIndicatorAutoHidden }
}
