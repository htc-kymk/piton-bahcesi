import type { Konu } from '../tipler';

export const konu12: Konu = {
  ad: 'Sözlük',
  seviye: 'Usta',
  komutGosterimi: 'yok',
  ders: {
    id: 'ders-11',
    baslik: 'Sözlük nedir?',
    metin: 'Telefon rehberinde numarayı sırasıyla değil, kişinin adıyla bulursun. Python’daki sözlük de böyledir: her anahtarın bir değeri vardır. Süslü parantezle yazılır, anahtarla değer arasına iki nokta konur. Değeri almak için köşeli parantezin içine anahtarı yazarsın.',
    kod: `ses = {"kedi": "miyav", "inek": "möö"}
print(ses["kedi"])
ses["ördek"] = "vak"
print(len(ses))`,
    adimlar: [
      { satir: 1, anlatim: 'İki hayvanlı bir sözlük kurulur.', kutular: { ses: '{"kedi": "miyav", "inek": "möö"}' } },
      { satir: 2, anlatim: '"kedi" anahtarının değeri bulunur.', ekran: 'miyav' },
      { satir: 3, anlatim: 'Yeni bir anahtar ve değer eklenir.', kutular: { ses: '{"kedi": "miyav", "inek": "möö", "ördek": "vak"}' } },
      { satir: 4, anlatim: 'Artık sözlükte 3 anahtar var.', ekran: '3' },
    ],
    soru: {
      kod: `adet = {"elma": 2}
adet["elma"] += 3
print(adet["elma"])`,
      metin: 'Ekranda ne yazar?',
      secenekler: ['5', '2', 'elma'],
      dogru: 0,
      neden: 'elma anahtarının değeri 2’ydi, 3 eklenince 5 oldu.',
    },
  },
  gorevler: [
    {
      id: 'sozluk',
      baslik: 'Gizli harfler',
      aciklama: 'Köşelerdeki harfler kaç adım gideceğini söylüyor: a 2, b 4, c 5 adım. Piton c harfinin üstünde başlıyor. Harfi oku, sözlükten sayıyı bul, git ve sağa dön.',
      harita: [
        '.S....b.',
        '.#####..',
        '.#a.Y#..',
        '.#.###..',
        '.#a...b.',
      ],
      baslangicTasi: 'c',
      sart: {
        desen: /\{/,
        ogut: 'Vardın! Şimdi harflerle sayıları süslü parantezli bir sözlükte eşleştir.',
      },
      komutlar: ['adim = {"a": 2, "b": 4, "c": 5}', 'while not yuvada():', 'harf = oku()', 'ilerle(adim[harf])', 'saga_don()'],
      baslangicKodu: `adim = {"a": 2, "b": 4}
harf = oku()
print(harf)
`,
      bilgi: {
        baslik: 'Sözlük',
        metin: 'Sözlük, bir anahtarı bir değerle eşleştirir. Süslü parantezle yazılır. Köşeli parantezin içine anahtarı yazınca değerini alırsın.',
        kod: `yas = {"Ada": 9, "Can": 11}
print(yas["Can"])
yas["Ada"] = 10`,
      },
      ipucu: 'Sözlüğe c’yi de ekle. Yuvaya varana kadar oku, ilerle(adim[harf]) ve saga_don() tekrar etsin.',
      cozum: `adim = {"a": 2, "b": 4, "c": 5}
while not yuvada():
    harf = oku()
    ilerle(adim[harf])
    saga_don()`,
    },
    {
      id: 'harfsay',
      baslik: 'Harfleri say',
      aciklama: 'Taşlarda a, b ve c harfleri var. Her harften kaç tane olduğunu say. Önce a’nın, sonra b’nin, sonra c’nin sayısını yazdır.',
      harita: [
        '#...#...',
        '...#...#',
        'Shhhhhhh',
        '..#...#.',
        '#...#...',
      ],
      cevap: (d) => ['a', 'b', 'c'].map((h) => [...d.taslar.values()].filter((t) => t === h).length),
      sart: {
        desen: /\{/,
        ogut: 'Doğru saydın! Şimdi sayıları bir sözlükte tut.',
      },
      komutlar: [],
      baslangicKodu: `adet = {"a": 0, "b": 0, "c": 0}
for i in range(7):
    ilerle()
    harf = oku()
`,
      bilgi: {
        baslik: 'Sözlükle saymak',
        metin: 'Her harfin kendi sayacı olsun istiyorsan sözlük tam sana göre. adet[harf] += 1, o harfin sayacını 1 artırır. Hangi harf olduğunu sormana bile gerek kalmaz.',
        kod: `puan = {"Ada": 0, "Can": 0}
for ad in ["Can", "Ada", "Can"]:
    puan[ad] += 1
print(puan["Can"])`,
      },
      ipucu: 'Döngünün içine adet[harf] += 1 ekle. Sonunda üç print yaz.',
      cozum: `adet = {"a": 0, "b": 0, "c": 0}
for i in range(7):
    ilerle()
    harf = oku()
    adet[harf] += 1
print(adet["a"])
print(adet["b"])
print(adet["c"])`,
    },
    {
      id: 'sifre',
      baslik: 'Şifreli kelime',
      aciklama: 'Dört taşta şifreli bir kelime var. Anahtar: x harfi e, q harfi l, w harfi m, z harfi a, p harfi k demek. Kelimeyi çöz ve tek satırda yazdır.',
      harita: [
        '..#...#.',
        '#...#...',
        '.S......',
        '.#....#.',
        '...#....',
      ],
      rastgele: { tur: 'sifreliKelime', kelimeler: ['elma', 'kale', 'alem', 'emek'] },
      cevap: (d) => d.gizliKelime,
      sart: {
        desen: /\{/,
        ogut: 'Doğru kelime! Şimdi şifreyi bir sözlükle çöz.',
      },
      komutlar: [],
      baslangicKodu: `anahtar = {"x": "e", "q": "l"}
kelime = ""
`,
      bilgi: {
        baslik: 'Yazıyı harf harf kurmak',
        metin: '"" boş bir yazıdır. Her turda sonuna bir harf eklersen kelime yavaş yavaş oluşur. İlk gizli mesajlar da böyle bir tabloyla çözülürdü.',
        kod: `kelime = ""
for h in ["k", "u", "ş"]:
    kelime = kelime + h
print(kelime)`,
      },
      ipucu: '4 kez: ilerle, oku, anahtar[harf] değerini kelimenin sonuna ekle. print döngünün dışında olsun.',
      cozum: `anahtar = {"x": "e", "q": "l", "w": "m", "z": "a", "p": "k"}
kelime = ""
for i in range(4):
    ilerle()
    kelime = kelime + anahtar[oku()]
print(kelime)`,
    },
  ],
};
