import { expect, test } from 'vitest';
import { dunyaKur } from '../motor/dunya';
import { calistir } from '../motor/python';
import { serbestBahce } from '../dersler/serbest';

const dene = (kod: string) => calistir(kod, dunyaKur(serbestBahce));

test.each([
  ['ilerl()', 1, '“ilerle” mi demek istedin?'],
  ['Ilerle()', 1, '“ilerle” mi demek istedin?'],
  ['sağa_don()', 1, '“saga_don” mi demek istedin?'],
  ['print(şeker)', 1, '“şeker” diye bir şey bilmiyorum'],
  ['ilerle', 1, 'parantez olmalı'],
  ['ilerle(', 1, 'Parantez açık'],
  ['print("a)', 1, 'Tırnak açık'],
  ['for i in range(3)\n    ilerle()', 1, 'iki nokta'],
  ['for i in range(3):\nilerle()', 2, 'içeride olmalı'],
  ['ilerle()\n  ilerle()', 2, 'fazla içeride'],
  ['if x = 3:\n    ye()', 1, 'iki tane eşittir'],
  ['ilerle("a")', 1, 'tam sayı'],
  ['x = 1\ny = oku()', 2, 'okunacak taş yok'],
  ['print("a" + 1)', 1, 'türler uyuşmuyor'],
  ['a = [1]\nprint(a[5])', 2, 'Listede o sırada'],
  ['d = {\n    "a": 1,\n}\nprint(d["z"])', 4, 'anahtar yok'],
  ['print(1 / 0)', 1, 'sıfıra bölünemez'],
  ['ilerle(9)', 1, 'kenarına geldin'],
  ['while True:\n    pass', 0, 'hiç bitmedi'],
  ['while True:\n    sola_don()', 2, 'çok yoruldu'],
  ['def f():\n    f()\n\nf()', 2, 'durmadan çağırıyor'],
])('%j → %i. satır', async (kod, satir, parca) => {
  const { hata } = await dene(kod);
  expect(hata?.mesaj).toContain(parca);
  expect(hata?.satir).toBe(satir);
});

test('Türkçe harfli adlar ve f-string çalışıyor', async () => {
  const { cikti, hata } = await dene('sayı = 3\nprint(f"ışık {sayı}")');
  expect(hata).toBeNull();
  expect(cikti).toEqual(['ışık 3']);
});

test('her hareket kendi satırını taşıyor', async () => {
  const { hareketler } = await dene('ilerle()\n\nsaga_don()\nprint("a")');
  expect(hareketler.map((h) => [h.tur, h.satir])).toEqual([['ilerle', 1], ['don', 3], ['yaz', 4]]);
});
