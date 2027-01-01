import type { Konu } from '../tipler';
import { KENDINI_CAGIRAN, faktoriyel } from './yardimcilar';

export const konu13: Konu = {
  ad: 'Özyineleme',
  seviye: 'Usta',
  komutGosterimi: 'yok',
  ders: {
    id: 'ders-12',
    baslik: 'Kendini çağıran fonksiyon',
    metin: 'İç içe geçmiş matruşka bebekleri düşün. Bebeği açarsın, içinden daha küçüğü çıkar, onu da aynı şekilde açarsın. En küçüğe gelince durursun. Bir fonksiyon da kendini daha küçük bir işle çağırabilir. Buna özyineleme denir. Nerede duracağını mutlaka söylemelisin.',
    kod: `def geri(n):
    if n == 0:
        print("Başla!")
    else:
        print(n)
        geri(n - 1)

geri(2)`,
    adimlar: [
      { satir: 8, anlatim: 'geri(2) çağrılır.', kutular: { n: '2' } },
      { satir: 2, anlatim: 'n 0 mı? Hayır, else kısmına geç.' },
      { satir: 5, anlatim: 'n yazdırılır.', ekran: '2' },
      { satir: 6, anlatim: 'Fonksiyon kendini çağırır, ama bu kez daha küçük bir sayıyla.', kutular: { n: '1' } },
      { satir: 5, anlatim: '1 de 0 değil, yazdırılır.', ekran: '1' },
      { satir: 6, anlatim: 'Bir kez daha kendini çağırır.', kutular: { n: '0' } },
      { satir: 2, anlatim: 'n 0 mı? Evet! Durma yeri burası.' },
      { satir: 3, anlatim: 'Artık kendini çağırmaz ve iş biter.', ekran: 'Başla!' },
    ],
    soru: {
      kod: `def topla(n):
    if n == 0:
        return 0
    return n + topla(n - 1)

print(topla(3))`,
      metin: 'Ekranda ne yazar?',
      secenekler: ['6', '3', '0'],
      dogru: 0,
      neden: '3 + 2 + 1 + 0 = 6.',
    },
  },
  gorevler: [
    {
      id: 'faktoriyel',
      baslik: 'Çarpım zinciri',
      aciklama: 'Taştaki sayı n olsun. n’den 1’e kadar bütün sayıların çarpımını yazdır. Örneğin 4 için 4 * 3 * 2 * 1 = 24. Fonksiyonun kendini çağırsın.',
      harita: [
        '.#...#..',
        '...#...#',
        '.S..n...',
        '#....#..',
        '..#.....',
      ],
      sayiAraligi: [3, 7],
      cevap: (d) => faktoriyel(d.sayilar[0]),
      sart: {
        desen: KENDINI_CAGIRAN,
        ogut: 'Sonuç doğru! Şimdi fonksiyonun içinde fonksiyonun kendisini çağır.',
      },
      komutlar: [],
      baslangicKodu: `def carpim(n):
    if n == 1:
        return 1
    # değilse?

ilerle(3)
print(carpim(oku()))
`,
      bilgi: {
        baslik: 'Büyük işi küçültmek',
        metin: '4’ün çarpım zinciri, 4 çarpı 3’ün zinciridir. 3’ünki de 3 çarpı 2’nin zinciri. 1’e gelince durursun. Matematikte buna “faktöriyel” denir.',
        kod: `def topla(n):
    if n == 0:
        return 0
    return n + topla(n - 1)

print(topla(4))`,
      },
      ipucu: 'n 1 değilse cevap: n çarpı carpim(n - 1).',
      cozum: `def carpim(n):
    if n == 1:
        return 1
    return n * carpim(n - 1)

ilerle(3)
print(carpim(oku()))`,
    },
    {
      id: 'sagel',
      baslik: 'Sağ el kuralı',
      aciklama: 'Labirent her seferinde baştan kuruluyor, yolu ezberleyemezsin. Her labirentte yuvayı bulan bir kod yaz.',
      harita: [
        'S.......',
        '........',
        '........',
        '........',
        '........',
      ],
      rastgele: { tur: 'labirent', hedef: 'Y' },
      sart: {
        desen: /\bs(ag|ol)_acik\(/,
        ogut: 'Yuvayı buldun! Her labirentte çalışması için sag_acik() ya da sol_acik() kullan.',
      },
      komutlar: ['while not yuvada():', 'if sag_acik():', 'elif onu_acik():', 'else:', 'saga_don()', 'sola_don()', 'ilerle()'],
      baslangicKodu: `while not yuvada():
    if onu_acik():
        ilerle()
    else:
        sola_don()
`,
      bilgi: {
        baslik: 'Labirent algoritması',
        metin: 'Sağ elini duvardan hiç çekmeden yürürsen böyle bir labirentte mutlaka çıkışı bulursun. elif “değilse ama” demektir, sorular sırayla denenir.',
        kod: `if sag_acik():
    print("sağa git")
elif onu_acik():
    print("düz git")
else:
    print("sola dön")`,
      },
      ipucu: 'Sağ açıksa sağa dön ve ilerle. Değilse ve ön açıksa ilerle. İkisi de kapalıysa sola dön.',
      cozum: `while not yuvada():
    if sag_acik():
        saga_don()
        ilerle()
    elif onu_acik():
        ilerle()
    else:
        sola_don()`,
    },
    {
      id: 'ozyineleme',
      baslik: 'Usta görevi',
      aciklama: 'Elmalar labirentin çıkmaz yollarına saklandı. Kendi kendini çağıran bir gez() fonksiyonuyla her köşeyi dolaş ve hepsini ye.',
      harita: [
        'S.......',
        '........',
        '........',
        '........',
        '........',
      ],
      rastgele: { tur: 'labirent', hedef: 'A' },
      sart: {
        desen: KENDINI_CAGIRAN,
        ogut: 'Bütün elmaları buldun! Şimdi aynı işi kendini çağıran bir fonksiyonla yap.',
      },
      komutlar: ['def gez():', 'gez()', 'for i in range(3):', 'if onu_acik():', 'ilerle()', 'saga_don()', 'sola_don()'],
      baslangicKodu: `def gez():
    if elma_var():
        ye()
    # sağa, öne ve sola bak
    # açık yol varsa ilerle ve yine gez()
    # sonunda geldiğin kareye dön

for i in range(4):
    if onu_acik():
        ilerle()
        gez()
    saga_don()
`,
      bilgi: {
        baslik: 'Özyineleme',
        metin: 'Bir fonksiyon kendini de çağırabilir. Her çağrı yolun kalan küçük parçasını gezer, çıkmaza gelince bir öncekine döner. Bilgisayarlar dosya klasörlerini de böyle dolaşır.',
        kod: `def geri_say(n):
    if n == 0:
        print("Başla!")
    else:
        print(n)
        geri_say(n - 1)

geri_say(3)`,
      },
      ipucu: 'gez() içinde sağa dön. Sonra 3 kez: önü açıksa ilerle ve gez(), ardından sola dön. Artık geriye bakıyorsun: ilerle ve iki kez sola dön.',
      cozum: `def gez():
    if elma_var():
        ye()
    saga_don()
    for i in range(3):
        if onu_acik():
            ilerle()
            gez()
        sola_don()
    ilerle()
    sola_don()
    sola_don()

for i in range(4):
    if onu_acik():
        ilerle()
        gez()
    saga_don()`,
    },
  ],
};
