import type { Durak, Konu } from '../tipler';
import { konu1 } from './01-komutlar';
import { konu2 } from './02-sayi-ve-yazi';
import { konu3 } from './03-degisken';
import { konu4 } from './04-for';
import { konu5 } from './05-if';
import { konu6 } from './06-while';
import { konu7 } from './07-listeler';
import { konu8 } from './08-fonksiyon';
import { konu9 } from './09-return';
import { konu10 } from './10-ic-ice-dongu';
import { konu11 } from './11-algoritma';
import { konu12 } from './12-sozluk';
import { konu13 } from './13-ozyineleme';
import { serbestBahce } from './serbest';

/** Yeni bir konu eklemek için dosyasını yaz ve bu listeye koy. Numaralar kendiliğinden verilir. */
export const konular: Konu[] = [
  konu1,
  konu2,
  konu3,
  konu4,
  konu5,
  konu6,
  konu7,
  konu8,
  konu9,
  konu10,
  konu11,
  konu12,
  konu13,
];

/** Çocuğun ilerlediği yol: ders, görevler, ders, görevler, …, serbest bahçe. */
export const duraklar: Durak[] = [];
let no = 0;
konular.forEach((konu, konuNo) => {
  duraklar.push({ tur: 'ders', id: konu.ders.id, konuNo, ders: konu.ders });
  for (const gorev of konu.gorevler) duraklar.push({ tur: 'gorev', id: gorev.id, konuNo, no: ++no, gorev });
});
duraklar.push({ tur: 'gorev', id: serbestBahce.id, konuNo: konular.length, no: 0, gorev: serbestBahce });

export const gorevSayisi = no;
