import { expect, it } from '@jest/globals';
import { orderAudioFiles } from '../audioFileOrder';
import filenames from './fixtures/anandaVrindavanCampu.json';

// Feed snapshot (2026-11-12): https://atourcity.com/bkgoswami.com/wp/wp-content/uploads/all_files.txt
// Filenames and chapter/part suffixes also verified against the ISKCON Desire Tree directory below.
const base = 'https://audio.iskcondesiretree.com/02_-_ISKCON_Swamis/ISKCON_Swamis_-_A_to_C/His_Holiness_Bir_Krishna_Goswami/Audio_Books/Ananda_Vrindavan_Campu/';
const feed = filenames.map(name => base + name);
const chapterSizes = [6, 1, 1, 2, 5, 4, 4, 3, 2, 2, 8, 1, 1, 1, 2, 1, 2, 1, 1, 1, 3, 1];

it('orders all 53 published tracks by chapter and part, starting with Prayers', () => {
  const ordered = orderAudioFiles(feed);
  const expectedSuffixes = chapterSizes.flatMap((count, index) => {
    const chapter = String(index + 1).padStart(2, '0');
    return count === 1
      ? [chapter]
      : Array.from({ length: count }, (_, part) => `${chapter}-${String(part + 1).padStart(2, '0')}`);
  });

  expect(ordered).toHaveLength(53);
  expect(ordered.map(url => url.match(/_(\d+(?:-\d+)?)\.mp3$/)![1])).toEqual(expectedSuffixes);
  expect(ordered.slice(0, 6).map(url => url.split('_-_').pop())).toEqual([
    'Prayers_01-01.mp3', 'Vrindavan_01-02.mp3', 'Seasons_01-03.mp3',
    'Yamuna_01-04.mp3', 'Govardhan_01-05.mp3', 'Nandisvara_01-06.mp3',
  ]);
  expect(new Set(ordered)).toEqual(new Set(feed));
});

it('keeps other books, unknown filenames, and their positions unchanged', () => {
  const unaffected = [
    base.replace('Ananda_Vrindavan_Campu/', 'Gopal_Champu/') + 'Other_01-05.mp3',
    base + 'Introduction.mp3',
    'https://example.com/Ananda_Vrindavan_Campu_Archive/Track_01-01.mp3',
    base + 'Bad_%ZZ_01-01.mp3',
  ];
  const input = [unaffected[0], feed[0], unaffected[1], feed[2], unaffected[2], unaffected[3]];
  expect(orderAudioFiles(input)).toEqual([
    unaffected[0], feed[2], unaffected[1], feed[0], unaffected[2], unaffected[3],
  ]);
});

it('compares numbers numerically and preserves encoded playback URLs and metadata', () => {
  const input = [
    `${base}Track_11-2.mp3?download=1`,
    `${base}Track_2-10.mp3`,
    `${base}Track_2-2.mp3`,
    `${base}Track%20Name_1-2.mp3#bookmark`,
    `${base}Track_1.mp3`,
  ];
  expect(orderAudioFiles(input)).toEqual([input[4], input[3], input[2], input[1], input[0]]);
});

it('does not mutate the input and is stable for duplicate sequence numbers', () => {
  const input = Object.freeze([base + 'First_01-01.mp3', base + 'Second_01-01.mp3']);
  expect(orderAudioFiles(input)).toEqual(input);
  expect(orderAudioFiles(orderAudioFiles(feed))).toEqual(orderAudioFiles(feed));
  expect(feed[0]).toContain('Govardhan_01-05.mp3');
  expect(orderAudioFiles([])).toEqual([]);
});
