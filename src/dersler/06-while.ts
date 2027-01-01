import type { Konu } from '../tipler';

export const konu6: Konu = {
  ad: 'while',
  seviye: 'Orta',
  komutGosterimi: 'liste',
  ders: {
    id: 'ders-5',
    baslik: 'while döngüsü nedir?',
    metin: 'for kaç kez tekrar edeceğini baştan bilir. Peki ya bilmiyorsan? “Çorba bitene kadar kaşıkla” derken kaşık sayısını söylemezsin. while “olduğu sürece” demektir. Her turdan önce sorusunu sorar, cevap evetse bir tur daha döner. İçeride bir şey değişmezse döngü hiç bitmez!',
    kod: `pil = 2
while pil > 0:
    print(pil)
    pil = pil - 1
print("Bitti")`,
    adimlar: [
      { satir: 1, anlatim: 'pil kutusuna 2 konur.', kutular: { pil: '2' } },
      { satir: 2, anlatim: 'Soru: 2, 0’dan büyük mü? Evet, içeri gir.' },
      { satir: 3, anlatim: 'pil yazdırılır.', ekran: '2' },
      { satir: 4, anlatim: 'pil 1 azalır.', kutular: { pil: '1' } },
      { satir: 2, anlatim: 'Başa dön, yeniden sor: 1, 0’dan büyük mü? Evet.' },
      { satir: 3, anlatim: 'Yine yazdırılır.', ekran: '1' },
      { satir: 4, anlatim: 'pil 0 olur.', kutular: { pil: '0' } },
      { satir: 2, anlatim: '0, 0’dan büyük mü? Hayır. Döngü biter.' },
      { satir: 5, anlatim: 'Döngünün dışındaki satır çalışır.', ekran: 'Bitti' },
    ],
    soru: {
      kod: `n = 2
while n < 5:
    print(n)
    n = n + 1`,
      metin: 'Kaç sayı yazdırılır?',
      secenekler: ['3', '5', 'Hiç bitmez'],
      dogru: 0,
      neden: '2, 3 ve 4 yazılır. n 5 olunca soru hayır der.',
    },
  },
  gorevler: [
    {
      id: 'while',
      baslik: 'Yol bitene kadar',
      aciklama: 'Yolun uzunluğu her seferinde değişiyor. Piton çalıya gelene kadar gitsin.',
      harita: [
        '.#....#.',
        '..#.#..#',
        '.S......',
        '#...#.#.',
        '..#....#',
      ],
      rastgele: { tur: 'yolUzunlugu' },
      sart: {
        desen: /\bwhile\b/,
        ogut: 'Bu kez denk geldi! Uzunluk değişince de çalışsın diye while kullan.',
      },
      komutlar: ['while onu_acik():', 'ilerle()'],
      baslangicKodu: `ilerle(3)
`,
      bilgi: {
        baslik: 'while döngüsü',
        metin: 'while “olduğu sürece” demektir. Kaç kez tekrar edeceğini bilmiyorsan işe yarar. Cevap hayır olunca döngü biter.',
        kod: `while onu_acik():
    ilerle()`,
      },
      ipucu: '“Önü açık olduğu sürece ilerle” cümlesini Python’a çevir.',
      cozum: `while onu_acik():
    ilerle()`,
    },
    {
      id: 'gerisayim',
      baslik: 'Geri sayım',
      aciklama: 'Roket gibi kalk! Önce 5’ten 1’e kadar say, her sayıyı yazdır. Sonra yuvaya git.',
      harita: [
        '..#...#.',
        '.#...#..',
        '.S...Y..',
        '....#..#',
        '.#......',
      ],
      cevap: () => [5, 4, 3, 2, 1],
      sart: {
        desen: /\bwhile\b/,
        ogut: 'Doğru saydın! Şimdi while döngüsüyle say.',
      },
      komutlar: ['n = 5', 'while n > 0:', 'print(n)', 'n = n - 1', 'ilerle(4)'],
      baslangicKodu: `n = 5
print(n)
ilerle(4)
`,
      bilgi: {
        baslik: 'Sayan döngü',
        metin: 'while, her turdan önce sorusunu yeniden sorar. Bu yüzden içeride bir şey değişmeli. n hiç küçülmezse döngü sonsuza kadar sürer.',
        kod: `n = 1
while n < 4:
    print(n)
    n = n + 1`,
      },
      ipucu: 'while n > 0: altında önce yazdır, sonra n’yi 1 azalt. ilerle(4) döngünün dışında, en solda olsun.',
      cozum: `n = 5
while n > 0:
    print(n)
    n = n - 1
ilerle(4)`,
    },
    {
      id: 'final',
      baslik: 'Büyük labirent',
      aciklama: 'Öğrendiğin her şeyi kullan. Önü açıksa ilerle, değilse sağa dön, elma görürsen ye. Yuvaya kadar devam!',
      harita: [
        '.S......',
        '#######.',
        '.....Y#.',
        '.######.',
        '.??????.',
      ],
      sart: {
        desen: /\bwhile\b/,
        ogut: 'Harika! Şimdi aynı yolu while ile, saymadan bul.',
      },
      komutlar: ['while not yuvada():', 'if onu_acik():', 'else:', 'if elma_var():', 'ilerle()', 'saga_don()', 'ye()'],
      baslangicKodu: `while not yuvada():
    if onu_acik():
        ilerle()
`,
      bilgi: {
        baslik: 'if ve else',
        metin: 'else “değilse” demektir. if’in cevabı hayır olunca else’in altı çalışır. not ise cevabı tersine çevirir: not yuvada(), “yuvada değil” demektir.',
        kod: `if onu_acik():
    ilerle()
else:
    saga_don()`,
      },
      ipucu: 'while’ın içinde iki soru var: elma var mı, önü açık mı? Önü kapalıysa else ile saga_don().',
      cozum: `while not yuvada():
    if elma_var():
        ye()
    if onu_acik():
        ilerle()
    else:
        saga_don()`,
    },
  ],
};
