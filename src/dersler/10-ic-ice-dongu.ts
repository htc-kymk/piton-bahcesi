import type { Konu } from '../tipler';

export const konu10: Konu = {
  ad: 'İç içe döngü',
  seviye: 'Zor',
  komutGosterimi: 'yok',
  ders: {
    id: 'ders-9',
    baslik: 'Döngü içinde döngü',
    metin: 'Saatin yelkovanını düşün: akrep bir adım atana kadar yelkovan bütün turu tamamlar. İç içe döngüler de böyledir. Dıştaki döngünün her turunda içteki döngü baştan sona çalışır. Satır ve sütunları gezmek, resim çizmek ve oyun tahtası kurmak için kullanılır.',
    kod: `for satir in range(2):
    for sutun in range(2):
        print(satir, sutun)`,
    adimlar: [
      { satir: 1, anlatim: 'Dış döngünün ilk turu.', kutular: { satir: '0' } },
      { satir: 2, anlatim: 'İç döngü başlar.', kutular: { sutun: '0' } },
      { satir: 3, anlatim: 'İki sayı yan yana yazılır.', ekran: '0 0' },
      { satir: 2, anlatim: 'İç döngü devam eder. Dıştaki yerinde bekliyor.', kutular: { sutun: '1' } },
      { satir: 3, anlatim: 'satir hâlâ 0.', ekran: '0 1' },
      { satir: 1, anlatim: 'İç döngü bitti, dıştaki bir adım attı.', kutular: { satir: '1' } },
      { satir: 2, anlatim: 'İç döngü en baştan başlar!', kutular: { sutun: '0' } },
      { satir: 3, anlatim: 'Yazdırılır.', ekran: '1 0' },
      { satir: 2, anlatim: 'İç döngünün son turu.', kutular: { sutun: '1' } },
      { satir: 3, anlatim: 'Toplam 2 çarpı 2, yani 4 kez yazıldı.', ekran: '1 1' },
    ],
    soru: {
      kod: `for a in range(3):
    for b in range(4):
        print("*")`,
      metin: 'Kaç yıldız yazılır?',
      secenekler: ['12', '7', '4'],
      dogru: 0,
      neden: 'Dışta 3 tur, her turda 4 yıldız: 3 * 4 = 12.',
    },
  },
  gorevler: [
    {
      id: 'icice',
      baslik: 'Döngü içinde döngü',
      aciklama: 'Karenin her kenarında 3 elma var, kenar sayısı da 4. En fazla 6 satırla hepsini ye.',
      harita: [
        '..BAAA..',
        '#.A##A.#',
        '..A##A..',
        '#.AAAA.#',
        '...#....',
      ],
      enFazlaSatir: 6,
      sart: {
        desen: /\bfor\b[^]*\n +for\b/,
        ogut: 'Hepsini yedin! Şimdi bir döngünün içine ikinci bir döngü koyarak dene.',
      },
      komutlar: ['for kenar in range(4):', 'for i in range(3):', 'ilerle()', 'ye()', 'saga_don()'],
      baslangicKodu: `for kenar in range(4):
    ilerle()
    ye()
    saga_don()
`,
      bilgi: {
        baslik: 'İç içe döngüler',
        metin: 'İçteki döngü, dıştaki döngünün her turunda baştan sona çalışır. Dışta 4, içte 3 tur varsa toplam 12 kez tekrar edilir.',
        kod: `for satir in range(2):
    for i in range(3):
        print(satir, i)`,
      },
      ipucu: 'İçteki döngü bir kenarı bitirsin. Dıştaki döngü bunu 4 kez yapsın ve her kenardan sonra dönsün.',
      cozum: `for kenar in range(4):
    for i in range(3):
        ilerle()
        ye()
    saga_don()`,
    },
    {
      id: 'yildiz',
      baslik: 'Yıldız merdiveni',
      aciklama: 'Kaplumbağanın yanına git ve ona yıldızlardan merdiven çiz: ilk satırda 1, son satırda 5 yıldız.',
      harita: [
        '.#......',
        '......#.',
        '..#.....',
        '.S...T..',
        '#.....#.',
      ],
      enFazlaSatir: 4,
      cevap: () => ['*', '**', '***', '****', '*****'],
      sart: {
        desen: /\b(for|while)\b/,
        ogut: 'Güzel merdiven! Şimdi döngüyle çiz.',
      },
      komutlar: [],
      baslangicKodu: `ilerle(3)
print("*")
print("**")
`,
      bilgi: {
        baslik: 'Yazıyı çoğaltmak',
        metin: 'Python’da yazı bir sayıyla çarpılabilir: "ha" * 3 sonucu hahaha olur. range(1, 6) ise 1, 2, 3, 4, 5 sayılarını verir.',
        kod: `for i in range(1, 4):
    print("ha" * i)`,
      },
      ipucu: 'Döngü sayısı kaçıncı satırda olduğunu söyler. O satırda o kadar yıldız var.',
      cozum: `ilerle(3)
for i in range(1, 6):
    print("*" * i)`,
    },
    {
      id: 'tarla',
      baslik: 'Bütün tarlayı tara',
      aciklama: 'Elmalar 8 sütun ve 5 satırlık tarlaya rastgele dağılıyor. Kıvrıla kıvrıla her kareye uğra, hiçbirini kaçırma.',
      harita: [
        'S???????',
        '????????',
        '????????',
        '????????',
        '????????',
      ],
      sart: {
        desen: /\bfor\b[^]*\n +for\b|\bwhile\b/,
        ogut: 'Hepsini yedin! Şimdi satırları iç içe döngüyle tara.',
      },
      komutlar: ['for satir in range(5):', 'for i in range(7):', 'if satir % 2 == 0:', 'else:', 'bak()', 'ilerle()', 'saga_don()', 'sola_don()'],
      baslangicKodu: `def bak():
    if elma_var():
        ye()

for i in range(7):
    ilerle()
    bak()
`,
      bilgi: {
        baslik: 'Sistemli aramak',
        metin: 'Rastgele gezmek yerine her kareye bir düzenle uğra. Soldan sağa giden satırlarda sona gelince sağa, sağdan sola gidenlerde sola dönmek gerekir. Satır numarasının çift ya da tek olması bunu söyler.',
        kod: `for satir in range(5):
    if satir % 2 == 0:
        print("sağa gidiyor")
    else:
        print("sola gidiyor")`,
      },
      ipucu: 'Satır sonunda dön, 1 ilerle, bak, aynı yöne bir daha dön. Son satırdan sonra (satir 4 iken) aşağı inme.',
      cozum: `def bak():
    if elma_var():
        ye()

for satir in range(5):
    for i in range(7):
        ilerle()
        bak()
    if satir < 4:
        if satir % 2 == 0:
            saga_don()
            ilerle()
            saga_don()
        else:
            sola_don()
            ilerle()
            sola_don()
        bak()`,
    },
  ],
};
