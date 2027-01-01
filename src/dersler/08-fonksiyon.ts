import type { Konu } from '../tipler';

export const konu8: Konu = {
  ad: 'Fonksiyon',
  seviye: 'Orta',
  komutGosterimi: 'liste',
  ders: {
    id: 'ders-7',
    baslik: 'Fonksiyon nedir?',
    metin: 'Fonksiyon, kendi yaptığın komuttur. “Diş fırçala” deyince macunu sürmen, fırçalaman ve ağzını çalkalaman gerektiğini bilirsin, her seferinde anlatmazlar. def ile komutuna bir ad verir, altına ne yapacağını yazarsın. Parantezin içine de dışarıdan gelecek bilginin adını koyabilirsin.',
    kod: `def selam(ad):
    print("Merhaba " + ad)

selam("Ada")
selam("Can")`,
    adimlar: [
      { satir: 1, anlatim: 'Python selam komutunu öğrenir. Henüz ekrana bir şey yazmaz, yalnızca tarifi aklında tutar.', kutular: { selam: 'bir komut' } },
      { satir: 4, anlatim: 'Şimdi komut çağrılıyor. "Ada" yazısı ad kutusuna girer.', kutular: { ad: '"Ada"' } },
      { satir: 2, anlatim: 'Tarifteki satır çalışır.', ekran: 'Merhaba Ada' },
      { satir: 5, anlatim: 'Aynı komut bir daha çağrılır, bu kez ad kutusunda "Can" var.', kutular: { ad: '"Can"' } },
      { satir: 2, anlatim: 'Tarif aynı, sonuç farklı!', ekran: 'Merhaba Can' },
    ],
    soru: {
      kod: `def kare(n):
    print(n * n)

kare(3)`,
      metin: 'Ekranda ne yazar?',
      secenekler: ['9', '6', 'Hiçbir şey'],
      dogru: 0,
      neden: 'n kutusuna 3 girdi, 3 * 3 = 9.',
    },
  },
  gorevler: [
    {
      id: 'fonksiyon',
      baslik: 'Kendi komutun',
      aciklama: 'Üç elma üç küçük girintide duruyor. elma_al adında kendi komutunu yap ve üç kez kullan.',
      harita: [
        '..#..#..',
        '##.#.#.#',
        '##A#A#A#',
        'S.......',
        '.#...#..',
      ],
      sart: {
        desen: /\bdef\b/,
        ogut: 'Hepsini yedin! Şimdi tekrar eden kısmı def ile kendi komutuna çevir.',
      },
      komutlar: ['def elma_al():', 'elma_al()', 'ilerle()', 'sola_don()', 'saga_don()', 'ye()'],
      baslangicKodu: `def elma_al():
    ilerle(2)
    sola_don()
    ilerle()
    ye()

elma_al()
`,
      bilgi: {
        baslik: 'def ile komut icat etmek',
        metin: 'def ile komutuna ad verirsin, altına ne yapacağını yazarsın. Adını parantezle çağırınca bütün satırlar çalışır. Buna “fonksiyon” denir.',
        kod: `def selamla():
    print("Merhaba")
    print("Nasılsın?")

selamla()`,
      },
      ipucu: 'Elmayı yedikten sonra yola dön ve yine sağa bak: iki kez sola dön, ilerle, bir kez daha sola dön.',
      cozum: `def elma_al():
    ilerle(2)
    sola_don()
    ilerle()
    ye()
    sola_don()
    sola_don()
    ilerle()
    sola_don()

for i in range(3):
    elma_al()`,
    },
    {
      id: 'parametre',
      baslik: 'Ayarlanabilir komut',
      aciklama: 'Her köşede bir elma var ama aralar farklı. git_ye(n) komutunu yaz: n kare gitsin, elmayı yesin, sağa dönsün.',
      harita: [
        '.S.....A',
        '.#####..',
        '.#A.##..',
        '.#.####.',
        '..A....A',
      ],
      sart: {
        desen: /\bdef\s+\w+\(\s*[A-Za-z_]/,
        ogut: 'Hepsini yedin! Şimdi def ile parametre alan bir komut yaz.',
      },
      komutlar: ['def git_ye(n):', 'git_ye(6)', 'ilerle(n)', 'ye()', 'saga_don()'],
      baslangicKodu: `def git_ye(n):
    ilerle()

git_ye(6)
`,
      bilgi: {
        baslik: 'Parametreli fonksiyon',
        metin: 'Fonksiyonun parantezindeki ad, dışarıdan gelen değeri tutar. git_ye(6) dersen n 6 olur, git_ye(2) dersen 2 olur. Tek tarif, çok kullanım.',
        kod: `def kare_al(n):
    print(n * n)

kare_al(4)
kare_al(9)`,
      },
      ipucu: 'Aralar sırayla 6, 4, 5 ve 2 kare.',
      cozum: `def git_ye(n):
    ilerle(n)
    ye()
    saga_don()

for uzunluk in [6, 4, 5, 2]:
    git_ye(uzunluk)`,
    },
    {
      id: 'zipla',
      baslik: 'İki ayarlı komut',
      aciklama: 'zipla(a, b) komutunu yaz: a kare ileri, b kare yukarı gitsin, elmayı yesin ve yine sağa baksın.',
      harita: [
        '.#...#.A',
        '..##A...',
        '#..#.#..',
        '.#.A..#.',
        '.S..#.#.',
      ],
      sart: {
        desen: /\bdef\s+\w+\([^),\n]+,/,
        ogut: 'Hepsini yedin! Şimdi iki parametreli bir komut yaz.',
      },
      komutlar: ['def zipla(a, b):', 'zipla(2, 1)', 'ilerle(a)', 'ilerle(b)', 'sola_don()', 'saga_don()', 'ye()'],
      baslangicKodu: `def zipla(a, b):
    ilerle(a)

zipla(2, 1)
`,
      bilgi: {
        baslik: 'İki parametre',
        metin: 'Bir fonksiyon birden çok bilgi alabilir, aralarına virgül konur. Sıra önemlidir: zipla(2, 1) yazınca a 2, b 1 olur.',
        kod: `def tanit(ad, yas):
    print(ad, yas)

tanit("Ada", 9)`,
      },
      ipucu: 'Üç zıplama var: (2, 1), (1, 2) ve (3, 1).',
      cozum: `def zipla(a, b):
    ilerle(a)
    sola_don()
    ilerle(b)
    saga_don()
    ye()

zipla(2, 1)
zipla(1, 2)
zipla(3, 1)`,
    },
  ],
};
