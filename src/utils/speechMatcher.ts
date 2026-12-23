export interface MatchResult {
  pass: boolean;
  similarity: number;
  matchedKeywords: string[];
}

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?¡¿;:"'`’“”()\-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    prev = curr;
  }
  return prev[b.length];
}

function charSimilarity(a: string, b: string): number {
  const max = Math.max(a.length, b.length);
  if (max === 0) return 1;
  return 1 - levenshtein(a, b) / max;
}

function wordOverlap(spokenWords: string[], targetWords: string[]): number {
  if (!targetWords.length) return 0;
  const pool = [...spokenWords];
  let hits = 0;
  for (const t of targetWords) {
    const idx = pool.findIndex((s) => s === t || charSimilarity(s, t) >= 0.75);
    if (idx >= 0) {
      hits++;
      pool.splice(idx, 1);
    }
  }
  return hits / targetWords.length;
}

/**
 * Lenient scoring for young children: one keyword is enough to pass.
 * Falls back to word-overlap / character similarity >= 60%.
 */
export function matchSpeech(spoken: string, target: string, expectedKeywords: string[] = []): MatchResult {
  const s = normalize(spoken);
  const t = normalize(target);
  const spokenWords = s.split(' ').filter(Boolean);

  const matchedKeywords = expectedKeywords
    .map(normalize)
    .filter((kw) => kw.length > 0)
    .filter((kw) => {
      const kwWords = kw.split(' ');
      if (kwWords.length > 1) return s.includes(kw) || wordOverlap(spokenWords, kwWords) >= 0.5;
      return spokenWords.some((w) => w === kw || charSimilarity(w, kw) >= 0.7);
    });

  const overlap = wordOverlap(spokenWords, t.split(' ').filter(Boolean));
  const similarity = Math.max(overlap, charSimilarity(s, t));

  return {
    pass: matchedKeywords.length > 0 || similarity >= 0.6,
    similarity,
    matchedKeywords,
  };
}
