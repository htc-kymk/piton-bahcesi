import type { Dunya, Hareket, Hata } from '../tipler';
import { adlariKodla } from './adlar';
import { acikMi, DX, DY, kare, SATIR, SUTUN } from './dunya';
import { hatayiAcikla, onKontrol } from './hatalar';
import { sade } from './metin';

/** Skulpt'un (JavaScript'le yazılmış Python) tür tanımı yok */
declare global {
  var Sk: any;
}

const EN_COK_HAREKET = 1500;
const SURE_SINIRI_MS = 1500;

export const RENKLER: Record<string, string> = {
  mavi: '#2f7fd6', sari: '#ffd43b', kirmizi: '#e5384a', mor: '#8b4fc9', turuncu: '#ff8c2e',
  pembe: '#ff8fc0', beyaz: '#ffffff', siyah: '#14263a', yesil: '#0f6b3a',
};

type HareketGovdesi = Hareket extends infer H ? (H extends Hareket ? Omit<H, 'satir'> : never) : never;

export interface Calisma {
  hareketler: Hareket[];
  cikti: string[];
  hata: Hata | null;
}

function skulptAyarla(yaz: (metin: string) => void) {
  Sk.configure({
    output: yaz,
    read: (yol: string) => {
      const dosya = Sk.builtinFiles?.files[yol];
      if (dosya === undefined) throw new Error(`Dosya yok: ${yol}`);
      return dosya;
    },
    __future__: Sk.python3,
    execLimit: SURE_SINIRI_MS,
  });
  Sk.execStart = new Date();
}

const yurut = (kod: string): Promise<unknown> =>
  Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, kod, true));

/** Bahçe olmadan çalıştırır, ekrana yazılanı döndürür (derslerin testinde kullanılır) */
export async function yalinCalistir(kod: string): Promise<string> {
  let cikti = '';
  skulptAyarla((t) => (cikti += t));
  await yurut(kod);
  return cikti.trimEnd();
}

/** Hareket eden satırların başına numarasını bildiren gizli bir çağrı koyar; satır numaraları değişmez */
const satirlariIsaretle = (kod: string) =>
  kod
    .split('\n')
    .map(adlariKodla)
    .map((satir, i, hepsi) =>
      /[([{,\\]\s*$/.test(hepsi[i - 1] ?? '')
        ? satir
        : satir.replace(/^(\s*)(?=(?:ilerle|sola_don|saga_don|ye|boya|print)\s*\()/, `$1_satir_(${i + 1});`),
    )
    .join('\n');

/**
 * Çocuğun kodunu bahçede çalıştırır. Dünya son durumuna gelir, hareketler ise
 * ekranda sonradan oynatılmak üzere listelenir.
 */
export async function calistir(kod: string, d: Dunya): Promise<Calisma> {
  const hareketler: Hareket[] = [];
  const cikti: string[] = [];
  const yazimHatasi = onKontrol(kod);
  if (yazimHatasi) return { hareketler, cikti, hata: yazimHatasi };

  let satir = 0;
  let boya: string | null = null;
  let oyunHatasi: Hata | null = null;
  const py = Sk.builtin;
  const yok = py.none.none$;
  const mantik = (b: boolean) => (b ? py.bool.true$ : py.bool.false$);

  const dur = (mesaj: string): never => {
    oyunHatasi = { satir, mesaj };
    throw new py.RuntimeError('dur');
  };
  const ekle = (h: HareketGovdesi) => {
    if (hareketler.length >= EN_COK_HAREKET) dur('Piton çok yoruldu! Döngün sonsuza kadar dönüyor olabilir.');
    hareketler.push({ ...h, satir } as Hareket);
  };
  const komsu = (donus = 0): [number, number] => {
    const yon = (d.yon + donus) % 4;
    return [d.x + DX[yon], d.y + DY[yon]];
  };
  const don = (ceyrek: number, aci: number) => () => {
    d.yon = (d.yon + ceyrek) % 4;
    ekle({ tur: 'don', aci });
    return yok;
  };

  const komutlar: Record<string, (deger?: unknown) => unknown> = {
    _satir_: (n) => {
      satir = Sk.ffi.remapToJs(n);
      return yok;
    },
    ilerle: (n) => {
      const adet = n === undefined ? 1 : Sk.ffi.remapToJs(n);
      if (!Number.isInteger(adet) || adet < 0)
        dur('ilerle() içine 0 ya da daha büyük bir tam sayı yaz. Örnek: ilerle(3)');
      for (let i = 0; i < adet; i++) {
        const [x, y] = komsu();
        if (!acikMi(d, x, y)) {
          ekle({ tur: 'carp' });
          if (d.kaplumbaga === kare(x, y)) dur('Dikkat, kaplumbağaya çarpıyordun! Bir adım önce dur.');
          if (x < 0 || y < 0 || x >= SUTUN || y >= SATIR) dur('Bahçenin kenarına geldin, orada yol yok.');
          dur('Önünde çalı var, piton oradan geçemez.');
        }
        d.x = x;
        d.y = y;
        ekle({ tur: 'ilerle', x, y, renk: boya });
      }
      return yok;
    },
    sola_don: don(3, -90),
    saga_don: don(1, 90),
    ye: () => {
      const k = kare(d.x, d.y);
      if (!d.elmalar.delete(k)) dur('Burada elma yok ki! Elmanın tam üstündeyken ye.');
      ekle({ tur: 'ye', kare: k });
      return yok;
    },
    elma_var: () => mantik(d.elmalar.has(kare(d.x, d.y))),
    onu_acik: () => mantik(acikMi(d, ...komsu())),
    sag_acik: () => mantik(acikMi(d, ...komsu(1))),
    sol_acik: () => mantik(acikMi(d, ...komsu(3))),
    yuvada: () => mantik(d.yuva === kare(d.x, d.y)),
    oku: () => {
      const tas = d.taslar.get(kare(d.x, d.y));
      if (tas === undefined) dur('Burada okunacak taş yok. Önce bir taşın üstüne git.');
      return Sk.ffi.remapToPy(tas);
    },
    boya: (renk) => {
      const ad = renk === undefined ? '' : sade(String(Sk.ffi.remapToJs(renk)));
      if (ad !== 'yok' && !RENKLER[ad]) dur('Bu rengi bilmiyorum. Şunlardan seç: ' + Object.keys(RENKLER).join(', '));
      boya = RENKLER[ad] ?? null;
      return yok;
    },
  };
  for (const [ad, islev] of Object.entries(komutlar)) Sk.builtins[ad] = new py.func(islev);

  let tampon = '';
  skulptAyarla((t) => {
    tampon += t;
    const parcalar = tampon.split('\n');
    tampon = parcalar.pop()!;
    for (const metin of parcalar) {
      cikti.push(metin);
      ekle({ tur: 'yaz', metin });
    }
  });

  try {
    await yurut(satirlariIsaretle(kod));
    return { hareketler, cikti, hata: null };
  } catch (e: any) {
    const oyun = oyunHatasi as Hata | null;
    const hata = oyun ? { ...oyun, satir: e?.traceback?.[0]?.lineno || oyun.satir } : hatayiAcikla(e, kod);
    return { hareketler, cikti, hata };
  }
}
