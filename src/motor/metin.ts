/** Piton'un bildiği komutlar */
export const KOMUTLAR = new Set(['ilerle', 'sola_don', 'saga_don', 'ye', 'elma_var', 'onu_acik', 'sag_acik', 'sol_acik', 'oku', 'yuvada', 'boya']);

const ANAHTAR = /^(for|in|if|else|elif|while|def|return|not|and|or|True|False|None|import|from|break|continue|pass)$/;

const HARF: Record<string, string> = { ı: 'i', ş: 's', ğ: 'g', ü: 'u', ö: 'o', ç: 'c' };
/** Küçük harfe çevirir ve Türkçe harfleri sadeleştirir: "Kırmızı" → "kirmizi" */
export const sade = (s: string) => s.toLocaleLowerCase('tr').replace(/[ışğüöç]/g, (h) => HARF[h]);

/** Satırdaki yazıların içini ve yorumu atar */
export const iskelet = (satir: string) => satir.replace(/"[^"]*"|'[^']*'/g, '""').replace(/#.*/, '');

export type ParcaTuru = 'yorum' | 'yazi' | 'sayi' | 'anahtar' | 'komut' | '';
export interface Parca {
  tur: ParcaTuru;
  metin: string;
}

/** Bir kod satırını renklendirilecek parçalara böler */
export function parcala(satir: string): Parca[] {
  const desen = /(#.*)|("[^"]*"?|'[^']*'?)|(\b\d+\b)|([\p{L}_][\p{L}\d_]*)|([^])/gu;
  return [...satir.matchAll(desen)].map(([metin, yorum, yazi, sayi, ad]) => {
    let tur: ParcaTuru = '';
    if (yorum) tur = 'yorum';
    else if (yazi) tur = 'yazi';
    else if (sayi) tur = 'sayi';
    else if (ad && ANAHTAR.test(ad)) tur = 'anahtar';
    else if (ad && (KOMUTLAR.has(ad) || ad === 'print' || ad === 'range')) tur = 'komut';
    return { tur, metin };
  });
}
