import type { Konu } from '../tipler';

export const konu5: Konu = {
  ad: 'if',
  seviye: 'Orta',
  komutGosterimi: 'liste',
  ders: {
    id: 'ders-4',
    baslik: 'if ile karar vermek',
    metin: '“Yağmur yağıyorsa şemsiye al, yağmıyorsa şapka tak.” Her gün böyle kararlar verirsin. Python’da “eğer” için if, “değilse” için else yazılır. if’in yanına cevabı evet ya da hayır olan bir soru konur. Python iki yoldan yalnızca birini seçer.',
    kod: `yas = 7
if yas > 10:
    print("Büyük kaydırak")
else:
    print("Küçük kaydırak")`,
    adimlar: [
      { satir: 1, anlatim: 'yas kutusuna 7 konur.', kutular: { yas: '7' } },
      { satir: 2, anlatim: 'Soru: 7, 10’dan büyük mü? Hayır.' },
      { satir: 4, anlatim: 'Cevap hayır olduğu için 3. satır atlanır ve else kısmına geçilir.' },
      { satir: 5, anlatim: 'else’in altındaki satır çalışır.', ekran: 'Küçük kaydırak' },
    ],
    soru: {
      kod: `puan = 10
if puan > 10:
    print("Kazandın")
else:
    print("Tekrar dene")`,
      metin: 'Ekranda ne yazar?',
      secenekler: ['Tekrar dene', 'Kazandın', 'İkisi de'],
      dogru: 0,
      neden: '10, 10’dan büyük değildir, ona eşittir. Bu yüzden else çalışır.',
    },
  },
  gorevler: [
    {
      id: 'eger',
      baslik: 'Elma var mı?',
      aciklama: 'Elmalar her çalıştırmada yer değiştiriyor! Her karede önce bak, elma varsa ye.',
      harita: [
        '.#...#..',
        '...#...#',
        '.S?????Y',
        '#....#..',
        '..#.....',
      ],
      sart: {
        desen: /\bif\b/,
        ogut: 'Bu sefer şansın yaver gitti! Her durumda çalışması için if kullan.',
      },
      komutlar: ['for i in range(6):', 'ilerle()', 'if elma_var():', 'ye()'],
      baslangicKodu: `for i in range(6):
    ilerle()
    ye()
`,
      bilgi: {
        baslik: 'if ile karar vermek',
        metin: 'if “eğer” demektir. Sorunun cevabı evetse içerideki satırlar çalışır, hayırsa atlanır. Döngünün içindeki if’in altı 8 boşluk içeride olur.',
        kod: `if elma_var():
    ye()`,
      },
      ipucu: 'ye() satırının önüne if elma_var(): koy ve ye() satırını bir kademe daha içeri it.',
      cozum: `for i in range(6):
    ilerle()
    if elma_var():
        ye()`,
    },
    {
      id: 'catal',
      baslik: 'Yol ayrımı',
      aciklama: 'Yuva bazen dümdüz ileride, bazen aşağıda. Ayrıma gelince önüne bak ve doğru yolu seç.',
      harita: [
        '.#...#..',
        '...#..#.',
        '.S......',
        '#.#..#.#',
        '..#...#.',
      ],
      rastgele: { tur: 'yolAyrimi' },
      sart: {
        desen: /\belse\b/,
        ogut: 'Bu sefer denk geldi! İki yol için de çalışsın diye else kullan.',
      },
      komutlar: ['if onu_acik():', 'else:', 'ilerle(3)', 'ilerle(2)', 'saga_don()'],
      baslangicKodu: `ilerle(3)
if onu_acik():
    ilerle(3)
`,
      bilgi: {
        baslik: 'else: değilse',
        metin: 'if’in cevabı evetse üstteki kısım, hayırsa else’in altı çalışır. İkisi birden asla çalışmaz. else, if ile aynı hizada durur.',
        kod: `if onu_acik():
    print("Yol açık")
else:
    print("Yol kapalı")`,
      },
      ipucu: 'Önün kapalıysa sağa dön ve 2 kare ilerle.',
      cozum: `ilerle(3)
if onu_acik():
    ilerle(3)
else:
    saga_don()
    ilerle(2)`,
    },
    {
      id: 'buyukkucuk',
      baslik: 'Büyük mü küçük mü?',
      aciklama: 'Taştaki sayı her seferinde değişiyor. 15’ten büyükse büyük, değilse küçük yazdır.',
      harita: [
        '.#...#..',
        '...#...#',
        '.S..n...',
        '#....#..',
        '..#.....',
      ],
      cevap: (d) => (d.sayilar[0] > 15 ? 'büyük' : 'küçük'),
      sart: {
        desen: /\bif\b[^]*\boku|\boku\([^]*\bif\b/,
        ogut: 'Bu sefer tuttu! Sayıya bakıp if ile karar ver.',
      },
      komutlar: ['sayi = oku()', 'if sayi > 15:', 'else:', 'print("büyük")', 'print("küçük")'],
      baslangicKodu: `ilerle(3)
sayi = oku()
print(sayi)
`,
      bilgi: {
        baslik: 'Sayıları karşılaştırmak',
        metin: '> büyüktür, < küçüktür, == eşittir demektir. Tek = kutuya koyar, çift == ise sorar. İkisini karıştırma.',
        kod: `sayi = 8
if sayi == 8:
    print("Sekiz!")`,
      },
      ipucu: 'Önce oku() ile sayıyı kutuya al. Sonra if sayi > 15: ile sor.',
      cozum: `ilerle(3)
sayi = oku()
if sayi > 15:
    print("büyük")
else:
    print("küçük")`,
    },
  ],
};
