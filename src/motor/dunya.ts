import type { Dunya, Gorev, Kare } from '../tipler';

export const SUTUN = 8;
export const SATIR = 5;
export const DX = [1, 0, -1, 0];
export const DY = [0, 1, 0, -1];

export const kare = (x: number, y: number): Kare => `${x},${y}`;
export const koordinat = (k: Kare) => k.split(',').map(Number) as [number, number];

const rastgele = (enAz: number, enCok: number) => enAz + Math.floor(Math.random() * (enCok - enAz + 1));

function karistir<T>(dizi: T[]): T[] {
  const a = [...dizi];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rastgele(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const acikMi = (d: Dunya, x: number, y: number) =>
  x >= 0 && y >= 0 && x < SUTUN && y < SATIR && !d.duvarlar.has(kare(x, y));

/** Döngüsüz bir labirent kazar. Hedef Y ise en uzak çıkmaza yuva, A ise her çıkmaza elma koyar. */
function labirentKaz(harita: string[][], hedef: 'A' | 'Y') {
  for (let y = 0; y < SATIR; y++) for (let x = 0; x < SUTUN; x++) if (x % 2 || y % 2) harita[y][x] = '#';
  const gorulen = new Set([kare(0, 0)]);
  const cikmazlar: { uzaklik: number; x: number; y: number }[] = [];
  const kaz = (x: number, y: number, uzaklik: number) => {
    let dal = 0;
    for (const yon of karistir([0, 1, 2, 3])) {
      const a = x + DX[yon] * 2;
      const b = y + DY[yon] * 2;
      if (a < 0 || b < 0 || a >= SUTUN || b >= SATIR || gorulen.has(kare(a, b))) continue;
      gorulen.add(kare(a, b));
      harita[y + DY[yon]][x + DX[yon]] = '.';
      dal++;
      kaz(a, b, uzaklik + 1);
    }
    if (!dal) cikmazlar.push({ uzaklik, x, y });
  };
  kaz(0, 0, 0);
  cikmazlar.sort((a, b) => b.uzaklik - a.uzaklik);
  for (const c of hedef === 'Y' ? cikmazlar.slice(0, 1) : cikmazlar) harita[c.y][c.x] = hedef;
}

/** Şansla geçilmesin: hem tek hem çift sayı olsun, en büyük sayı sonda durmasın. */
function sayilariAyarla(sayilar: number[]) {
  if (sayilar.length <= 2) return;
  if (sayilar[0] % 2 === sayilar[1] % 2) sayilar[1] += sayilar[1] > 1 ? -1 : 1;
  const son = sayilar[sayilar.length - 1];
  if (son === Math.max(...sayilar)) sayilar[1] = son + (sayilar[1] % 2 === (son + 1) % 2 ? 1 : 2);
}

const SIFRE: Record<string, string> = { e: 'x', l: 'q', m: 'w', a: 'z', k: 'p' };

export function dunyaKur(gorev: Gorev): Dunya {
  const harita = gorev.harita.map((s) => [...s]);
  const d: Dunya = {
    x: 0, y: 0, yon: 0, baslangic: { x: 0, y: 0 },
    duvarlar: new Set(), elmalar: new Set(), ilkElmalar: [],
    taslar: new Map(), sayilar: [], yuva: null, kaplumbaga: null, gizliKelime: '',
  };

  const r = gorev.rastgele;
  if (r?.tur === 'yolUzunlugu') {
    const x = rastgele(3, SUTUN - 1);
    harita[2][x] = 'Y';
    if (x < SUTUN - 1) harita[2][x + 1] = '#';
  } else if (r?.tur === 'yolAyrimi') {
    if (Math.random() < 0.5) harita[2][7] = 'Y';
    else {
      harita[2][5] = '#';
      harita[4][4] = 'Y';
    }
  } else if (r?.tur === 'labirent') labirentKaz(harita, r.hedef);
  else if (r?.tur === 'sifreliKelime') {
    d.gizliKelime = r.kelimeler[rastgele(0, r.kelimeler.length - 1)];
    [...d.gizliKelime].forEach((harf, i) => d.taslar.set(kare(2 + i, 2), SIFRE[harf]));
  }

  const belkiElma: Kare[] = [];
  const sayiKareleri: Kare[] = [];
  harita.forEach((satir, y) =>
    satir.forEach((c, x) => {
      const k = kare(x, y);
      if (c === '#') d.duvarlar.add(k);
      else if (c === 'A') d.elmalar.add(k);
      else if (c === '?') belkiElma.push(k);
      else if (c === 'Y') d.yuva = k;
      else if (c === 'T') {
        d.kaplumbaga = k;
        d.duvarlar.add(k);
      } else if (c === 'S' || c === 'B') {
        d.x = x;
        d.y = y;
        if (c === 'B') d.elmalar.add(k);
        if (gorev.baslangicTasi) d.taslar.set(k, gorev.baslangicTasi);
      } else if (c === 'n') sayiKareleri.push(k);
      else if (c === 'h') d.taslar.set(k, 'abc'[rastgele(0, 2)]);
      else if ('abc'.includes(c)) d.taslar.set(k, c);
    }),
  );

  d.sayilar = sayiKareleri.map(() => rastgele(...(gorev.sayiAraligi ?? [1, 30])));
  sayilariAyarla(d.sayilar);
  sayiKareleri.forEach((k, i) => d.taslar.set(k, d.sayilar[i]));

  if (belkiElma.length) {
    const adet = 2 + rastgele(0, Math.min(12, belkiElma.length - 3) - 1);
    for (const k of karistir(belkiElma).slice(0, adet)) d.elmalar.add(k);
  }
  d.ilkElmalar = [...d.elmalar];
  d.baslangic = { x: d.x, y: d.y };
  return d;
}
