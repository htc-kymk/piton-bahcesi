import type { Konu } from '../tipler';

export const konu11: Konu = {
  ad: 'Algoritma',
  seviye: 'Zor',
  komutGosterimi: 'yok',
  ders: {
    id: 'ders-10',
    baslik: 'Algoritma nedir?',
    metin: 'Algoritma, bir problemi çözmek için adım adım izlenen yoldur. En çok kullanılan yöntemlerden biri biriktirmektir: boş bir kutuyla başla, listeyi gez, her seferinde kutuyu güncelle. Sayma, toplama ve en büyüğü bulma hep böyle yapılır. toplam += s, toplam = toplam + s yazmanın kısa yoludur.',
    kod: `toplam = 0
for s in [4, 1, 6]:
    toplam += s
print(toplam)`,
    adimlar: [
      { satir: 1, anlatim: 'Kutu boş başlar: 0.', kutular: { toplam: '0' } },
      { satir: 2, anlatim: 'Listedeki ilk sayı alınır.', kutular: { s: '4' } },
      { satir: 3, anlatim: 'Toplama eklenir: 0 + 4.', kutular: { toplam: '4' } },
      { satir: 2, anlatim: 'Sıradaki sayı.', kutular: { s: '1' } },
      { satir: 3, anlatim: '4 + 1.', kutular: { toplam: '5' } },
      { satir: 2, anlatim: 'Son sayı.', kutular: { s: '6' } },
      { satir: 3, anlatim: '5 + 6.', kutular: { toplam: '11' } },
      { satir: 4, anlatim: 'Döngü bitti, sonuç hazır.', ekran: '11' },
    ],
    soru: {
      kod: `sayac = 0
for s in [3, 8, 5, 9]:
    if s > 4:
        sayac += 1
print(sayac)`,
      metin: 'Ekranda ne yazar?',
      secenekler: ['3', '4', '22'],
      dogru: 0,
      neden: '4’ten büyük olanlar 8, 5 ve 9. Sayaç üç kez arttı.',
    },
  },
  gorevler: [
    {
      id: 'sayac',
      baslik: 'Elma sayacı',
      aciklama: 'Elmaların sayısı her seferinde değişiyor. Hepsini ye ve en sonda kaç elma yediğini print ile söyle.',
      harita: [
        '.#...#..',
        '...#...#',
        'S???????',
        '#....#..',
        '..#.....',
      ],
      cevap: (d) => d.ilkElmalar.length,
      komutlar: ['sayac = 0', 'sayac = sayac + 1', 'for i in range(7):', 'if elma_var():', 'ye()', 'print(sayac)'],
      baslangicKodu: `sayac = 0
for i in range(7):
    ilerle()
    if elma_var():
        ye()
print(sayac)
`,
      bilgi: {
        baslik: 'Sayarak biriktirmek',
        metin: 'sayac = sayac + 1, kutudaki sayıyı alır, 1 ekler ve geri koyar. Kısa yazılışı sayac += 1. Kutuyu döngüden önce sıfırlamayı unutma.',
        kod: `toplam = 0
for sayi in [5, 2, 8]:
    toplam += sayi
print(toplam)`,
      },
      ipucu: 'Sayacı yalnızca elma yediğinde artır. Yani bu satır if’in içinde olmalı.',
      cozum: `sayac = 0
for i in range(7):
    ilerle()
    if elma_var():
        ye()
        sayac += 1
print(sayac)`,
    },
    {
      id: 'enbuyuk',
      baslik: 'En büyük sayı',
      aciklama: 'Taşların üstünde sayılar var ve hep değişiyor. oku() ile hepsine bak, en büyüğünü print ile söyle.',
      harita: [
        '..#...#.',
        '#...#...',
        '.Snnnnn.',
        '.#....#.',
        '...#....',
      ],
      cevap: (d) => Math.max(...d.sayilar),
      sart: {
        desen: /\boku\(/,
        ogut: 'Doğru sayı! Ama tahmin değil, oku() ile bulmalısın.',
      },
      komutlar: ['en_buyuk = 0', 'sayi = oku()', 'if sayi > en_buyuk:', 'en_buyuk = sayi', 'print(en_buyuk)'],
      baslangicKodu: `en_buyuk = 0
for i in range(5):
    ilerle()
    sayi = oku()
    print(sayi)
`,
      bilgi: {
        baslik: 'Karşılaştırıp hatırlamak',
        metin: 'Bu gerçek bir algoritma. Şimdiye kadarki en büyüğü aklında tut. Daha büyüğünü görünce onu değiştir. Sona gelince elinde en büyük kalır.',
        kod: `if sayi > en_buyuk:
    en_buyuk = sayi`,
      },
      ipucu: 'Yeni sayı en_buyuk kutusundakinden büyükse kutuya onu koy. print döngüden sonra, en solda olmalı.',
      cozum: `en_buyuk = 0
for i in range(5):
    ilerle()
    sayi = oku()
    if sayi > en_buyuk:
        en_buyuk = sayi
print(en_buyuk)`,
    },
    {
      id: 'sirala',
      baslik: 'Küçükten büyüğe',
      aciklama: 'Taşları oku, sayıları küçükten büyüğe sıralayıp her satıra bir sayı yazdır. Hazır sort ve sorted yasak!',
      harita: [
        '..#...#.',
        '#...#...',
        '.Snnnnn.',
        '.#....#.',
        '...#....',
      ],
      cevap: (d) => [...d.sayilar].sort((a, b) => a - b),
      sart: {
        desen: /^(?![^]*\bsort(ed)?\b)[^]*\boku\(/,
        ogut: 'Doğru sıraladın! Şimdi hazır sort olmadan, kendi algoritmanla dene.',
      },
      komutlar: [],
      baslangicKodu: `sayilar = []
for i in range(5):
    ilerle()
    sayilar.append(oku())

# şimdi sırala
`,
      bilgi: {
        baslik: 'Kabarcık sıralama',
        metin: 'Yan yana iki sayıya bak, soldaki büyükse yer değiştir. Listeyi baştan sona her geçişinde en büyük kalan sona kayar. Yeterince geçince liste sıralanır.',
        kod: `a = [7, 2]
if a[0] > a[1]:
    a[0], a[1] = a[1], a[0]
print(a)`,
      },
      ipucu: 'İç içe iki döngü kur: dıştaki 5 geçiş, içteki i için range(4). İçeride sayilar[i] ile sayilar[i + 1] sayılarını karşılaştır.',
      cozum: `sayilar = []
for i in range(5):
    ilerle()
    sayilar.append(oku())

for gecis in range(5):
    for i in range(4):
        if sayilar[i] > sayilar[i + 1]:
            sayilar[i], sayilar[i + 1] = sayilar[i + 1], sayilar[i]

for sayi in sayilar:
    print(sayi)`,
    },
  ],
};
