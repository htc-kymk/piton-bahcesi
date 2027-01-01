/** Kendi içinde kendini çağıran bir fonksiyon tanımı arar. */
export const KENDINI_CAGIRAN = /\bdef\s+(\w+)\([^)]*\):[^\n]*(?:\n(?: +[^\n]*)?)*?\n? +[^\n]*\b\1\(/;

export function asalMi(n: number): boolean {
  if (n < 2) return false;
  for (let b = 2; b < n; b++) if (n % b === 0) return false;
  return true;
}

export const faktoriyel = (n: number): number => (n <= 1 ? 1 : n * faktoriyel(n - 1));
