export type Seviye = 'Kolay' | 'Orta' | 'Zor' | 'Usta';

/** Bahçedeki bir kare: "sütun,satır" */
export type Kare = `${number},${number}`;

export interface Dunya {
  x: number;
  y: number;
  /** 0 sağ, 1 aşağı, 2 sol, 3 yukarı */
  yon: number;
  baslangic: { x: number; y: number };
  duvarlar: Set<Kare>;
  elmalar: Set<Kare>;
  ilkElmalar: Kare[];
  taslar: Map<Kare, string | number>;
  sayilar: number[];
  yuva: Kare | null;
  kaplumbaga: Kare | null;
  gizliKelime: string;
}

export type Cevap = string | number;

export type Rastgele =
  | { tur: 'yolUzunlugu' }
  | { tur: 'yolAyrimi' }
  | { tur: 'labirent'; hedef: 'A' | 'Y' }
  | { tur: 'sifreliKelime'; kelimeler: string[] };

export interface Gorev {
  /** İlerleme bu adla saklanır, sonradan değiştirme. */
  id: string;
  baslik: string;
  aciklama: string;
  /**
   * 5 satır, 8 sütun:
   * . çim   # çalı   S başlangıç (sağa bakar)   B elmalı başlangıç
   * A elma  ? belki elma  Y yuva  T kaplumbağa
   * n rastgele sayı taşı  h rastgele harf taşı  a b c harf taşı
   */
  harita: string[];
  rastgele?: Rastgele;
  /** n taşlarındaki en küçük ve en büyük sayı */
  sayiAraligi?: [number, number];
  baslangicTasi?: string;
  merhabaDe?: boolean;
  serbest?: boolean;
  enFazlaSatir?: number;
  /** En son yazdırılması gereken satır ya da satırlar */
  cevap?: (dunya: Dunya) => Cevap | Cevap[];
  /** Kodda bulunması gereken yapı ve yoksa verilecek öğüt */
  sart?: { desen: RegExp; ogut: string };
  komutlar: string[];
  baslangicKodu: string;
  bilgi: { baslik: string; metin: string; kod: string };
  ipucu: string;
  cozum: string;
}

export interface DersAdimi {
  satir: number;
  anlatim: string;
  /** Bu adımda değişen kutular; null kutuyu kaldırır */
  kutular?: Record<string, string | null>;
  ekran?: string;
}

export interface Ders {
  id: string;
  baslik: string;
  metin: string;
  kod: string;
  adimlar: DersAdimi[];
  soru: { kod: string; metin: string; secenekler: string[]; dogru: number; neden: string };
}

export interface Konu {
  ad: string;
  seviye: Seviye;
  /** dugme: tıklanınca koda eklenir, liste: yalnızca okunur, yok: gösterilmez */
  komutGosterimi: 'dugme' | 'liste' | 'yok';
  ders: Ders;
  gorevler: Gorev[];
}

export type Durak =
  | { tur: 'ders'; id: string; konuNo: number; ders: Ders }
  | { tur: 'gorev'; id: string; konuNo: number; no: number; gorev: Gorev };

export type Hareket = { satir: number } & (
  | { tur: 'ilerle'; x: number; y: number; renk: string | null }
  | { tur: 'don'; aci: number }
  | { tur: 'ye'; kare: Kare }
  | { tur: 'carp' }
  | { tur: 'yaz'; metin: string }
);

export interface Hata {
  satir: number;
  mesaj: string;
  /** Python'un kendi hata metni */
  ingilizce?: string;
}
