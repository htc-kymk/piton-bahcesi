import type { Konu } from '../tipler';

export const konu4: Konu = {
  ad: 'for',
  seviye: 'Orta',
  komutGosterimi: 'liste',
  ders: {
    id: 'ders-3',
    baslik: 'for döngüsü nedir?',
    metin: 'Aynı işi 100 kez yapman gerekse 100 satır yazar mıydın? for döngüsü tekrarı senin yerine yapar. range(3) “üç kez” demektir. Tekrar edecek satırlar 4 boşluk içeride durur. Python neyin tekrar edeceğini bu boşluktan anlar. i ise kaçıncı turda olduğunu tutan kutudur ve saymaya 0’dan başlar.',
    kod: `for i in range(3):
    print("Hop")
print("Bitti")`,
    adimlar: [
      { satir: 1, anlatim: 'Döngü başlar. İlk turda i kutusu 0 olur.', kutular: { i: '0' } },
      { satir: 2, anlatim: 'İçerideki satır çalışır.', ekran: 'Hop' },
      { satir: 1, anlatim: 'İçeride satır kalmadı, Python başa döner. İkinci tur, i artık 1.', kutular: { i: '1' } },
      { satir: 2, anlatim: 'Aynı satır bir daha çalışır.', ekran: 'Hop' },
      { satir: 1, anlatim: 'Üçüncü ve son tur, i 2 oldu.', kutular: { i: '2' } },
      { satir: 2, anlatim: 'Üçüncü kez yazar.', ekran: 'Hop' },
      { satir: 3, anlatim: 'Üç tur bitti. Bu satır içeride değil, o yüzden yalnızca bir kez çalışır.', ekran: 'Bitti' },
    ],
    soru: {
      kod: `for i in range(4):
    print("A")
print("B")`,
      metin: 'B kaç kez yazılır?',
      secenekler: ['1', '4', '5'],
      dogru: 0,
      neden: 'print("B") en solda, döngünün dışında. Tekrar etmez.',
    },
  },
  gorevler: [
    {
      id: 'dongu',
      baslik: 'Tekrar tekrar',
      aciklama: 'Yan yana 5 elma var. Aynı satırları 5 kez yazma, for ile tekrar ettir.',
      harita: [
        '..#...#.',
        '#.......',
        '.SAAAAA.',
        '.....#..',
        '.#......',
      ],
      sart: {
        desen: /\bfor\b/,
        ogut: 'Hepsini yedin! Şimdi aynı işi for döngüsüyle yap.',
      },
      komutlar: ['for i in range(5):', 'ilerle()', 'ye()'],
      baslangicKodu: `for i in range(2):
    ilerle()
    ye()
`,
      bilgi: {
        baslik: 'for döngüsü',
        metin: 'range(3) “üç kez” demektir. Tekrar edilecek satırlar 4 boşluk içeride durur. İki nokta üst üste (:) işaretini unutma.',
        kod: `for i in range(3):
    print("Hop!")`,
      },
      ipucu: 'range parantezindeki sayı kaç kez tekrar edeceğini söyler.',
      cozum: `for i in range(5):
    ilerle()
    ye()`,
    },
    {
      id: 'kare',
      baslik: 'Kareyi dolaş',
      aciklama: 'Karenin dört köşesinde elma var. En fazla 4 satır kodla hepsini ye.',
      harita: [
        '..B..A..',
        '#..##..#',
        '.#.##.#.',
        '..A..A..',
        '#......#',
      ],
      enFazlaSatir: 4,
      sart: {
        desen: /\bfor\b/,
        ogut: 'Hepsini yedin! Şimdi for döngüsüyle yap.',
      },
      komutlar: ['for i in range(4):', 'ilerle(3)', 'ye()', 'saga_don()'],
      baslangicKodu: `for i in range(4):
    ilerle(1)
`,
      bilgi: {
        baslik: 'Bir kenar, dört tekrar',
        metin: 'Karenin dört kenarı birbirinin aynısı. Bir kenarı doğru yazarsan gerisini döngü halleder. Önce bir kenarı düşün, sonra tekrar ettir.',
        kod: `for i in range(4):
    print("bir kenar")`,
      },
      ipucu: 'Bir kenar: 3 kare ilerle, ye, sağa dön.',
      cozum: `for i in range(4):
    ilerle(3)
    ye()
    saga_don()`,
    },
    {
      id: 'merdiven',
      baslik: 'Merdiven',
      aciklama: 'Merdiveni tırman. Bir basamak hangi komutlardan oluşuyor? Onu bul, sonra tekrar ettir.',
      harita: [
        '.....Y..',
        '...#...#',
        '..#..#..',
        '.#..#...',
        '.S.#..#.',
      ],
      sart: {
        desen: /\bfor\b/,
        ogut: 'Tırmandın! Şimdi basamakları for ile tekrar ettir.',
      },
      komutlar: ['for i in range(4):', 'ilerle()', 'sola_don()', 'saga_don()'],
      baslangicKodu: `for i in range(3):
    ilerle()
    sola_don()
`,
      bilgi: {
        baslik: 'Deseni bulmak',
        metin: 'Programcılar tekrar eden parçayı arar. Döngünün içine birden çok komut koyabilirsin. Hepsi aynı hizada, 4 boşluk içeride olmalı.',
        kod: `for i in range(2):
    ilerle()
    saga_don()`,
      },
      ipucu: 'Bir basamak: ilerle, sola dön, ilerle, sağa dön. Toplam 4 basamak var.',
      cozum: `for i in range(4):
    ilerle()
    sola_don()
    ilerle()
    saga_don()`,
    },
  ],
};
