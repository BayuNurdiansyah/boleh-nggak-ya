export type Acak = () => number;

/** Fisher-Yates, tidak mengubah larik asli */
export function kocok<T>(a: readonly T[], acak: Acak = Math.random): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(acak() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
