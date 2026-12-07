import ReactNative, { NativeModules } from 'react-native';
import ViewTransformer from 'react-native-image-gallery/src/libraries/ViewTransformer';
import Gallery from 'react-native-image-gallery/src/Gallery';

const originalUIManager = NativeModules.UIManager;
beforeEach(() => {
  NativeModules.UIManager = null;
  // A host ref has a native tag at runtime. Keep the legacy path realistic so
  // this regression fails on its missing UIManager, not on our plain test ref.
  jest.spyOn(ReactNative, 'findNodeHandle').mockReturnValue(1);
});
afterEach(() => {
  NativeModules.UIManager = originalUIManager;
  jest.restoreAllMocks();
});

function viewer() {
  const instance = new ViewTransformer({
    ...ViewTransformer.defaultProps,
    contentAspectRatio: 1024 / 787,
    maxScale: 1024 / 393,
    enableResistance: false,
  });
  // Drive the real component's geometry and event handlers without a native window.
  instance.setState = update => { instance.state = { ...instance.state, ...update }; };
  instance.state = { ...instance.state, width: 393, height: 852 };
  return instance;
}

describe('photo measurement on the app’s Fabric architecture', () => {
  test('measures the host ref when the legacy native UIManager module is null', () => {
    const image = viewer();
    const measure = jest.fn(callback => callback(0, 0, 393, 852, 20, 100));
    image.setInnerViewRef({ measure });
    expect(() => image.measureLayout()).not.toThrow();
    expect(measure).toHaveBeenCalledTimes(1);
    expect([image.state.pageX, image.state.pageY]).toEqual([20, 100]);
  });

  test('layout and pinch-start measurement both use the current host view', () => {
    const image = viewer();
    const measure = jest.fn(callback => callback(0, 0, 393, 852, 10, 64));
    image.setInnerViewRef({ measure });
    image.onLayout({ nativeEvent: { layout: { width: 393, height: 852 } } });
    image.onResponderGrant({}, {});
    expect(measure).toHaveBeenCalledTimes(2);
    expect(image.state.pageY).toBe(64);
  });

  test('a detached view is safe while layout or gestures are winding down', () => {
    const image = viewer();
    image.setInnerViewRef(null);
    expect(() => image.measureLayout()).not.toThrow();
    expect(image.state.pageX).toBe(0);
  });

  test('a delayed callback from a detached or replaced view cannot change the pivot', () => {
    const image = viewer();
    let complete;
    image.setInnerViewRef({ measure: callback => { complete = callback; } });
    image.measureLayout();
    image.setInnerViewRef({ measure: jest.fn() });
    complete(0, 0, 393, 852, 200, 300);
    expect([image.state.pageX, image.state.pageY]).toEqual([0, 0]);
  });

  test.each([[NaN, 20], [20, Infinity], [-Infinity, 20]])('ignores invalid measured coordinates %p, %p', (x, y) => {
    const image = viewer();
    image.setInnerViewRef({ measure: callback => callback(0, 0, 393, 852, x, y) });
    image.measureLayout();
    expect([image.state.pageX, image.state.pageY]).toEqual([0, 0]);
  });
});

describe('supported zoom and gallery gestures remain available', () => {
  test.each([0.99, 1, 1.01, (1024 / 393) * 0.99, 1024 / 393, (1024 / 393) * 1.01, 4])('pinch scale %p stays finite and is not capped at fit-to-screen', scale => {
    const image = viewer();
    image.onResponderMove({}, {
      previousMoveX: 196.5, moveX: 196.5, previousMoveY: 426, moveY: 426,
      previousPinch: 200, pinch: 200 * scale,
    });
    expect(image.state.scale).toBeCloseTo(scale, 8);
    expect(Number.isFinite(image.state.translateX)).toBe(true);
    expect(Number.isFinite(image.state.translateY)).toBe(true);
  });

  test('double tap still targets the image’s original maximum zoom', () => {
    const image = viewer();
    image.animate = jest.fn();
    image.performDoubleTapUp(196.5, 426);
    const target = image.animate.mock.calls[0][0];
    expect(target.width() / image.contentRect().width()).toBeCloseTo(1024 / 393, 8);
  });

  test('one-finger pan at zoom retains its movement', () => {
    const image = viewer();
    image.state.scale = 2;
    image.onResponderMove({}, { previousMoveX: 100, moveX: 120, previousMoveY: 100, moveY: 110 });
    expect(image.state.translateX).toBe(10);
    expect(image.state.translateY).toBe(5);
  });

  test('pinches stay with the image; page navigation resumes at the fitted edge', () => {
    const image = viewer();
    const gallery = new Gallery({ ...Gallery.defaultProps, images: [{}, {}] });
    gallery.currentPage = 0;
    gallery.pageCount = 2;
    gallery.imageRefs.set(0, { getViewTransformerInstance: () => image });
    const swipe = { numberActiveTouches: 1, previousMoveX: 120, moveX: 100 };
    expect(gallery.shouldScrollViewPager({}, { ...swipe, numberActiveTouches: 2 })).toBe(false);
    image.state.scale = 2;
    expect(gallery.shouldScrollViewPager({}, swipe)).toBe(false);
    image.state.scale = 1;
    expect(gallery.shouldScrollViewPager({}, swipe)).toBe(true);
  });
});
