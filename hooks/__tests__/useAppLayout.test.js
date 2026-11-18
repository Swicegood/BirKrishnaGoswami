import React, { useEffect, useState } from 'react';
import renderer, { act } from 'react-test-renderer';
import { Text, View } from 'react-native';
import useAppLayout, { AppLayoutProvider, fitMedia, layoutForSize } from '../useAppLayout';

it('updates for width-only and height-only resizes while preserving screen state', async () => {
  let mounts = 0;
  function Player() {
    const { width, height, orientation } = useAppLayout();
    const [track] = useState('track-7');
    useEffect(() => { mounts += 1; }, []);
    return <Text>{`${track}:${width}:${height}:${orientation}`}</Text>;
  }
  let tree;
  await act(async () => { tree = renderer.create(<AppLayoutProvider><Player /></AppLayoutProvider>); });
  const resize = async (width, height) => {
    await act(async () => tree.root.findByType(View).props.onLayout({ nativeEvent: { layout: { width, height } } }));
    expect(tree.root.findByType(Text).props.children).toBe(`track-7:${width}:${height}:${width > height ? 'LANDSCAPE' : 'PORTRAIT'}`);
  };
  await resize(360, 720);
  await resize(700, 720); // Unfolding can remain portrait.
  await resize(700, 320); // A fold can change height alone.
  await resize(360, 720);
  expect(mounts).toBe(1);
  await act(async () => tree.unmount());
});

it('treats a square inner viewport as expanded and keeps grids even', () => {
  expect(layoutForSize(700, 700).isExpanded).toBe(true);
  expect(layoutForSize(350, 700).isExpanded).toBe(false);
  for (const width of [280, 360, 600, 700, 840, 1000]) {
    expect(layoutForSize(width, 700).columns % 2).toBe(0);
  }
});

it('sizes content from its nearest screen viewport after navigation bars take space', async () => {
  function Screen() {
    const { width, height } = useAppLayout();
    return <Text>{`${width}:${height}`}</Text>;
  }
  let tree;
  await act(async () => {
    tree = renderer.create(<AppLayoutProvider><AppLayoutProvider><Screen /></AppLayoutProvider></AppLayoutProvider>);
  });
  const views = tree.root.findAllByType(View);
  await act(async () => {
    views[0].props.onLayout({ nativeEvent: { layout: { width: 1000, height: 700 } } });
    views[1].props.onLayout({ nativeEvent: { layout: { width: 900, height: 640 } } });
  });
  expect(tree.root.findByType(Text).props.children).toBe('900:640');
  await act(async () => tree.unmount());
});

it('keeps video inside compact, wide, square and partially folded bounds', () => {
  for (const [width, height] of [[360, 720], [720, 360], [700, 700], [700, 280], [280, 700], [0, 0]]) {
    const media = fitMedia(width, height);
    expect(media.width).toBeLessThanOrEqual(width);
    expect(media.height).toBeLessThanOrEqual(height + 0.001);
    expect(media.width).toBeGreaterThanOrEqual(0);
  }
});
