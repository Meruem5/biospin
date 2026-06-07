const TEXTS = {
  topBar: {
    phone:   "+36 30 34 11 405",
    address: "6750 Algyő, Külterület 01748/72 hrsz.",
    email:   "biospinkft@biospin.hu"
  },
  navbar: {
    links: [
      { label: "KEZDŐLAP",       href: "#"         },
      { label: "RÓLUNK",         href: "#about"    },
      { label: "SZOLGÁLTATÁSOK", href: "#services" },
      { label: "TERMÉKEINK",     href: "#products" },
      { label: "KAPCSOLAT",      href: "#contact"  }
    ]
  },
  hero: {
    slides: [
      {
        tag:        "ÜDVÖZÖLJÜK A BIOSPIN KFT-NÉL",
        title:      "Ipari Megoldások",
        description:"Saválló- és rozsdamentes acéltermékek, berendezések tervezése és gyártása a vegyipar, gyógyszeripar és élelmiszeripar számára.",
        buttonText: "AJÁNLATOT KÉREK",
        buttonLink: "mailto:biospinkft@biospin.hu"
      },
      {
        tag:        "30 ÉV TAPASZTALAT",
        title:      "Precíziós Gyártás",
        description:"Saválló- és rozsdamentes acél alapanyagokból készült termékek, nyomástartó edények gyártása.",
        buttonText: "SZOLGÁLTATÁSAINK",
        buttonLink: "#services"
      },
      {
        tag:        "TERVEZÉSTŐL A BEÜZEMELÉSIG",
        title:      "Teljes Körű Szolgáltatás",
        description:"Automatizálás, irányítástechnika, helyszíni telepítés és karbantartás egyedi vagy keretszerződés alapján.",
        buttonText: "KAPCSOLAT",
        buttonLink: "#contact"
      }
    ]
  },
  qualityStrip: [
    "GMP-kompatibilis Kivitel",
    "Saválló AISI 316L Acél",
    "FDA/EU Gyógyszeripari Szabvány",
    "2014/68/EU tanúsítvány",
    "ISO Minőségbiztosítás"
  ],
  about: {
    sectionTag:   "RÓLUNK",
    sectionTitle: "Megbízható Ipari Partner",
    paragraphs: [
      "Cégünk 18 éve stabilan működő családi vállalkozás, melyben alapítóink 30 éves gépgyártói tapasztalattal szolgálják ki megrendelőink egyedi igényeit. Saválló- és rozsdamentes acélból készült termékeket, eszközöket, berendezéseket tervezünk és gyártunk vegy-, gyógyszer- és élelmiszeripar számára. Széles alvállalkozói hálózatunkkal egyedi igényekre szabott, magas minőségű megoldásokat kínálunk."
    ],
    cards: [
      { icon: "contact_phone",  title: "Folyamatos Elérhetőség", description: "Egyedi vagy keretszerződés alapján" },
      { icon: "productivity",   title: "Szakképzett Csapat",      description: "30 év tapasztalat"                 },
      { icon: "credit_score",   title: "Versenyképes Árak",       description: "Konzorciális együttműködés"        },
      { icon: "list_alt_check", title: "Minőségbiztosítás",       description: "Magas műszaki színvonal"           }
    ]
  },
  services: {
    sectionTag:   "SZOLGÁLTATÁSAINK",
    sectionTitle: "Amivel Foglalkozunk",
    cards: [
      { icon: "engineering", title: "Tervezés & Gyártás",    description: "Saválló- és rozsdamentes acél termékek, nyomástartó és nem nyomástartó berendezések egyedi tervezése és kooperációs gyártása." },
      { icon: "construction", title: "Karbantartás & Javítás", description: "Időszakos, eseti- és rendszeres javítási, karbantartási és felügyeleti tevékenységek ellátása helyszínen is."                  },
      { icon: "biotech", title: "Biotechnológia",         description: "Biotechnológiai kísérleti eszközök tervezése, gyártmányfejlesztése és beüzemelése labormérettől fél üzemi méretig."            },
      { icon: "automation", title: "Automatizálás",           description: "Irányítástechnikai, vezérlési és automatizálási feladatok megoldása a tervezéstől a beüzemelésig."                             }
    ]
  },
  products: {
    sectionTag:   "TERMÉKEINK",
    sectionTitle: "Referencia Munkáink",
    carouselItems: [
      {
        icon: "desk",
        label: "Bútorok",
        description: "Az Ön elképzelései alapján, egyedi méretkere szabott rozsdamentes acél bútorokat tervezünk és gyártunk, akár speciális funkciókkal kiegészítve, szükség esetén tiszta- és steriltéri üzemi követelményeknek megfelelve.",
        gallery: "https://ww.biospin.hu/cloud/s/fJpAzc765kCG3Qr"
      },
      {
        icon: "vaccines",
        label: "Injekció töltő üzemi eszközök",
        description: "Injekció töltő üzemi eszközök – Ampullák kezeléséhez, töltéséhez, tárolásához, szállításához steril, precíz kivitelben.",
        gallery: "https://ww.biospin.hu/cloud/s/JxD8sr3YdYzaKGZ",
        localImages: [
          "assets/gallery/injekcio/DSC05588.JPG",
          "assets/gallery/injekcio/DSC05869.JPG",
          "assets/gallery/injekcio/DSC06630.JPG",
          "assets/gallery/injekcio/IMG_20191216_120806.jpg",
          "assets/gallery/injekcio/IMG_20191219_132059.jpg",
          "assets/gallery/injekcio/IMG_20201110_103534.jpg",
          "assets/gallery/injekcio/IMG_20210930_104626.jpg",
          "assets/gallery/injekcio/IMG_20210930_104702.jpg",
          "assets/gallery/injekcio/IMG_20211013_112017.jpg",
          "assets/gallery/injekcio/IMG_20230327_141858.jpg",
          "assets/gallery/injekcio/IMG_20251202_134628.jpg"
        ]
      },
      {
        icon: "dishwasher",
        label: "Mosogatók, eszközmosók",
        description: "Gyógyszergyártás során használt eszközök professzionális tisztításához speciális, validálható, dedikált vagy univerzális mosogatóeszközöket és kiegészítő feltéteket tervezünk és gyártunk. Megoldásaink biztosítják a hatósági előírások teljes körű betartását, miközben optimalizálják a hatékonyságot és a biztonságot a kritikus tisztítási folyamatokban.",
        gallery: "https://ww.biospin.hu/cloud/s/jaETKJHxoFxNeAw",
        localImages: [
          "assets/gallery/Mosogato/20161020_152232.jpg",
          "assets/gallery/Mosogato/IMG_20260204_140555.jpg",
          "assets/gallery/Mosogato/IMG_20260204_140607.jpg",
          "assets/gallery/Mosogato/IMG_20260204_140828.jpg",
          "assets/gallery/Mosogato/IMG_20260204_141015.jpg",
          "assets/gallery/Mosogato/IMG_20260303_133052.jpg",
          "assets/gallery/Mosogato/IMG_20260303_133142.jpg",
          "assets/gallery/Mosogato/IMG_20260303_133149.jpg",
          "assets/gallery/Mosogato/IMG_20260303_133222.jpg"
        ]
      },
      {
        icon: "propane_tank",
        label: "Nyomástartó tartályok, nyomószűrők",
        description: "Saválló és rozsdamentes acélból készült nyomástartó tartályok – teljes dokumentációval, hatósági engedélyekkel. Nagy hatékonyságú nyomószűrők a termelékeny gyógyszeripari alapanyaggyártás igényeire szabva.",
        gallery: "https://ww.biospin.hu/cloud/s/n4MZiKNTR6f3Ab5",
        localImages: [
          "assets/gallery/Nyomastarto/1000literes duplikált szedőtartályok - PED.jpg",
          "assets/gallery/Nyomastarto/IMG_20190509_153250.jpg",
          "assets/gallery/Nyomastarto/IMG_20190509_153350.jpg",
          "assets/gallery/Nyomastarto/IMG_20190509_153636.jpg",
          "assets/gallery/Nyomastarto/IMG_20190531_111624.jpg",
          "assets/gallery/Nyomastarto/IMG_20210930_131440.jpg"
        ]
      },
      {
        icon: "mode_fan",
        label: "Oldatkészítők, keverős készülékek",
        description: "Oldatkészítő keverős készülékeink az Ön üzemi igényeihez igazodnak – testre szabott hatékonyság minden kihívásra.\nKivitelek sokszínűsége:\n• Űrtartalom és csonkelrendezés egyszerűtől a komplexig az Ön specifikációjának megfelelően\n• Duplikált, fűthető, szigetelt opciók a tökéletes hőmérséklet szabályozáshoz.\n• Mobil változat a könnyű mozgathatósághoz, vagy fix telepítés a maximális hatékonysághoz.\n• Hatékony alsó vagy felső keverőmű, holttérmentes leürítés – gyors, tiszta, megbízható oldatkészítés.",
        gallery: "https://ww.biospin.hu/cloud/s/bNRbdSns9gxY2zw",
        localImages: [
          "assets/gallery/Oldatkeszito/DSC05615.JPG",
          "assets/gallery/Oldatkeszito/DSC05617.JPG",
          "assets/gallery/Oldatkeszito/DSC05619.JPG",
          "assets/gallery/Oldatkeszito/DSC05625.JPG",
          "assets/gallery/Oldatkeszito/IMG_20190531_111610.jpg",
          "assets/gallery/Oldatkeszito/IMG_20241107_141709.jpg"
        ]
      },
      {
        icon: "pill",
        label: "Tablettázó üzemi eszközök és gépek",
        description: "A tablettázó üzemek egyik elsődleges kihívása a por állagú alapanyagok biztonságos, hatékony és kiporzás mentes kezelése, töltése, tárolása és továbbítása. Erre kínálunk átgondolt műszaki megoldásokat az üzemi igényeket kielégítve.",
        gallery: "https://ww.biospin.hu/cloud/s/5qD3ejabc2fEGKR",
        localImages: [
          "assets/gallery/Tablettazo/20161108_133019.jpg",
          "assets/gallery/Tablettazo/DSC06490.JPG",
          "assets/gallery/Tablettazo/IMG_20190530_160751.jpg",
          "assets/gallery/Tablettazo/IMG_20190530_160814.jpg",
          "assets/gallery/Tablettazo/IMG_20200416_082653.jpg",
          "assets/gallery/Tablettazo/IMG_20200922_112137.jpg",
          "assets/gallery/Tablettazo/IMG_20200922_112535.jpg",
          "assets/gallery/Tablettazo/IMG_20201109_120152.jpg",
          "assets/gallery/Tablettazo/IMG_20210706_102102.jpg",
          "assets/gallery/Tablettazo/IMG_20210930_105738.jpg",
          "assets/gallery/Tablettazo/IMG_20251216_142959.jpg",
          "assets/gallery/Tablettazo/IMG_20251216_143004.jpg",
          "assets/gallery/Tablettazo/Kanál.JPG",
          "assets/gallery/Tablettazo/Kézi lapát.JPG"
        ]
      },
      {
        icon: "background_grid_small",
        label: "Kézi sziták",
        description: "Saját fejlesztésű kézi sziták poranyagok hatékony szitálására, amelyek DN300-tól DN600-as méretig csatlakoztathatók hordókhoz vagy konténerekhez.\n\nCserélhető betétes változat: Tisztítható, moduláris – gyors szétszerelés, minimális leállás.\nDedikált változat: Kompakt, speciális igényekre szabott.",
        gallery: "https://ww.biospin.hu/cloud/s/K7pXRNky7ZymBG2",
        localImages: [
          "assets/gallery/Kezi_szita/IMG_20200423_104857.jpg",
          "assets/gallery/Kezi_szita/IMG_20230508_102859.jpg"
        ]
      },
      {
        icon: "heat",
        label: "Hőcserélők",
        gallery: "https://ww.biospin.hu/cloud/s/mryg4GcreeLNzLR",
        localImages: [
          "assets/gallery/Hocserelo/IMG_20241119_111518.jpg",
          "assets/gallery/Hocserelo/IMG_20241206_110605.jpg"
        ]
      },
      {
        icon: "circle",
        label: "Polikarbonát csövek",
        description: "Polikarbonát csövek minden méretben, kis- és nagy mennyiségben.",
        gallery: "https://ww.biospin.hu/cloud/s/srn95RJXdfmjbF6",
        localImages: [
          "assets/gallery/Polikarbonat/IMG_20211013_111323.jpg"
        ]
      }
    ],
    carouselBrand: "BIOSPIN KFT."
  },
  stats: [
    { value: 30,   label: "Év tapasztalat"   },
    { value: 80,   label: "Elégedett Ügyfél" },
    { value: 1500, label: "Elkészült projekt" }
  ],
  whyUs: {
    sectionTag:   "MIÉRT MINKET",
    sectionTitle: "Válasszon Bennünket",
    items: [
      { title: "Stabilitás",            description: "18 éve működő cég, folyamatos növekedéssel."                     },
      { title: "Konzorciális Erő",      description: "Célorientált alvállalkozói hálózat a Dél-Alföldi Régióban"       },
      { title: "Teljes Vertikum",       description: "Tervezéstől a beüzemelésig és végátadásig"                        },
      { title: "Modern Eszközpark",     description: "A legmodernebb célorientált eszközökkel rendelkező üzem"          },
      { title: "Helyszíni Szolgáltatás",description: "Telepítés, beüzemelés, karbantartás a helyszínen"                }
    ],
    image: {
      icon:     "🏭",
      name:     "BioSpin Kft.",
      location: "Algyő, Magyarország"
    }
  },
  ui: {
    carouselHint: "Kattintson egy referencia munkára a galéria megtekintéséhez",
    mapCta:        "📍 Kattintson az útvonaltervezéshez",
    lightbox: {
      loading:    "BETÖLTÉS...",
      closeLabel: "Bezárás",
      prevLabel:  "Előző",
      nextLabel:  "Következő"
    }
  },
  footer: {
    description: "Acéltermékek, eszközök és berendezések tervezése, gyártása a vegyipari, gyógyszeripari és élelmiszeripari ágazatok számára. Megbízható partner a Dél-Alföldi Régióban.",
    contact: {
      heading: "Kapcsolat",
      address: "6750 Algyő, Külterület 01748/72 hrsz.",
      phone:   "+36 30 34 11 405",
      email:   "biospinkft@biospin.hu"
    },
    quickLinks: {
      heading: "Gyors Linkek",
      items: [
        { label: "Kezdőlap",      href: "#hero"     },
        { label: "Szolgáltatások", href: "#services" },
        { label: "Termékeink",    href: "#products"  },
        { label: "Kapcsolat",     href: "#contact"   },
        { label: "Támogatások",   href: "#"          }
      ]
    },
    copyright: "© 2026 BioSpin Kft. Minden jog fenntartva."
  }
};
