function getCampuSequence(url: string): [number, number] | null {
  let path: string;
  try {
    path = decodeURIComponent(url.split(/[?#]/)[0]);
  } catch {
    return null;
  }

  // The leading chapter number repeats; the chapter/part suffix defines play order.
  const match = path.match(/\/Ananda_Vrindavan_Campu\/[^/]+_(\d+)(?:-(\d+))?\.mp3$/i);
  return match ? [Number(match[1]), Number(match[2] || 0)] : null;
}

/** Correct this book's sequence without changing other folders' feed order or URLs. */
export function orderAudioFiles(files: readonly string[]): string[] {
  const tracks: { url: string; index: number; sequence: [number, number] }[] = [];
  files.forEach((url, index) => {
    const sequence = getCampuSequence(url);
    if (sequence) tracks.push({ url, index, sequence });
  });

  const positions = tracks.map(track => track.index);
  tracks.sort((a, b) =>
    a.sequence[0] - b.sequence[0] ||
    a.sequence[1] - b.sequence[1] ||
    a.index - b.index
  );

  const ordered = [...files];
  tracks.forEach((track, index) => {
    ordered[positions[index]] = track.url;
  });
  return ordered;
}
