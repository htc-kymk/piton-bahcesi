import type { Konu } from '../tipler';

export const konu2: Konu = {
  ad: 'Sayı ve yazı',
  seviye: 'Kolay',
  komutGosterimi: 'liste',
  ders: {
    id: 'ders-1',
    baslik: 'Sayılar ve yazılar',
    metin: 'Python iki şeyi birbirinden ayırır: sayılar ve yazılar. Yazılar tırnak içinde durur, sayılar tırnaksız yazılır. Python tırnak içine hiç dokunmaz, olduğu gibi bırakır. Tırnaksız bir hesap görürse önce hesaplar.',
    kod: `print("2 + 3")
print(2 + 3)
print("kar" + "puz")`,
    adimlar: [
      { satir: 1, anlatim: 'Tırnak var, demek ki bu bir yazı. Python hesap yapmaz, aynen yazar.', ekran: '2 + 3' },
      { satir: 2, anlatim: 'Tırnak yok, demek ki bu bir hesap. Python toplar ve sonucu yazar.', ekran: '5' },
      { satir: 3, anlatim: 'İki yazıyı + ile toplarsan yan yana yapışırlar.', ekran: 'karpuz' },
    ],
    soru: {
      kod: 'print("5" + "5")',
      metin: 'Ekranda ne yazar?',
      secenekler: ['55', '10', '5 + 5'],
      dogru: 0,
      neden: 'Tırnak içinde oldukları için ikisi de yazı. Yazılar toplanınca yan yana yapışır.',
    },
  },
  gorevler: [
    {
      id: 'sayi',
      baslik: 'Uzun yol',
      aciklama: 'Yol uzun ama kodun kısa olabilir. Parantezin içine adım sayısını yaz.',
      harita: [
        '...#....',
        '.S....A.',
        '..##....',
        '.#......',
        '...##.Y.',
      ],
      sart: {
        desen: /ilerle\(\s*\d/,
        ogut: 'Vardın! Şimdi parantezin içine sayı yazarak dene: ilerle(5)',
      },
      komutlar: ['ilerle(2)', 'ye()', 'saga_don()'],
      baslangicKodu: `ilerle(2)
`,
      bilgi: {
        baslik: 'Parantezin içindeki bilgi',
        metin: 'Bir komuta fazladan bilgi verebilirsin. ilerle(4), dört kez ilerle() yazmakla aynıdır. Bu bilgiye “parametre” denir.',
        kod: 'ilerle(4)',
      },
      ipucu: 'Elma 5 kare ileride, yuva da elmanın 3 kare altında.',
      cozum: `ilerle(5)
ye()
saga_don()
ilerle(3)`,
    },
    {
      id: 'merhaba',
      baslik: 'Merhaba de',
      aciklama: 'Kaplumbağanın yanına git ve ona Merhaba de.',
      harita: [
        '.#......',
        '......#.',
        '..#.....',
        '.S...T..',
        '#.....#.',
      ],
      merhabaDe: true,
      komutlar: ['ilerle(2)', 'print("Merhaba")'],
      baslangicKodu: `ilerle(1)
print("Selam")
`,
      bilgi: {
        baslik: 'print ile konuşmak',
        metin: 'print, parantezin içindekini ekrana yazar. Yazılar tırnak içinde durur. Böyle yazılara Python’da “string” denir.',
        kod: `print("Bugün hava güzel")
print(2 + 3)`,
      },
      ipucu: '3 adım atınca kaplumbağanın yanındasın. Sonra print("Merhaba") yaz.',
      cozum: `ilerle(3)
print("Merhaba")`,
    },
    {
      id: 'hesap',
      baslik: 'Zor hesap',
      aciklama: 'Kaplumbağa 125 + 378 kaç eder merak ediyor. Yanına git ve hesabı Python’a yaptır.',
      harita: [
        '...#....',
        '.#....#.',
        '.S....T.',
        '..#.....',
        '.....#..',
      ],
      cevap: () => 503,
      sart: {
        desen: /print\([^\n]*\+/,
        ogut: 'Doğru! Ama hesabı sen yapma, print içinde Python yapsın.',
      },
      komutlar: ['ilerle(4)', 'print(125 + 378)'],
      baslangicKodu: `ilerle(4)
print("125 + 378")
`,
      bilgi: {
        baslik: 'Tırnak farkı',
        metin: 'Tırnak içindeki her şey yazıdır, olduğu gibi yazılır. Tırnaksız yazarsan Python önce hesaplar. Çarpma için *, bölme için / kullanılır.',
        kod: `print("6 * 7")
print(6 * 7)`,
      },
      ipucu: 'Tırnakları kaldırınca ne oluyor?',
      cozum: `ilerle(4)
print(125 + 378)`,
    },
  ],
};
