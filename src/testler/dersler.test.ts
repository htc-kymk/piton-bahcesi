import { describe, expect, test } from 'vitest';
import { konular } from '../dersler';
import { yalinCalistir } from '../motor/python';

describe.each(konular.map((k) => [k.ad, k.ders] as const))('%s dersi', (_, ders) => {
  test('adımların ekranı gerçek Python çıktısıyla aynı', async () => {
    const ekran = ders.adimlar.flatMap((a) => (a.ekran === undefined ? [] : [a.ekran])).join('\n');
    expect(await yalinCalistir(ders.kod)).toBe(ekran);
  });

  test('adımlar var olan satırları gösteriyor', () => {
    const satirSayisi = ders.kod.split('\n').length;
    for (const a of ders.adimlar) expect(a.satir).toBeLessThanOrEqual(satirSayisi);
  });

  test('sorunun doğru cevabı doğru', async () => {
    const cikti = await yalinCalistir(ders.soru.kod);
    const cevap = ders.soru.secenekler[ders.soru.dogru];
    if (ders.soru.metin === 'Ekranda ne yazar?') expect(cikti).toBe(cevap);
    else {
      const satirlar = cikti.split('\n');
      const beklenen: Record<string, string> = {
        'Ekranda ilk hangisi yazar?': satirlar[0],
        'B kaç kez yazılır?': String(satirlar.filter((s) => s === 'B').length),
        'Kaç sayı yazdırılır?': String(satirlar.length),
        'Kaç yıldız yazılır?': String(satirlar.length),
      };
      expect(cevap).toBe(beklenen[ders.soru.metin]);
    }
  });
});
