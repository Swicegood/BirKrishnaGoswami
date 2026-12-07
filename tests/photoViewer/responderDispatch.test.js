import ViewTransformer from 'react-native-image-gallery/src/libraries/ViewTransformer';

// Use the responder props actually rendered onto the native View. Direct calls
// such as image.onResponderGrant(...) retain `this` and miss callback failures.
function viewer(props = {}) {
  const image = new ViewTransformer({
    ...ViewTransformer.defaultProps,
    contentAspectRatio: 1024 / 1229,
    maxScale: 1024 / 393,
    enableResistance: false,
    ...props,
  });
  image.setState = update => { image.state = { ...image.state, ...update }; };
  image.state = { ...image.state, width: 393, height: 852 };
  image.UNSAFE_componentWillMount();
  return { image, handlers: image.render().props };
}

function touchEvent(previousDistance, distance, timestamp, centerX = 196.5, previousCenterX = centerX) {
  const touchBank = [-1, 1].map(side => ({
    touchActive: true,
    currentPageX: centerX + side * distance / 2,
    previousPageX: previousCenterX + side * previousDistance / 2,
    currentPageY: 426,
    previousPageY: 426,
    currentTimeStamp: timestamp,
    previousTimeStamp: timestamp - 16,
  }));
  return {
    nativeEvent: { touches: touchBank },
    touchHistory: { touchBank, numberActiveTouches: 2, mostRecentTimeStamp: timestamp },
  };
}

beforeEach(() => jest.useFakeTimers());
afterEach(() => { jest.clearAllTimers(); jest.useRealTimers(); });

test('native responder grant starts the viewer and measures its current host ref', () => {
  const onTransformStart = jest.fn();
  const { image, handlers } = viewer({ onTransformStart });
  const measure = jest.fn(callback => callback(0, 0, 393, 852, 10, 64));
  image.setInnerViewRef({ measure });
  const grant = handlers.onResponderGrant;
  expect(() => grant(touchEvent(200, 200, 100))).not.toThrow();
  expect(onTransformStart).toHaveBeenCalledTimes(1);
  expect(image.state.responderGranted).toBe(true);
  expect(measure).toHaveBeenCalledTimes(1);
  expect([image.state.pageX, image.state.pageY]).toEqual([10, 64]);
  handlers.onResponderTerminate(touchEvent(200, 200, 116));
});

test.each([0.99, 1, 1.01, 1024 / 393, 4, 8])('native pinch dispatch supports scale %p without losing its viewer', scale => {
  const { image, handlers } = viewer();
  const grant = handlers.onResponderGrant;
  const move = handlers.onResponderMove;
  grant(touchEvent(200, 200, 100));
  expect(() => move(touchEvent(200, 200 * scale, 116))).not.toThrow();
  expect(image.state.scale).toBeCloseTo(scale, 8);
  expect(Number.isFinite(image.state.translateX)).toBe(true);
  expect(Number.isFinite(image.state.translateY)).toBe(true);
  handlers.onResponderRelease(touchEvent(200 * scale, 200 * scale, 132));
});

test('native move dispatch pans the zoomed image', () => {
  const { image, handlers } = viewer();
  image.state.scale = 2;
  const move = handlers.onResponderMove;
  expect(() => move(touchEvent(200, 200, 116, 216.5, 196.5))).not.toThrow();
  expect(image.state.scale).toBeCloseTo(2, 8);
  expect(image.state.translateX).toBeCloseTo(10, 8);
  handlers.onResponderTerminate(touchEvent(200, 200, 132));
});

test.each(['onResponderRelease', 'onResponderTerminate'])('%s dispatch preserves the transform release callback', handler => {
  const onTransformGestureReleased = jest.fn(() => true);
  const { image, handlers } = viewer({ onTransformGestureReleased });
  image.state = { ...image.state, scale: 2, translateX: 10, translateY: 5 };
  const release = handlers[handler];
  expect(() => release(touchEvent(200, 200, 132))).not.toThrow();
  expect(onTransformGestureReleased).toHaveBeenCalledWith({ scale: 2, translateX: 10, translateY: 5 });
});
