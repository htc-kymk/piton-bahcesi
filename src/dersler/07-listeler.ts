import type { Konu } from '../tipler';

export const konu7: Konu = {
  ad: 'Listeler',
  seviye: 'Orta',
  komutGosterimi: 'liste',
  ders: {
    id: 'ders-6',
    baslik: 'Liste nedir?',
    metin: 'Değişken bir kutuysa liste, yan yana dizilmiş kutulardan oluşan bir trendir. Alışveriş listesi gibi birçok şeyi sırayla tutar. Köşeli parantezle yazılır. Vagonların numarası 0’dan başlar, yani ilk vagon 0 numaradır.',
    kod: `meyve = ["elma", "armut"]
meyve.append("kiraz")
print(meyve[0])
print(len(meyve))`,
    adimlar: [
      { satir: 1, anlatim: 'İki vagonlu bir liste kurulur.', kutular: { meyve: '["elma", "armut"]' } },
      { satir: 2, anlatim: 'append, listenin sonuna yeni bir vagon ekler.', kutular: { meyve: '["elma", "armut", "kiraz"]' } },
      { satir: 3, anlatim: 'meyve[0] ilk vagondakini verir. Sayma 0’dan başlar!', ekran: 'elma' },
      { satir: 4, anlatim: 'len, listede kaç şey olduğunu söyler.', ekran: '3' },
    ],
    soru: {
      kod: `renk = ["mavi", "sarı", "mor"]
print(renk[1])`,
      metin: 'Ekranda ne yazar?',
      secenekler: ['sarı', 'mavi', 'mor'],
      dogru: 0,
      neden: '0 numara mavi, 1 numara sarı.',
    },
  },
  gorevler: [
    {
      id: 'liste',
      baslik: 'Yol tarifi',
      aciklama: 'Yol içeri doğru kıvrılıyor. Kenar uzunluklarını bir listeye yaz, piton sırayla okusun.',
      harita: [
        '.S......',
        '.#####..',
        '.#..Y#..',
        '.#.###..',
        '.#......',
      ],
      sart: {
        desen: /\[/,
        ogut: 'Vardın! Şimdi uzunlukları köşeli parantezli bir listeye koy.',
      },
      komutlar: ['yol = [5, 4]', 'for adim in yol:', 'ilerle(adim)', 'saga_don()'],
      baslangicKodu: `yol = [5, 4]
for adim in yol:
    ilerle(adim)
    saga_don()
`,
      bilgi: {
        baslik: 'Liste',
        metin: 'Liste, birçok değeri sırayla tutar. Değerler köşeli parantez içinde, virgülle ayrılır. for, listedekileri tek tek eline alır.',
        kod: `meyveler = ["elma", "armut"]
for m in meyveler:
    print(m)`,
      },
      ipucu: 'Kenarları say: 5, 4, 4, 2, 2.',
      cozum: `yol = [5, 4, 4, 2, 2]
for adim in yol:
    ilerle(adim)
    saga_don()`,
    },
    {
      id: 'yonler',
      baslik: 'Sözlü tarif',
      aciklama: 'Tarif bir listede: duz, duz, sol, duz, sag, duz, sag. Her sözde gerekiyorsa dön, sonra 1 kare ilerle.',
      harita: [
        '..#...#.',
        '##....##',
        '.##.#Y#.',
        '.S...#..',
        '#..#..#.',
      ],
      sart: {
        desen: /\[[^]*\bfor\b[^]*\bif\b/,
        ogut: 'Vardın! Şimdi listeyi for ile gez ve if ile karar ver.',
      },
      komutlar: ['for yon in yonler:', 'if yon == "sag":', 'if yon == "sol":', 'saga_don()', 'sola_don()', 'ilerle()'],
      baslangicKodu: `yonler = ["duz", "duz", "sol", "duz", "sag", "duz", "sag"]
for yon in yonler:
    ilerle()
`,
      bilgi: {
        baslik: 'Listeyi gezip karar vermek',
        metin: 'for, listedeki sözleri tek tek yon kutusuna koyar. Her birinde if ile “bu söz sağ mı?” diye sorabilirsin. Yazıları karşılaştırırken de == kullanılır.',
        kod: `for hava in ["güneş", "yağmur"]:
    if hava == "yağmur":
        print("Şemsiye al")`,
      },
      ipucu: 'Döngünün içinde iki if olsun, biri sag biri sol için. ilerle() ikisinden sonra ve döngünün içinde.',
      cozum: `yonler = ["duz", "duz", "sol", "duz", "sag", "duz", "sag"]
for yon in yonler:
    if yon == "sag":
        saga_don()
    if yon == "sol":
        sola_don()
    ilerle()`,
    },
    {
      id: 'ters',
      baslik: 'Tersten söyle',
      aciklama: 'Beş taştaki sayıları sırayla bir listeye koy. Sonra listeyi sondan başa doğru, her satıra bir sayı gelecek şekilde yazdır.',
      harita: [
        '..#...#.',
        '#...#...',
        '.Snnnnn.',
        '.#....#.',
        '...#....',
      ],
      cevap: (d) => [...d.sayilar].reverse(),
      sart: {
        desen: /\boku\(/,
        ogut: 'Doğru! Ama sayıları oku() ile taşlardan al.',
      },
      komutlar: ['sayilar = []', 'sayilar.append(oku())', 'for sayi in reversed(sayilar):', 'print(sayi)'],
      baslangicKodu: `sayilar = []
for i in range(5):
    ilerle()
    sayilar.append(oku())
print(sayilar)
`,
      bilgi: {
        baslik: 'Boş liste doldurmak',
        metin: '[] boş bir listedir. append, listenin sonuna yeni bir şey ekler. reversed ise listeyi sondan başa doğru gezdirir.',
        kod: `harfler = []
harfler.append("a")
harfler.append("b")
for h in reversed(harfler):
    print(h)`,
      },
      ipucu: 'Son satırdaki print yerine ikinci bir for yaz: for sayi in reversed(sayilar):',
      cozum: `sayilar = []
for i in range(5):
    ilerle()
    sayilar.append(oku())
for sayi in reversed(sayilar):
    print(sayi)`,
    },
  ],
};
