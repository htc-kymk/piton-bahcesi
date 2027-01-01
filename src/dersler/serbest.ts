import type { Gorev } from '../tipler';

export const serbestBahce: Gorev = {
  id: 'serbest',
  baslik: 'Serbest bahçe',
  aciklama: 'Burada görev yok. boya() ile geçtiğin yerleri renklendir, istediğin resmi yap.',
  harita: [
    '........',
    '.S......',
    '........',
    '........',
    '........',
  ],
  serbest: true,
  komutlar: ['boya("mavi")', 'ilerle(2)', 'saga_don()', 'sola_don()', 'for i in range(4):', 'print("Bitti!")'],
  baslangicKodu: `renkler = ["mavi", "sari", "kirmizi", "mor"]
for renk in renkler:
    boya(renk)
    ilerle(3)
    saga_don()
`,
  bilgi: {
    baslik: 'Kendi fikrini dene',
    metin: 'Renkler: mavi, sari, kirmizi, mor, turuncu, pembe, beyaz, siyah. boya("yok") boyamayı bırakır. Kodunu bozmaktan korkma, her zaman baştan başlayabilirsin.',
    kod: `boya("pembe")
ilerle(4)`,
  },
  ipucu: 'Bir harf çizmeyi dene. L harfi için: aşağı 3, sola dön, ileri 2.',
  cozum: `boya("mor")
saga_don()
ilerle(3)
sola_don()
ilerle(2)`,
};
