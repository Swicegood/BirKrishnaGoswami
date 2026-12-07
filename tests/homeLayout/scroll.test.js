import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

let mockLayout;
jest.mock('../../hooks/useAppLayout', () => ({ __esModule: true, default: () => mockLayout }));
jest.mock('../../components/Themed', () => ({ Text: require('react-native').Text, View: require('react-native').View }));
jest.mock('../../components/GuageView', () => ({ children }) => children);
jest.mock('../../app/api/notifications', () => () => null);
jest.mock('../../app/api/firebase', () => ({ db: {} }));
jest.mock('firebase/firestore', () => ({
  collection: jest.fn(), query: jest.fn(), getDocs: jest.fn(async () => ({ forEach: () => {} })),
}));
jest.mock('react-native-snap-carousel', () => ({
  __esModule: true,
  default: props => require('react').createElement('CarouselHost', props),
  Pagination: () => null,
}));
jest.mock('@react-native-async-storage/async-storage', () => ({ getItem: jest.fn(async () => null) }));
jest.mock('../../utils/logger', () => ({ info: jest.fn(), error: jest.fn() }));
jest.mock('expo-router', () => ({
  Link: ({ children, ...props }) => require('react').createElement('RouteLink', props, children),
}));

import Home from '@home-under-test';

const expected = ['AUDIO', 'PICTURES', 'DEITIES', 'TEMPLES', 'BLOG', 'SEARCH VIDEOS',
  'RECENT UPLOADS', 'QUOTES', 'BOOKS', 'VYASA PUJA', 'VP BOOKS', 'MEMORIES'];
const originalOS = Platform.OS;
global.IS_REACT_ACT_ENVIRONMENT = true;
let tree;
afterEach(async () => {
  if (tree) await act(async () => tree.unmount());
  tree = null;
  Platform.OS = originalOS;
});

for (const os of ['ios', 'android', 'web']) {
  test(`${os}: the carousel and all cards share one vertical scroll area, with the footer outside`, async () => {
    Platform.OS = os;
    mockLayout = { width: 844, height: 260, orientation: 'LANDSCAPE', isExpanded: true };
    await act(async () => { tree = renderer.create(<Home />); });
    const scroll = tree.root.findByType(ScrollView);
    expect(scroll.props.horizontal).not.toBe(true);
    expect(scroll.findAllByType('CarouselHost')).toHaveLength(1);
    const links = scroll.findAllByType('RouteLink');
    expect(links.map(link => link.findByType(Text).props.children)).toEqual(expected);
    expect(links.at(-1).props.href).toBe('/MemoriesScreen');
    expect(links.some(link => /LiveScreen/.test(link.props.href))).toBe(false);
    expect(tree.root.findAllByType('RouteLink').some(link => link.props.href === './LiveScreen')).toBe(true);
    expect(scroll.findAllByType(ScrollView)).toHaveLength(1);
    expect(StyleSheet.flatten(scroll.props.style).flex).toBe(1);
  });

  test.each([
    [390, 844, 390], [320, 640, 320], [844, 260, 730],
    [600, 200, 600], [720, 320, 705], [500, 260, 500], [1200, 700, 1200], [2048, 320, 2048],
  ])(`${os}: full-size card images and touch targets fit the %i×%i viewport (%i usable)`, async (width, height, usable) => {
    Platform.OS = os;
    mockLayout = { width, height, orientation: width > height ? 'LANDSCAPE' : 'PORTRAIT', isExpanded: width >= 600 };
    await act(async () => { tree = renderer.create(<Home />); });
    const scroll = tree.root.findByType(ScrollView);
    const grid = scroll.findAllByType(View).find(node => node.props.testID === 'home-grid');
    if (grid?.props.onLayout) {
      await act(async () => grid.props.onLayout({ nativeEvent: { layout: { width: usable, height } } }));
    }
    const rows = scroll.findAllByType(View).filter(node =>
      StyleSheet.flatten(node.props.style)?.flexDirection === 'row' && node.findAllByType('RouteLink').length > 0);
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) {
      const cards = row.findAllByType(TouchableOpacity);
      const widths = cards.map(card => StyleSheet.flatten(card.props.style).width);
      expect(widths.reduce((total, value) => total + value, 0)).toBeLessThanOrEqual(usable);
      for (const card of cards) {
        const image = card.findByType(Image);
        expect(StyleSheet.flatten(image.props.style).width).toBe(178);
        expect(StyleSheet.flatten(card.props.style).width).toBeGreaterThanOrEqual(178);
      }
    }
    expect(rows.flatMap(row => row.findAllByType('RouteLink').map(link => link.findByType(Text).props.children))).toEqual(expected);
    // Scrolling fixes the short-height case without shrinking the existing hero.
    const carousel = scroll.findByType('CarouselHost');
    const expectedWidth = width > height ? width * (os === 'web' || width >= 600 ? 0.8 : 0.25) : width;
    expect(carousel.props.sliderWidth).toBeCloseTo(expectedWidth);
    expect(carousel.props.itemWidth).toBeCloseTo(expectedWidth);
    const slide = carousel.props.renderItem({ item: carousel.props.data[0], index: 0 });
    const imageStyle = slide.props.children.props.children.props.style;
    expect(imageStyle.width).toBeCloseTo(expectedWidth);
    const expectedHeight = os === 'web' || width >= 600 ? expectedWidth * 0.346 + 5
      : width > height ? expectedWidth * 0.346 : 160;
    expect(imageStyle.height).toBeCloseTo(expectedHeight);
    expect(carousel.props.containerCustomStyle.height).toBeCloseTo(expectedHeight);
    const pagination = scroll.findAllByType(View).find(node => node.props.testID === 'home-pagination');
    const paginationStyle = StyleSheet.flatten(pagination.props.style);
    expect(paginationStyle.bottom).toBe(0);
    expect(paginationStyle.top).toBeUndefined();
    expect(pagination.props.pointerEvents).toBe('none');
  });
}
