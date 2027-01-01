import type { Hata } from '../tipler';
import { adlariCoz } from './adlar';
import { iskelet, KOMUTLAR, sade } from './metin';

const say = (s: string, desen: RegExp) => (s.match(desen) ?? []).length;

/** Python'a vermeden önce, çocukların en sık yaptığı yazım hatalarını yakalar */
export function onKontrol(kod: string): Hata | null {
  const satirlar = kod.split('\n');
  let onceki: { girinti: number; blokAcar: boolean } | null = null;
  let derinlik = 0; // açık [ ve { sayısı

  for (let i = 0; i < satirlar.length; i++) {
    const satir = iskelet(satirlar[i]);
    const govde = satir.trim();
    if (!govde) continue;
    const girinti = satir.match(/^ */)![0].length;
    const hata = (mesaj: string): Hata => ({ satir: i + 1, mesaj });

    const oncekiDerinlik = derinlik;
    derinlik += say(govde, /[[{]/g) - say(govde, /[\]}]/g);
    if (oncekiDerinlik > 0 || derinlik > 0) {
      if (oncekiDerinlik <= 0) onceki = { girinti, blokAcar: false };
      continue;
    }

    if (/["']/.test(satir.replace(/""/g, ''))) return hata('Tırnak açık kalmış. Yazının başına ve sonuna " koy.');
    const ac = say(govde, /\(/g);
    const kapa = say(govde, /\)/g);
    if (ac > kapa) return hata('Parantez açık kalmış. Sonuna ) ekle.');
    if (kapa > ac) return hata('Fazladan bir ) var ya da ( eksik.');
    if (/^(for|while|if|elif|else|def)\b/.test(govde) && !govde.includes(':'))
      return hata('Bu satırın sonuna iki nokta üst üste koy  :');
    if (onceki?.blokAcar && girinti <= onceki.girinti)
      return hata('Bu satır içeride olmalı. Başına 4 boşluk koy (Tab tuşu da olur).');
    if (onceki && !onceki.blokAcar && girinti > onceki.girinti)
      return hata('Bu satır fazla içeride. Üstteki satırla aynı hizaya getir.');
    if (KOMUTLAR.has(govde)) return hata(`Komutun sonunda parantez olmalı: ${govde}()`);
    if (/^if\b[^=!<>]*[^=!<>]=[^=]/.test(govde)) return hata('Karşılaştırırken iki tane eşittir kullan  ==');

    onceki = { girinti, blokAcar: govde.endsWith(':') };
  }
  if (onceki?.blokAcar)
    return {
      satir: satirlar.findLastIndex((s) => iskelet(s).trim()) + 1,
      mesaj: 'Bu satırın altına, içeride duran en az bir komut yaz.',
    };
  return null;
}

/** İki kelime arasındaki harf farkı (Levenshtein) */
function uzaklik(a: string, b: string) {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let capraz = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const eski = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, capraz + (a[i - 1] === b[j - 1] ? 0 : 1));
      capraz = eski;
    }
  }
  return d[b.length];
}

function benzerAd(ad: string, kod: string) {
  const kendiAdlari = [...kod.matchAll(/^\s*(?:def\s+)?([\p{L}_][\p{L}\d_]*)\s*[=(]/gmu)].map((m) => m[1]);
  const adaylar = [...KOMUTLAR, 'print', 'range', 'for', 'while', ...kendiAdlari].filter((a) => a !== ad);
  const puan = (a: string) => uzaklik(sade(ad), a);
  const enYakin = adaylar.sort((a, b) => puan(a) - puan(b))[0];
  return enYakin && puan(enYakin) <= 2 ? enYakin : null;
}

/** Skulpt'un fırlattığı Python hatasını çocuğun anlayacağı Türkçeye çevirir */
export function hatayiAcikla(e: any, kod: string): Hata {
  const tur: string = e?.tp$name ?? 'Error';
  const metin = adlariCoz(String(e?.args?.v?.[0]?.v ?? e));
  const satir: number = e?.traceback?.[0]?.lineno || e?.lineno || Number(metin.match(/line (\d+)/)?.[1] ?? 0);
  const sonuc = (mesaj: string, s = satir): Hata => ({ satir: s, mesaj, ingilizce: `${tur}: ${metin}` });

  if (/Time|Limit/i.test(tur + metin)) return sonuc('Program hiç bitmedi! Döngün sonsuza kadar dönüyor olabilir.', 0);
  if (tur === 'NameError') {
    const ad = metin.match(/'([^']+)'/)?.[1] ?? '';
    const benzer = benzerAd(ad, kod);
    return sonuc(
      benzer
        ? `“${ad}” diye bir şey bilmiyorum. “${benzer}” mi demek istedin?`
        : `“${ad}” diye bir şey bilmiyorum. Yazıysa tırnak içine al, değişkense önce ona değer ver.`,
    );
  }
  if (tur.includes('Indentation')) return sonuc('Satırların hizası karışmış. Aynı bloktaki satırlar aynı hizada durmalı.');
  if (tur.includes('Syntax')) return sonuc('Python bu satırı okuyamadı. İşaretleri ve kelimeleri kontrol et.');
  const bilinen: Record<string, string> = {
    ZeroDivisionError: 'Bir sayı sıfıra bölünemez.',
    IndexError: 'Listede o sırada bir şey yok. Sayma 0’dan başlar!',
    KeyError: 'Sözlükte böyle bir anahtar yok. Süslü parantezin içine ekle.',
    TypeError: 'Burada türler uyuşmuyor. Yazıyla sayıyı toplamış ya da parantezin içini yanlış doldurmuş olabilirsin.',
    RecursionError: 'Fonksiyon kendini durmadan çağırıyor. Nerede duracağını söyle.',
    RangeError: 'Fonksiyon kendini durmadan çağırıyor. Nerede duracağını söyle.',
  };
  if (/call stack|recursion/i.test(metin)) return sonuc(bilinen.RecursionError);
  return sonuc(bilinen[tur] ?? 'Bu satırda bir şey ters gitti.');
}
