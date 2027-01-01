import type { Konu } from '../tipler';

export const konu3: Konu = {
  ad: 'Değişken',
  seviye: 'Kolay',
  komutGosterimi: 'liste',
  ders: {
    id: 'ders-2',
    baslik: 'Değişken nedir?',
    metin: 'Değişken, üstünde adı yazan bir kutudur. İçine bir değer koyarsın ve sonra adını söyleyerek onu geri istersin. Oyunlardaki puan ve can sayısı da böyle kutularda durur. = işareti burada “eşittir” değil, “kutuya koy” demektir.',
    kod: `elma = 3
elma = elma + 2
print(elma)`,
    adimlar: [
      { satir: 1, anlatim: 'elma adında bir kutu açılır, içine 3 konur.', kutular: { elma: '3' } },
      { satir: 2, anlatim: 'Önce sağ taraf hesaplanır: kutudaki 3 artı 2, yani 5. Sonuç aynı kutuya konur, eski 3 gider.', kutular: { elma: '5' } },
      { satir: 3, anlatim: 'print kutunun adını değil, içindekini yazar. Çünkü elma tırnaksız yazılmış.', ekran: '5' },
    ],
    soru: {
      kod: `x = 4
x = x + 1
x = x + 1
print(x)`,
      metin: 'Ekranda ne yazar?',
      secenekler: ['6', '4', 'x'],
      dogru: 0,
      neden: 'Kutu önce 4, sonra 5, sonra 6 oldu.',
    },
  },
  gorevler: [
    {
      id: 'degisken',
      baslik: 'Sayıyı sakla',
      aciklama: 'Üç kez aynı uzunlukta yürüyeceksin. Sayıyı adim adlı kutuda sakla ve her seferinde onu kullan.',
      harita: [
        '.S......',
        '##..#...',
        '..#...#.',
        '.#..#...',
        '.Y......',
      ],
      sart: {
        desen: /ilerle\(\s*[A-Za-z_]/,
        ogut: 'Vardın! Şimdi sayıyı bir değişkende sakla ve ilerle(adim) yaz.',
      },
      komutlar: ['adim = 4', 'ilerle(adim)', 'saga_don()'],
      baslangicKodu: `adim = 2
ilerle(adim)
saga_don()
`,
      bilgi: {
        baslik: 'Değişken bir kutudur',
        metin: 'Değişken, üstünde adı yazan bir kutu gibidir. = işareti sağdaki değeri kutuya koyar. Kutudaki sayıyı değiştirirsen onu kullanan her satır değişir.',
        kod: `yas = 9
print(yas)
print(yas + 1)`,
      },
      ipucu: 'Bütün kenarlar 4 kare. İlk satırı adim = 4 yap, üç kez ilerle(adim) yaz.',
      cozum: `adim = 4
ilerle(adim)
saga_don()
ilerle(adim)
saga_don()
ilerle(adim)`,
    },
    {
      id: 'buyuyen',
      baslik: 'Büyüyen adımlar',
      aciklama: 'Her dönüşten sonra yol 1 kare uzuyor: 1, 2, 3, 4. Tek bir adim kutusu kullan ve onu büyüt.',
      harita: [
        '.Y..#...',
        '#.#..#..',
        '...S...#',
        '#.#..#..',
        '#......#',
      ],
      sart: {
        desen: /\b(\w+)\s*(=\s*\1\s*\+|\+=)/,
        ogut: 'Vardın! Şimdi adim = adim + 1 ile kutuyu büyüterek dene.',
      },
      komutlar: ['adim = 1', 'adim = adim + 1', 'ilerle(adim)', 'saga_don()'],
      baslangicKodu: `adim = 1
ilerle(adim)
saga_don()
adim = adim + 1
`,
      bilgi: {
        baslik: 'Kutudaki değeri değiştirmek',
        metin: 'adim = adim + 1 satırında Python önce sağ tarafı hesaplar: kutudaki sayıya 1 ekler. Sonra sonucu aynı kutuya koyar. Eski sayı silinir.',
        kod: `para = 10
para = para - 3
print(para)`,
      },
      ipucu: '“İlerle, dön, büyüt” üçlüsünü yaz. Dördüncü kenarda yuvaya varırsın.',
      cozum: `adim = 1
ilerle(adim)
saga_don()
adim = adim + 1
ilerle(adim)
saga_don()
adim = adim + 1
ilerle(adim)
saga_don()
adim = adim + 1
ilerle(adim)`,
    },
    {
      id: 'ikikutu',
      baslik: 'İki kutu',
      aciklama: 'Dikdörtgenin dört köşesinde elma var. Uzun kenarı en, kısa kenarı boy kutusunda sakla.',
      harita: [
        '.B....A.',
        '..####..',
        '#.####.#',
        '.A....A.',
        '..#..#..',
      ],
      sart: {
        desen: /ilerle\(\s*([A-Za-z_]\w*)\s*\)[^]*ilerle\(\s*(?!\1\b)[A-Za-z_]/,
        ogut: 'Hepsini yedin! Şimdi iki ayrı değişken kullanarak dene.',
      },
      komutlar: ['en = 5', 'boy = 3', 'ilerle(en)', 'ilerle(boy)', 'ye()', 'saga_don()'],
      baslangicKodu: `en = 5
boy = 1
ilerle(en)
ye()
saga_don()
`,
      bilgi: {
        baslik: 'Birden çok değişken',
        metin: 'İstediğin kadar kutun olabilir, yeter ki adları farklı olsun. Kutuya ne sakladığını anlatan bir ad seç. Böylece kodunu okuyan herkes anlar.',
        kod: `en = 6
boy = 2
print(en * boy)`,
      },
      ipucu: 'Sıra şöyle: en, boy, en, boy. Her köşede ye ve sağa dön. Son elma başladığın yerde.',
      cozum: `en = 5
boy = 3
ilerle(en)
ye()
saga_don()
ilerle(boy)
ye()
saga_don()
ilerle(en)
ye()
saga_don()
ilerle(boy)
ye()`,
    },
  ],
};
