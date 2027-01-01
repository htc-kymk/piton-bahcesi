import type { Konu } from '../tipler';
import { asalMi } from './yardimcilar';

export const konu9: Konu = {
  ad: 'return',
  seviye: 'Zor',
  komutGosterimi: 'yok',
  ders: {
    id: 'ders-8',
    baslik: 'return ile cevap almak',
    metin: 'Bazı fonksiyonlar bir iş yapar, bazıları bir soruyu cevaplar. Hesap makinesine sayı verirsin, o da sana sonuç verir. return, fonksiyonun cevabını geri gönderir. print ekrana yazar, return ise cevabı programına verir. Böylece o cevabı kutuya koyabilir ya da başka hesapta kullanabilirsin.',
    kod: `def iki_kat(n):
    return n * 2

a = iki_kat(5)
print(a + 1)`,
    adimlar: [
      { satir: 1, anlatim: 'Python iki_kat komutunu öğrenir.', kutular: { iki_kat: 'bir komut' } },
      { satir: 4, anlatim: 'Önce sağ taraf: iki_kat çağrılır ve n kutusuna 5 girer.', kutular: { n: '5' } },
      { satir: 2, anlatim: '5 * 2 hesaplanır, return 10 cevabını geri gönderir.' },
      { satir: 4, anlatim: 'Gelen cevap a kutusuna konur. Fonksiyon bittiği için n kutusu kaybolur.', kutular: { a: '10', n: null } },
      { satir: 5, anlatim: '10 + 1 yazdırılır.', ekran: '11' },
    ],
    soru: {
      kod: `def bir_ekle(n):
    return n + 1

print(bir_ekle(bir_ekle(1)))`,
      metin: 'Ekranda ne yazar?',
      secenekler: ['3', '2', '11'],
      dogru: 0,
      neden: 'İçteki çağrı 2 verir. Dıştaki de ona 1 ekler.',
    },
  },
  gorevler: [
    {
      id: 'buyukolan',
      baslik: 'Hangisi büyük?',
      aciklama: 'İki taşı oku. Büyük olanı bulan buyuk_olan(a, b) fonksiyonunu yaz ve sonucu yazdır.',
      harita: [
        '.#...#..',
        '...#...#',
        '.Sn.n...',
        '#....#..',
        '..#.....',
      ],
      cevap: (d) => Math.max(...d.sayilar),
      sart: {
        desen: /\bif\b[^]*\breturn\b/,
        ogut: 'Doğru sayı! Ama her zaman tutmaz. Fonksiyonun içinde if ile karşılaştır.',
      },
      komutlar: [],
      baslangicKodu: `def buyuk_olan(a, b):
    return a

ilerle()
birinci = oku()
ilerle(2)
ikinci = oku()
print(buyuk_olan(birinci, ikinci))
`,
      bilgi: {
        baslik: 'return işi bitirir',
        metin: 'Python return satırına gelince cevabı verir ve fonksiyondan çıkar. Altındaki satırlar çalışmaz. Bu yüzden iki farklı return yazabilirsin.',
        kod: `def isaret(n):
    if n < 0:
        return "eksi"
    return "artı"

print(isaret(4))`,
      },
      ipucu: 'a, b’den büyükse a’yı, değilse b’yi geri ver.',
      cozum: `def buyuk_olan(a, b):
    if a > b:
        return a
    return b

ilerle()
birinci = oku()
ilerle(2)
ikinci = oku()
print(buyuk_olan(birinci, ikinci))`,
    },
    {
      id: 'return',
      baslik: 'Çiftleri topla',
      aciklama: 'Yalnızca çift sayıları topla ve toplamı print ile söyle. Sayının çift olup olmadığını cift_mi(n) fonksiyonun cevaplasın.',
      harita: [
        '#...#...',
        '...#...#',
        'Snnnnnn.',
        '..#...#.',
        '#...#...',
      ],
      cevap: (d) => d.sayilar.filter((n) => n % 2 === 0).reduce((a, b) => a + b, 0),
      sart: {
        desen: /\breturn\b[^]*%|%[^]*\breturn\b/,
        ogut: 'Toplam doğru! Şimdi çift kontrolünü return ve % ile kendi fonksiyonunda yap.',
      },
      komutlar: ['def cift_mi(n):', 'return n % 2 == 0', 'if cift_mi(sayi):', 'toplam += sayi', 'print(toplam)'],
      baslangicKodu: `def cift_mi(n):
    return True

toplam = 0
for i in range(6):
    ilerle()
    sayi = oku()
    if cift_mi(sayi):
        toplam += sayi
print(toplam)
`,
      bilgi: {
        baslik: 'return ile cevap vermek',
        metin: 'return, fonksiyonun cevabını geri verir. % işareti bölmeden kalanı bulur: 7 % 2 sonucu 1, 8 % 2 sonucu 0. Kalan 0 ise sayı çifttir.',
        kod: `def topla(a, b):
    return a + b

print(topla(3, 4) * 2)`,
      },
      ipucu: 'Şu an cift_mi her sayıya True diyor. Kalanı 0 ile karşılaştır, iki eşittir kullan.',
      cozum: `def cift_mi(n):
    return n % 2 == 0

toplam = 0
for i in range(6):
    ilerle()
    sayi = oku()
    if cift_mi(sayi):
        toplam += sayi
print(toplam)`,
    },
    {
      id: 'asal',
      baslik: 'Asal avcısı',
      aciklama: 'Taşlardaki sayıların kaçı asal? Asal sayı 1’den büyüktür, yalnızca 1’e ve kendine tam bölünür. En sonda kaç tane olduğunu yazdır.',
      harita: [
        '#...#...',
        '...#...#',
        'Snnnnnn.',
        '..#...#.',
        '#...#...',
      ],
      cevap: (d) => d.sayilar.filter(asalMi).length,
      sart: {
        desen: /%/,
        ogut: 'Sayı doğru! Şimdi asal olup olmadığını % ile gerçekten kontrol et.',
      },
      komutlar: [],
      baslangicKodu: `def asal_mi(n):
    # 2’den n’ye kadar bölenleri dene
    return True

adet = 0
for i in range(6):
    ilerle()
`,
      bilgi: {
        baslik: 'Hepsini denemek',
        metin: 'range(2, n), 2’den başlar ve n’den bir önce durur. Bölenlerden biri kalansız bölerse sayı asal değildir, hemen False dön. Hiçbiri bölmediyse sonda True dön.',
        kod: `for b in range(2, 6):
    print(b, 12 % b == 0)`,
      },
      ipucu: 'Döngünün içinde if n % b == 0: return False. return True ise döngünün dışında olmalı. 1 sayısını en başta ayrıca ele.',
      cozum: `def asal_mi(n):
    if n < 2:
        return False
    for b in range(2, n):
        if n % b == 0:
            return False
    return True

adet = 0
for i in range(6):
    ilerle()
    if asal_mi(oku()):
        adet += 1
print(adet)`,
    },
  ],
};
