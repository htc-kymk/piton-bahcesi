import { describe, expect, test } from 'vitest';
import { duraklar, gorevSayisi } from '../dersler';
import { SATIR, SUTUN, dunyaKur } from '../motor/dunya';
import { degerlendir } from '../motor/kontrol';
import { calistir } from '../motor/python';
import type { Gorev } from '../tipler';

const gorevler = duraklar.flatMap((d) => (d.tur === 'gorev' && !d.gorev.serbest ? [d] : []));
/** Haritaların çoğu rastgele: her görevi birçok kez dene */
const TEKRAR = 25;

async function dene(gorev: Gorev, kod: string) {
  const dunya = dunyaKur(gorev);
  const { cikti, hata } = await calistir(kod, dunya);
  return hata ? { basarili: false, mesaj: `${hata.satir}: ${hata.mesaj}` } : degerlendir(gorev, dunya, cikti, kod);
}

test('görev kimlikleri benzersiz', () => {
  expect(new Set(duraklar.map((d) => d.id)).size).toBe(duraklar.length);
  expect(gorevler).toHaveLength(gorevSayisi);
});

describe.each(gorevler.map((d) => [`${d.no}. ${d.gorev.baslik}`, d.gorev] as const))('%s', (_, gorev) => {
  test('harita doğru boyutta', () => {
    expect(gorev.harita).toHaveLength(SATIR);
    for (const satir of gorev.harita) expect([...satir]).toHaveLength(SUTUN);
  });

  test('örnek çözüm her seferinde geçiyor', async () => {
    for (let i = 0; i < TEKRAR; i++) expect(await dene(gorev, gorev.cozum)).toMatchObject({ basarili: true });
  });

  test('başlangıç kodu görevi kendiliğinden geçmiyor', async () => {
    // Sonsuz döngüyle başlayan görevler süre sınırını bekletir, birkaç deneme yeter
    for (let i = 0; i < 5; i++) expect((await dene(gorev, gorev.baslangicKodu)).basarili).toBe(false);
  });
});
