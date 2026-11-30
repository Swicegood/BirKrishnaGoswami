import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { FlatList } from 'react-native';
import { Link } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getDoc, getDocs } from 'firebase/firestore';
import FilesScreen from '../../app/FilesScreen';
import filenames from './fixtures/anandaVrindavanCampu.json';

jest.mock('expo-router', () => ({
  useLocalSearchParams: () => ({ category: 'Ananda_Vrindavan_Campu' }),
  Link: ({ children }) => children,
}));
jest.mock('../../components/CustomHeaderMain', () => () => null);
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));
jest.mock('firebase/firestore', () => ({
  doc: jest.fn(), getDoc: jest.fn(),
  collection: jest.fn(), query: jest.fn(), where: jest.fn(), getDocs: jest.fn(),
}));
jest.mock('../../app/api/firebase', () => ({ db: {} }));

it('displays the corrected cached list and passes its order and selected index to playback', async () => {
  const base = 'https://audio.iskcondesiretree.com/Audio_Books/Ananda_Vrindavan_Campu/';
  getDoc.mockResolvedValue({ exists: () => true, data: () => ({ url: 'https://example.com/all_files.txt' }) });
  getDocs.mockResolvedValue({ empty: true });
  AsyncStorage.getItem.mockImplementation(async key => {
    if (key === 'mp3Files') return JSON.stringify({ files: filenames.map(name => base + name), expiration: Date.now() + 86400000 });
    if (key === 'renames') return JSON.stringify({ files: [], expiration: Date.now() + 86400000 });
    if (key === '@playedSongs') return JSON.stringify([{ song: { url: base + filenames[1] }, position: 12000 }]);
    return null;
  });

  let tree;
  try {
    await act(async () => { tree = renderer.create(<FilesScreen />); });
    const files = tree.root.findByType(FlatList).props.data;
    expect(files).toHaveLength(53);
    expect(files[0].url).toContain('Prayers_01-01.mp3');
    expect(files[5].url).toContain('Nandisvara_01-06.mp3');
    expect(files[5].hasListenedTrack).toBe(true);

    const selected = tree.root.findAllByType(Link).find(link => link.props.href.params.url === files[5].url);
    const { playlist, currentIndex, url } = selected.props.href.params;
    const queue = JSON.parse(playlist);
    expect(queue.map(track => track.url)).toEqual(files.map(file => file.url));
    expect(currentIndex).toBe('5');
    expect(queue[Number(currentIndex)].url).toBe(url);
    expect(queue[Number(currentIndex) - 1].url).toContain('Govardhan_01-05.mp3');
    expect(queue[Number(currentIndex) + 1].url).toContain('Krishnas_Appearance_02.mp3');
  } finally {
    if (tree) await act(async () => { tree.unmount(); });
  }
});
