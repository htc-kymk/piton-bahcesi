import type { Konu } from '../tipler';

export const konu1: Konu = {
  ad: 'Komutlar',
  seviye: 'Kolay',
  komutGosterimi: 'dugme',
  ders: {
    id: 'ders-0',
    baslik: 'Komut nedir?',
    metin: 'Bilgisayar çok hızlıdır ama ne yapacağına kendi karar vermez. Ona yapacağı işleri satır satır yazarsın. Her satır bir komuttur, hepsine birden program denir. Tıpkı yemek tarifi gibi, en üstten başlayıp sırayla yapar. Aşağıdaki print, ekrana yazı yazdıran komuttur.',
    kod: `print("Uyan")
print("Giyin")
print("Okula git")`,
    adimlar: [
      { satir: 1, anlatim: 'Python en üst satırdan başlar. İlk komutu yapar.', ekran: 'Uyan' },
      { satir: 2, anlatim: 'Sonra bir alttaki satıra geçer.', ekran: 'Giyin' },
      { satir: 3, anlatim: 'Son satırı da yapar. Başka satır kalmadı, program biter. Satırların yerini değiştirseydin önce okula gidip sonra giyinirdin!', ekran: 'Okula git' },
    ],
    soru: {
      kod: `print("Ayran")
print("Simit")`,
      metin: 'Ekranda ilk hangisi yazar?',
      secenekler: ['Ayran', 'Simit', 'İkisi aynı anda'],
      dogru: 0,
      neden: 'Python yukarıdan aşağıya gider, önce ilk satırı yapar.',
    },
  },
  gorevler: [
    {
      id: 'ilk',
      baslik: 'İlk adım',
      aciklama: 'Piton yuvasına gitmek istiyor. Ona kaç adım atacağını sen söyle.',
      harita: [
        '..#...#.',
        '#.......',
        '.S..Y..#',
        '.....#..',
        '..#.....',
      ],
      komutlar: ['ilerle()'],
      baslangicKodu: `ilerle()
`,
      bilgi: {
        baslik: 'Komut nedir?',
        metin: 'Komut, bilgisayara verdiğin tek bir emirdir. Python komutları yukarıdan aşağıya, sırayla yapar. Sondaki parantezler “şimdi yap” demektir.',
        kod: `ilerle()
ilerle()`,
      },
      ipucu: 'Yuva 3 kare ileride. Her ilerle() tek bir kare gider.',
      cozum: `ilerle()
ilerle()
ilerle()`,
    },
    {
      id: 'donus',
      baslik: 'Dönüş zamanı',
      aciklama: 'Yuva bu kez yukarıda. Önce ilerle, sonra dön, sonra yine ilerle.',
      harita: [
        '...#....',
        '....Y..#',
        '..#.....',
        '.S......',
        '#....#..',
      ],
      komutlar: ['ilerle()', 'sola_don()', 'saga_don()'],
      baslangicKodu: `ilerle()
ilerle()
`,
      bilgi: {
        baslik: 'Sıra önemlidir',
        metin: 'Aynı komutlar farklı sırada farklı sonuç verir. Dönmek yer değiştirmez, piton yalnızca yönünü değiştirir. Sol ve sağ, pitonun baktığı yöne göredir.',
        kod: `ilerle()
sola_don()
ilerle()`,
      },
      ipucu: '3 adım at, sola dön, 2 adım daha at.',
      cozum: `ilerle()
ilerle()
ilerle()
sola_don()
ilerle()
ilerle()`,
    },
    {
      id: 'elma',
      baslik: 'Karnım aç',
      aciklama: 'Elmanın üstüne gelince ye() komutunu ver, sonra yuvaya git. Piton yedikçe uzar!',
      harita: [
        '..#.....',
        '......#.',
        '.S.A....',
        '#....#..',
        '...Y....',
      ],
      komutlar: ['ilerle()', 'ye()', 'sola_don()', 'saga_don()'],
      baslangicKodu: `ilerle()
`,
      bilgi: {
        baslik: 'Doğru yerde doğru komut',
        metin: 'ye() ancak piton elmanın üstündeyken işe yarar. Bilgisayar tahmin yürütmez, tam olarak yazdığını yapar.',
        kod: `ilerle()
ye()`,
      },
      ipucu: '2 adım at, ye, sağa dön, 2 adım daha at.',
      cozum: `ilerle()
ilerle()
ye()
saga_don()
ilerle()
ilerle()`,
    },
  ],
};
