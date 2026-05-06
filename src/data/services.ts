export interface ServiceBenefit {
  icon: string; // inline SVG path string (hairline, 24×24 viewBox)
  title: string;
  desc: string;
}

export interface Service {
  slug: string;
  shortTitle: string;
  title: string;
  tagline: string;
  seo: { title: string; description: string; keywords: string };
  heroSubtitle: string;
  heroImage: string;     // URL – háttérkép a hero szekcióhoz (pl. /images/services/hero-butortarolas.jpg)
  intro: string[];
  useCases: Array<{ title: string; desc: string }>;
  useCasesImage: string; // URL – 1:1 arányú kép az Élethelyzetek szekció jobb oldalán
  benefits: ServiceBenefit[];
  whyUs: Array<{ title: string; desc: string }>;
  image: string;         // URL – általános szolgáltatás kép
  icon: string;          // inline SVG path string (hairline, 24×24 viewBox)
}

export const services: Service[] = [
  {
    slug: 'butortarolas',
    shortTitle: 'Bútortárolás',
    title: 'Bútortárolás Budapesten',
    tagline: 'Bútoraid biztonságban – amíg szükséged van rá',
    image: '/images/services/butortarolas.jpg',
    heroImage: '/images/services/hero-butortarolas.jpg',
    useCasesImage: '/images/services/usecases-butortarolas.jpg',
    icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    seo: {
      title: 'Bútortárolás Budapest | Biztonságos bútor tárolás – ZEDStore',
      description: 'Biztonságos bútortárolás Budapesten a ZEDStore Kft.-től. Becsomagolás, gondos tárolás, rugalmas időtartam. 3.300 Ft/m²-től. Kérj ajánlatot!',
      keywords: 'bútortárolás Budapest, bútor tárolás, átmeneti bútortárolás, bútor raktározás Budapest, ZEDStore bútor',
    },
    heroSubtitle: 'Felújítás, költözés, hosszabb távollét – bármi legyen az ok, bútoraid nálunk teljes biztonságban pihennek. Szakszerű becsomagolás, földszinti raktár, éjjel-nappali őrzés.',
    intro: [
      'A bútorok tárolása nem csupán egy logisztikai feladat – ez a lakásod, az otthonodat alkotó tárgyak védelme. A ZEDStore raktáraiban minden bútordarabot úgy kezelünk, mintha a sajátunk lenne: gondosan becsomagolva, letakarva, a lehető legjobb körülmények között.',
      'Legyen szó felújításról, válásról, költözésről vagy hosszabb külföldi tartózkodásról – rugalmas feltételeinkkel napra pontosan annyit fizetsz, amennyit ténylegesen igénybe veszel. Nincsenek rejtett díjak, nincsenek meglepetések.',
    ],
    useCases: [
      { title: 'Lakásfelújítás', desc: 'A felújítás ideje alatt biztonságos helyre kerülnek a bútorok, miközben a munkások zavartalanul dolgozhatnak.' },
      { title: 'Költözés', desc: 'Ha az új lakás még nem áll készen, vagy az átmeneti időszakban nincs hova vinni a bútorait.' },
      { title: 'Külföldi munkavállalás', desc: 'Hosszabb távollét esetén nem kell albérleti szerződést kötni csupán a bútorokért.' },
      { title: 'Ingatlan eladás előtt', desc: 'Egy letisztult, bútormentes lakás sokkal jobban mutat a vevőknek.' },
      { title: 'Örökölt bútorok', desc: 'Örökség esetén nincs azonnali döntési kényszer – idő kell mérlegelni, mi maradjon.' },
    ],
    benefits: [
      { icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', title: 'Gondos becsomagolás', desc: 'Minden bútordarabot védőfóliával és takaróval csomagolunk be, a sarkoktól a kárpitokig.' },
      { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>', title: 'Földszinti raktár', desc: 'Tehergépjárművel közvetlenül megközelíthető, emelet nélküli be- és kiszállítás.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: 'Folyamatos biztonság', desc: 'Éjjel-nappal üzemelő kamerarendszer, riasztó és személyes őrszolgálat.' },
      { icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>', title: 'Rugalmas időtartam', desc: 'Napra lebontott elszámolás – fizess csak annyit, amennyit valóban igénybe veszel.' },
    ],
    whyUs: [
      { title: '16 év szakmai tapasztalat', desc: 'Több ezer bútor átment már a kezünkön – tudjuk, hogyan kell csinálni.' },
      { title: 'Teljeskörű felelősségvállalás', desc: 'Vagyonbiztosítással fedett tárolás – értékeid jogi védelemmel is rendelkeznek.' },
      { title: 'Személyre szabott megoldás', desc: 'Nem dobozolunk be mindent egységesen – minden ügyfél igénye egyedi figyelmet kap.' },
      { title: 'Átlátható árazás', desc: 'A ténylegesen elfoglalt hely alapján számolunk, nem szobánként vagy darabonként.' },
    ],
  },
  {
    slug: 'irat-raktarozas',
    shortTitle: 'Irat raktározás',
    title: 'Irat raktározás és dokumentumtárolás',
    tagline: 'Rendezett irattár, könnyen megtalálható dokumentumok – biztonságban',
    image: '/images/services/irat-raktarozas.jpg',
    heroImage: '/images/services/hero-irat-raktarozas.jpg',
    useCasesImage: '/images/services/usecases-irat-raktarozas.jpg',
    icon: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    seo: {
      title: 'Irat raktározás Budapest | Biztonságos dokumentumtárolás – ZEDStore',
      description: 'Professzionális irat raktározás Budapesten. Páramentes, tűzvédelemmel ellátott, könnyen hozzáférhető irattár vállalkozásoknak. ZEDStore Kft.',
      keywords: 'irat raktározás Budapest, dokumentumtárolás, irattár bérbeadás, archív iratok tárolása, ZEDStore irat',
    },
    heroSubtitle: 'A jogszabályok évekig kötelező megőrzést írnak elő – mi gondoskodunk arról, hogy az iratok biztonságban, rendezetten és bármikor hozzáférhetően legyenek.',
    intro: [
      'A vállalkozások törvényi kötelezettsége, hogy bizonyos dokumentumokat meghatározott ideig megőrizzék. Ez az iratterhelés hamar hatalmas helyet emészthet fel az irodában – feleslegesen zavarva a mindennapi munkát. A ZEDStore irat raktározási szolgáltatása erre nyújt kényelmes, biztonságos megoldást.',
      'Páramentes, tűzvédelmi rendszerrel ellátott raktárhelyiségeinkben az iratok érintetlenül megőrződnek. Rendszeres hozzáférési lehetőséggel, szükség esetén akár egyes dokumentumok visszakeresésével.',
    ],
    useCases: [
      { title: 'Kötelező megőrzési időszak', desc: 'Számviteli bizonylatok, szerződések és egyéb jogszabályban meghatározott dokumentumok biztonságos tárolása.' },
      { title: 'Irodai átszervezés', desc: 'Kisebb irodába költözés esetén az archív anyagok nem kell hogy elvegyék a helyet az aktív munkaterülettől.' },
      { title: 'Digitalizáció előtt', desc: 'Az iratok átmeneti raktározása a szkennelés és feldolgozás ideje alatt.' },
      { title: 'Lezárt projektek anyagai', desc: 'Befejezett projektek, megszűnt szerződések – még nem dobható ki, de nem is kell naponta kéznél lennie.' },
      { title: 'Ügyvédi és könyvelő irodák', desc: 'Ügyféldokumentumok szakszerű, jogszabálykövető őrzése a megőrzési idő lejártáig.' },
    ],
    benefits: [
      { icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', title: 'Páramentes környezet', desc: 'A nedvesség a papír legnagyobb ellensége – raktárunkban ez nem fenyeget.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: 'Tűzvédelmi rendszer', desc: 'Speciális tűzjelzők és oltórendszer védi a tárolt dokumentumokat.' },
      { icon: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>', title: 'Rendszerezett tárolás', desc: 'Dobozos elrendezés, feliratozott tételek – bármikor azonnal megtalálható.' },
      { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>', title: 'Könnyű hozzáférés', desc: 'Nyitvatartási időn belül bármikor hozzáférhetsz a tárolt anyagokhoz.' },
    ],
    whyUs: [
      { title: 'Jogszabálykövető tárolás', desc: 'Megőrzési körülményeink megfelelnek az archív dokumentumokra vonatkozó előírásoknak.' },
      { title: 'Diszkréció és biztonság', desc: 'Üzleti és ügyfél-adatokat tartalmazó iratok kezelése teljes körű titoktartással.' },
      { title: 'Rugalmas mennyiség', desc: 'Egy doboznyitól több polcsornyiig – bármilyen mennyiséget kezelünk.' },
      { title: 'Hosszú távú partner', desc: '16 éves tapasztalatunkkal megbízható, stabil partnert kapsz – nem csupán egy raktárhelyet.' },
    ],
  },
  {
    slug: 'gumi-tarolas',
    shortTitle: 'Gumi és kerék tárolás',
    title: 'Gumi és kerék tárolás Budapesten',
    tagline: 'A szezonváltás gondjai – a mi raktárunkban maradnak',
    image: '/images/services/gumi-tarolas.jpg',
    heroImage: '/images/services/hero-gumi-tarolas.jpg',
    useCasesImage: '/images/services/usecases-gumi-tarolas.jpg',
    icon: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/>',
    seo: {
      title: 'Gumi tárolás Budapest | Szezonális abroncs tárolás – ZEDStore',
      description: 'Szakszerű gumi és kerék tárolás Budapesten. UV és ózon elleni védelem, megfelelő hőmérséklet, biztonságos tárolás. ZEDStore Kft.',
      keywords: 'gumi tárolás Budapest, abroncs tárolás, kerék tárolás Budapest, szezonális gumi, ZEDStore gumi',
    },
    heroSubtitle: 'Szezoncsere után ne foglaljon helyet a garázsban vagy az erkélyen – gondoskodunk a szakszerű, állagmegőrző tárolásról.',
    intro: [
      'A gumikat nem elég csak levenni és berakni valahova. A nem megfelelő tárolás ozonkárosodáshoz, deformációhoz, repedéshez vezet – ami komoly biztonsági kockázatot jelent a következő szezonban. A ZEDStore szakszerű gumitároló megoldása védi az abroncsok integritását és hosszabbítja azok élettartamát.',
      'Különösen az egyenként 80-150 ezer forintba kerülő prémium gumiknál érdemes befektetni a megfelelő tárolásba. Nálunk az abroncsok az optimális körülmények között – UV-mentes, száraz, hűvös környezetben – várják a következő szezont.',
    ],
    useCases: [
      { title: 'Nyári/téli szezoncsere', desc: 'A nem használt szett nálunk pihen – tavasszal/ősszel egyszerűen bejössz és visszaviszed.' },
      { title: 'Garázs nélküli lakók', desc: 'Panelban, bérletben lakók számára az erkélyen tárolás nem megoldás.' },
      { title: 'Prémium gumiállomány védelme', desc: 'Az értékes gumikat a fénytől, hőségtől és ózontól is meg kell óvni.' },
      { title: 'Komplett kerékkészletek', desc: 'Felnissel együtt tárolt készletek – nem kell szétszedni, nem kell semmit bütykölni.' },
    ],
    benefits: [
      { icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', title: 'UV és ózon elleni védelem', desc: 'Sötét, száraz raktárhelyiség – nem éri napsugárzás, nem éri ózon a gumikat.' },
      { icon: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/>', title: 'Megfelelő hőmérséklet', desc: 'Kiegyensúlyozott hőmérsékleti viszonyok – sem fagy, sem hőség.' },
      { icon: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>', title: 'Egyértelmű azonosítás', desc: 'Minden kerék jelölve, a te neveddel és az autó adataival – soha nem keverjük össze.' },
      { icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>', title: 'Helytakarékos elrendezés', desc: 'Fekvőre vagy állóra rakott tárolás a keréktípusnak megfelelően.' },
    ],
    whyUs: [
      { title: 'Szakszerű kezelés', desc: 'Nem csupán berakjuk – a helyes tárolási módot a gumi típusától függően választjuk meg.' },
      { title: 'Egyszerű visszavétel', desc: 'Telefonos előzetes értesítés után a kerékszett készen vár – nincs keresés, nincs fejtörés.' },
      { title: 'Versenyképes ár', desc: 'Háznál tárolt gumihoz képest biztonságosabb, és a rongálódás elmaradásával hosszú távon olcsóbb.' },
      { title: 'Budapest szívében', desc: 'Kőbányai raktárunk könnyen megközelíthető – szezoncsere előtt útba esik.' },
    ],
  },
  {
    slug: 'irodai-eszkozok',
    shortTitle: 'Irodai, háztartási eszközök',
    title: 'Irodai és háztartási eszközök raktározása',
    tagline: 'Rendrakás a munkahelyen és otthon – raktárunk a megoldás',
    image: '/images/services/irodai-eszkozok.jpg',
    heroImage: '/images/services/hero-irodai-eszkozok.jpg',
    useCasesImage: '/images/services/usecases-irodai-eszkozok.jpg',
    icon: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    seo: {
      title: 'Irodai eszközök raktározása Budapest | ZEDStore',
      description: 'Irodai és háztartási eszközök biztonságos raktározása Budapesten. Rugalmas időtartam, könnyű hozzáférés. ZEDStore Kft.',
      keywords: 'irodai eszközök raktározása, háztartási tárgyak tárolása, irodai bútorok raktározás Budapest, ZEDStore',
    },
    heroSubtitle: 'Az irodai átszervezéstől a háztartási szezonális tárgyakig – minden, ami most nem fér el, nálunk biztonságban van.',
    intro: [
      'Az irodák növekedésével, átszervezésével, de akár zsugorodásával is felmerül a fölösleges eszközök, bútorok, gépek tárolásának igénye. Ugyanígy otthon is – szezonális dekorációk, konyhai gépek, gyereknevelés után felszabaduló tárgyak – mindez hamar helyhiányt okoz.',
      'A ZEDStore raktározási megoldása rugalmas és kényelmes: bármilyen mennyiségű irodai vagy háztartási eszközt befogad, és bármikor visszaveheted, amit szükségesnek tartasz.',
    ],
    useCases: [
      { title: 'Irodaköltözés, átszervezés', desc: 'Míg az új iroda felszerelésre vár, az eszközök nálunk pihennek.' },
      { title: 'Home office berendezés', desc: 'A régi irodai berendezés elhelyezése, amíg szükség lehet rá.' },
      { title: 'Szezonális háztartási tárgyak', desc: 'Kerti bútorok, karácsonyi dekorációk, téli felszerelések – csak akkor vedd elő, amikor kell.' },
      { title: 'Felszámolás, vállalkozás-átalakítás', desc: 'Ha az irodai leltár csökkentésre kerül, de nem minden tárgy kerül azonnal értékesítésre.' },
    ],
    benefits: [
      { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>', title: 'Bármilyen méret befér', desc: 'Egy monitortól egy teljes irodaberendezésig – mérettől függetlenül kezelünk mindent.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: 'Éjjel-nappal biztonságos', desc: 'Kamerarendszer, riasztó és személyes őrzés gondoskodik az eszközök biztonságáról.' },
      { icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>', title: 'Könnyű ki-be hozzáférés', desc: 'Bármikor behozhatsz vagy elvihetsz – nincs bonyolult előzetes egyeztetés.' },
      { icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', title: 'Tiszta, száraz tárolás', desc: 'Az elektronikai eszközök és bútorok a lehető legjobb körülmények között maradnak.' },
    ],
    whyUs: [
      { title: 'Nincs minimum bérleti idő', desc: 'Egy napra vagy egy évre is bérelj – csak annyit fizetsz, amennyit valóban használsz.' },
      { title: 'Vagyonbiztosítással fedett', desc: 'A tárolt eszközök értékük erejéig biztosított környezetben pihennek.' },
      { title: 'Cégeknek és magánszemélyeknek', desc: 'Számlát állítunk ki, ÁFA-s együttműködéssel – vállalkozásoknak is tökéletes.' },
      { title: 'Transzparens elszámolás', desc: 'Pontosan az elfoglalt terület alapján fizetsz – nincsenek rejtett tételek.' },
    ],
  },
  {
    slug: 'specialis-raktarozas',
    shortTitle: 'Speciális raktározás',
    title: 'Speciális raktározási igények megoldása',
    tagline: 'Értékes, egyedi tárgyak – kivételes gondossággal tárolva',
    image: '/images/services/specialis-raktarozas.jpg',
    heroImage: '/images/services/hero-specialis-raktarozas.jpg',
    useCasesImage: '/images/services/usecases-specialis-raktarozas.jpg',
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>',
    seo: {
      title: 'Speciális raktározás Budapest | Értékes tárgyak tárolása – ZEDStore',
      description: 'Speciális raktározási megoldások Budapesten – műtárgyak, antik bútorok, egyedi értékek szakszerű tárolása. ZEDStore Kft.',
      keywords: 'speciális raktározás Budapest, műtárgy tárolás, antik bútor raktározás, egyedi raktározás Budapest, ZEDStore',
    },
    heroSubtitle: 'Vannak tárgyak, amelyekre nem elég a szokásos megoldás. Műtárgyak, antik bútorok, gyűjtemények – nálunk extra gondossággal, biztosítással kezelve.',
    intro: [
      'Az átlagos raktározási igényeken túl vannak esetek, amikor a tárolás különleges figyelmet, felkészültséget és körültekintést igényel. Műtárgyak, antik bútorok, hangszerek, gyűjteményes tárgyak vagy egyéb értékek tárolása más megközelítést követel.',
      'A ZEDStore speciális raktározási szolgáltatása egyéni konzultációval kezdődik, ahol felmérjük a tárolt értékek sajátosságait, és a legoptimálisabb tárolási megoldást alakítjuk ki – mind az állagmegőrzés, mind a biztonság szempontjából.',
    ],
    useCases: [
      { title: 'Műtárgyak és festmények', desc: 'Klimatizált, UV-mentes körülmények – az alkotások értéküket és állapotukat megőrzik.' },
      { title: 'Antik bútorok', desc: 'A régi, értékes darabok különleges gondossággal, megfelelő csomagolással kerülnek tárolásra.' },
      { title: 'Hangszerek', desc: 'Zongorák, vonós hangszerek – érzékeny eszközök stabilitást igényelnek.' },
      { title: 'Gyűjtemények', desc: 'Bélyeg, éremgyűjtemény, porcelán – értékes gyűjtemények optimális körülmények közt pihennek.' },
      { title: 'Örökségi tárgyak', desc: 'Az örökölt értékek nem igényelnek azonnal döntést – van idő mérlegelni.' },
    ],
    benefits: [
      { icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', title: 'Vagyonbiztosítás', desc: 'A tárolt értékek biztosítással fedetten pihennek – baj esetén a pénzügyi következmény nem téged érint.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: 'Maximális fizikai biztonság', desc: 'Kamerarendszer, riasztó, személyes őrzés – négyszeresen biztosított környezet.' },
      { icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>', title: 'Szakszerű becsomagolás', desc: 'Az értékes darabok speciális csomagolóanyaggal, gondosan készülnek az elhelyezésre.' },
      { icon: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>', title: 'Leltár és dokumentáció', desc: 'Minden tárolt darab tételes leltárban szerepel – átvételkor és visszaadáskor egyaránt.' },
    ],
    whyUs: [
      { title: 'Egyéni konzultáció', desc: 'Nem sablon megoldásokkal dolgozunk – minden speciális igényt személyesen mérünk fel.' },
      { title: 'Téglaépületi raktár', desc: 'Nem konténer, nem szuterén – stabil, megszilárdult falú épületi tárolás.' },
      { title: '16 éves megbízhatóság', desc: 'Ennyi idő alatt sok ezer tárgy ment át a kezünkön – mindegyik sértetlenül.' },
      { title: 'Átlátható folyamat', desc: 'Betároláskor leltár, ki-be tároláskor dokumentáció – semmi nem marad kérdéses.' },
    ],
  },
  {
    slug: 'kerekpar-sportszer',
    shortTitle: 'Kerékpár és sportszer tárolás',
    title: 'Kerékpár és sportszer tárolás',
    tagline: 'Sporteszközeid biztonságban – mindig készen a következő szezonra',
    image: '/images/services/kerekpar-sportszer.jpg',
    heroImage: '/images/services/hero-kerekpar-sportszer.jpg',
    useCasesImage: '/images/services/usecases-kerekpar-sportszer.jpg',
    icon: '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
    seo: {
      title: 'Kerékpár tárolás Budapest | Sportszer raktározás – ZEDStore',
      description: 'Szakszerű kerékpár és sportszer tárolás Budapesten. Biztonságos, por- és nedvességmentes tároló. ZEDStore Kft.',
      keywords: 'kerékpár tárolás Budapest, sportszer raktározás, bicikli tároló Budapest, sífelszerelés tárolás, ZEDStore sport',
    },
    heroSubtitle: 'Értékes bringád, sportos felszerelésed nem fér el? Nálunk biztonságban pihen, és pontosan akkor van kéznél, amikor szükséged van rá.',
    intro: [
      'Egy minőségi MTB kerékpár, sí- vagy szörffelszerelés értéke elérheti a több százezer forintot. Ezeket az eszközöket nem lehet csak úgy a pince sarkába dobni. Pornak, nedvességnek kitéve hamar tönkremennek – karbantartásuk és tárolásuk befektetés.',
      'A ZEDStore szakszerű sportszer-tároló szolgáltatása évszaktól függetlenül biztonságos helyet biztosít a nagy méretű, értékes sport- és szabadidős eszközök számára.',
    ],
    useCases: [
      { title: 'Szezon végi tárolás', desc: 'Tél végén a bicikli, nyár végén a síléc – szezon után raktárba, szezon előtt visszaveszi.' },
      { title: 'Kis lakás, sok felszerelés', desc: 'A sportolói életmód sok eszközzel jár – ezek nem férnek el egy átlagos budapesti lakásban.' },
      { title: 'Több sportág', desc: 'Kerékpár, kajak, szörf, sífelszerelés – mind egyszerre nem tárolható otthon.' },
      { title: 'Prémium eszközök védelme', desc: 'Drága felszereléseket érdemes védeni a lopástól, nedvességtől, portól.' },
    ],
    benefits: [
      { icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', title: 'Lopásbiztos tárolás', desc: 'Éjjel-nappali kamera és őrszolgálat – a kerékpártolvajok nem tudnak mit kezdeni.' },
      { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>', title: 'Por- és nedvességmentes', desc: 'Száraz, tiszta, zárt raktárhelyiség – az eszközök nem rozsdásodnak, nem piszkolódnak.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: 'Gondos kezelés', desc: 'A sportszereket nem dobáljuk – megbecsüljük, amit ránk bíztok.' },
      { icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>', title: 'Rugalmas méret', desc: 'Egyedi kerékpártól egy teljes sí-garnitúráig bármilyen méretet kezelünk.' },
    ],
    whyUs: [
      { title: 'Nincsen minimális bérlési idő', desc: 'Egy hét vagy egy év – bármilyen időtartamra befogadjuk az eszközöket.' },
      { title: 'Azonnali visszavétel', desc: 'Ha indul a szezon, nem kell napokat várni – a felszerelés hamar kézbe kerül.' },
      { title: 'Versenyképes árak', desc: 'Az otthoni tárolás (tönkrement eszközök) drágább – mi a biztonságos alternatívát nyújtjuk.' },
      { title: 'Biztonságos elhelyezés', desc: 'Nem kerülnek egymásra a tárgyak – ügyelünk a deformáció és karcolás elkerülésére.' },
    ],
  },
  {
    slug: 'atmeneti-keszlet',
    shortTitle: 'Átmeneti készlet raktározás',
    title: 'Átmeneti készlet raktározás vállalkozásoknak',
    tagline: 'Ha a raktárad megtelik – nálunk van a folytatás',
    image: '/images/services/atmeneti-keszlet.jpg',
    heroImage: '/images/services/hero-atmeneti-keszlet.jpg',
    useCasesImage: '/images/services/usecases-atmeneti-keszlet.jpg',
    icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    seo: {
      title: 'Átmeneti készletraktározás Budapest | Vállalkozói raktár – ZEDStore',
      description: 'Átmeneti készlet raktározás vállalkozásoknak Budapesten. Rugalmas bérlés, rakodógép, könnyű hozzáférés. ZEDStore Kft.',
      keywords: 'átmeneti készlet raktározás Budapest, vállalkozói raktár, e-kereskedelem raktározás, készlet tárolás Budapest, ZEDStore',
    },
    heroSubtitle: 'E-kereskedelem, szezonális áruforgalom, csúcsszezon előtti feltöltés – bármilyen okból megnő a készlet, a ZEDStore van a háttérben.',
    intro: [
      'A vállalkozások raktárterülete nem mindig skálázódik az üzleti dinamikával. Kampányidőszak előtt, szezonális megnövekedett forgalom esetén, vagy éppen egy nagy rendelés beérkezésekor a raktár hamar betelik – ilyenkor jön a ZEDStore.',
      'Rugalmas bérleti feltételeinkkel pontosan akkora és annyi ideig tartó raktárterületet biztosítunk, amennyire szükség van. Nincs hosszú távra szóló kötelezettség, nincs felesleges kiadás.',
    ],
    useCases: [
      { title: 'Szezonális csúcsforgalom', desc: 'Karácsony, tavasz, nyár – a megnövekedett kereslethez megnövelt raktárkapacitás szükséges.' },
      { title: 'Nagy rendelés beérkezése', desc: 'Egy váratlanul nagy import- vagy belföldi rendelés a meglévő raktárat meghaladja.' },
      { title: 'E-kereskedelem növekedés', desc: 'Az online bolt gyorsan nő, de az állandó raktár kiépítése még nem aktuális.' },
      { title: 'Raktárfelújítás ideje alatt', desc: 'Az alap raktárhelyiség renoválása alatt a készlet valahol van – nálunk.' },
    ],
    benefits: [
      { icon: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>', title: 'Raklapos befogadás', desc: 'Rakodógéppel, szinten megközelíthető – a palettás áruk gyorsan be- és kiszállíthatók.' },
      { icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>', title: 'Rugalmas kapacitás', desc: 'Növeld vagy csökkentsd a bérelt területet igény szerint – akár havonta.' },
      { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>', title: 'Közvetlen teherautó-hozzáférés', desc: 'Nincs lépcsőfeljáró, nincs lift – teher-járművel közvetlenül a raktárterületre lehet menni.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: '0-24 biztonság', desc: 'Az árukészlet folyton védett – éjjel-nappal kamera és riasztó figyel.' },
    ],
    whyUs: [
      { title: 'Azonnal bevezethető', desc: 'Nincs hosszadalmas átadás-átvételi procedúra – gyorsan megkezdődhet a tárolás.' },
      { title: 'Cégszerű számlázás', desc: 'ÁFA-s számla, szerződéses együttműködés – könyvelési szempontból tiszta ügy.' },
      { title: 'Kiszámítható költség', desc: 'A ténylegesen elfoglalt hely alapján fizetsz – nincs feleslegesen kifizetett négyzetméter.' },
      { title: 'Budapest szívében', desc: 'Kőbányai lokációnk ideális kiszállítási pont a fővároson belüli és agglomerációs logisztikához.' },
    ],
  },
  {
    slug: 'raklapos-tarolas',
    shortTitle: 'Raklapos tárolás',
    title: 'Raklapos tárolás vállalkozásoknak',
    tagline: 'Hatékony raklapos logisztika – stabil, megbízható háttérrel',
    image: '/images/services/raklapos-tarolas.jpg',
    heroImage: '/images/services/hero-raklapos-tarolas.jpg',
    useCasesImage: '/images/services/usecases-raklapos-tarolas.jpg',
    icon: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    seo: {
      title: 'Raklapos tárolás Budapest | Vállalkozói logisztika – ZEDStore',
      description: 'Raklapos tárolás és raktározás Budapesten. Targoncás kezelés, rugalmas bérlés, 0-24 órás biztonság. ZEDStore Kft.',
      keywords: 'raklapos tárolás Budapest, raklap raktározás, vállalkozói logisztika Budapest, raklap bérlés, ZEDStore raklap',
    },
    heroSubtitle: 'Palettás áru egyszerű, hatékony és biztonságos raktározása – targoncás kezeléssel, közvetlen tehergépjármű-hozzáféréssel.',
    intro: [
      'A raklapos logisztika hatékony raktárterületet és megfelelő eszközparkot igényel. A ZEDStore raktára teljes mértékben felszerelt a palettás áru fogadására, kezelésére és tárolására – szintben megközelíthető, targoncával kezelhető tároló.',
      'Vállalkozásoknak, importőröknek, disztribútoroknak és kiskereskedelmi szereplőknek egyaránt ideális megoldás, ha a meglévő kapacitás nem elegendő, vagy ha állandó raktárterületet keresnek.',
    ],
    useCases: [
      { title: 'Import áru fogadása', desc: 'Konténerből érkező palettás áru közvetlen átvétele és biztonságos elhelyezése.' },
      { title: 'Disztribúciós puffer', desc: 'A nagy elosztandó tételek tárolása a kiszállítás megkezdéséig.' },
      { title: 'Szezonális előkészítés', desc: 'Kampányidőszak előtt a teljes készlet palettán áll készen – csak a pick és a pack hiányzik.' },
      { title: 'Raktárváltás átmenete', desc: 'Új raktár megnyitásáig a készlet biztonságban van nálunk.' },
    ],
    benefits: [
      { icon: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>', title: 'Targoncás kezelés', desc: 'Targoncával kezelhető, szinten megközelíthető raktárterület – hatékony be- és kiszállítás.' },
      { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>', title: 'Közvetlen teherautó-hozzáférés', desc: 'Tehergépjárművel közvetlenül a raktárterületre be lehet hajtani – nincs felesleges átrakodás.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: 'Folyamatos biztonság', desc: '0-24 órás kamerarendszer és riasztó – az árukészlet éjjel-nappal védett.' },
      { icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>', title: 'Rugalmas tér', desc: 'Növeld vagy csökkentsd a bérelt terület nagyságát az aktuális készletszintnek megfelelően.' },
    ],
    whyUs: [
      { title: 'Tapasztalt raktárcsapat', desc: '16 éve kezelünk vállalkozói és kereskedelmi logisztikát – tudjuk, hogy mire van szükség.' },
      { title: 'Ügyvédileg tiszta szerződés', desc: 'Minden együttműködés írásos szerződéssel, ÁFA-s számlával zajlik.' },
      { title: 'Gyors be- és kiszállítás', desc: 'Nincs hosszú előzetes egyeztetés – az árut befogadjuk, amikor megérkezik.' },
      { title: 'Versenyképes ár', desc: 'Saját raktár építéséhez képest töredékáron juthatsz megbízható raktárkapacitáshoz.' },
    ],
  },
  {
    slug: 'vegrehajtoi-vagyon',
    shortTitle: 'Végrehajtói vagyonmegőrzés',
    title: 'Végrehajtói és felszámolói vagyonmegőrzés',
    tagline: 'Jogilag rendezett, dokumentált vagyonmegőrzés – teljes körű felelősséggel',
    image: '/images/services/vegrehajtoi-vagyon.jpg',
    heroImage: '/images/services/hero-vegrehajtoi-vagyon.jpg',
    useCasesImage: '/images/services/usecases-vegrehajtoi-vagyon.jpg',
    icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    seo: {
      title: 'Végrehajtói vagyonmegőrzés Budapest | Jogi raktározás – ZEDStore',
      description: 'Végrehajtói és felszámolói vagyonmegőrzés Budapesten. Dokumentált, jogilag rendezett, biztonságos tárolás. ZEDStore Kft.',
      keywords: 'végrehajtói vagyonmegőrzés, felszámolói raktározás Budapest, jogi raktározás, vagyonőrzés Budapest, ZEDStore',
    },
    heroSubtitle: 'Végrehajtási, felszámolási és hagyatéki eljárásokhoz jogszabályszerű, dokumentált és biztonságos vagyonmegőrzési szolgáltatás.',
    intro: [
      'A végrehajtási és felszámolási eljárások során keletkező vagyontárgyak megőrzése jogszabályhoz kötött, dokumentált és felelősségteljes folyamat. A ZEDStore erre a célra is alkalmas raktárt és szakmai hátteret biztosít – pontosan úgy, ahogy a jogi eljárásrend megköveteli.',
      'Minden átvett tárgyról részletes leltár készül, az elhelyezés dokumentált, és a hozzáférés szabályozottan történik. Ügyvédeknek, bírósági végrehajtóknak és felszámolóknak egyaránt megbízható partnere vagyunk.',
    ],
    useCases: [
      { title: 'Bírósági végrehajtási eljárás', desc: 'A végrehajtó által lefoglalt tárgyak jogszerű megőrzése az eljárás lezárásáig.' },
      { title: 'Felszámolói vagyonkezelés', desc: 'Felszámolásra kerülő vállalkozás tárgyi eszközeinek dokumentált őrzése.' },
      { title: 'Hagyatéki eljárás', desc: 'Vitás hagyatéki ügyek esetén semleges helyen, dokumentáltan megőrzött vagyontárgyak.' },
      { title: 'Biztosítéki őrzés', desc: 'Polgári peres eljárásokban biztosítékként elhelyezett tárgyak jogilag rendezett tárolása.' },
    ],
    benefits: [
      { icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', title: 'Teljes körű dokumentáció', desc: 'Átvételkor és visszaadáskor részletes, aláírt leltár – minden tárgy nyomon követhető.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: 'Szabályozott hozzáférés', desc: 'Csak az arra jogosultak férhetnek hozzá – minden belépés rögzített és dokumentált.' },
      { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>', title: 'Fizikailag biztonságos tároló', desc: 'Téglaépületi, éjjel-nappal őrzött, kamerás raktár – jogszabályi feltételeknek megfelelő.' },
      { icon: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>', title: 'Jogszabályi megfelelőség', desc: 'Működésünk megfelel a vonatkozó megőrzési és vagyonkezelési előírásoknak.' },
    ],
    whyUs: [
      { title: 'Tapasztalt jogi raktározásban', desc: 'Évek óta dolgozunk együtt ügyvédekkel, végrehajtókkal és felszámolókkal.' },
      { title: 'Diszkrét kezelés', desc: 'Az eljárások bizalmas természetét teljes mértékben tiszteletben tartjuk.' },
      { title: 'Gyors, rugalmas befogadás', desc: 'Jogi eljárások menetrendje nem mindig előre tervezhető – mi azonnal reagálunk.' },
      { title: 'Teljes felelősségvállalás', desc: 'Vagyonbiztosítással fedett, szerződéses felelősségvállalással – jogi szempontból tiszta ügy.' },
    ],
  },
  {
    slug: 'felelos-orzes',
    shortTitle: 'Felelős őrzői tárolás',
    title: 'Felelős őrzői tárolás',
    tagline: 'Jogilag szabályozott, dokumentált felelős őrzés – profi kézben',
    image: '/images/services/felelos-orzes.jpg',
    heroImage: '/images/services/hero-felelos-orzes.jpg',
    useCasesImage: '/images/services/usecases-felelos-orzes.jpg',
    icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    seo: {
      title: 'Felelős őrzői tárolás Budapest | Jogi tárolás – ZEDStore',
      description: 'Felelős őrzői tárolás Budapesten jogszabályi előírásoknak megfelelően. Dokumentált, biztonságos, transzparens. ZEDStore Kft.',
      keywords: 'felelős őrzői tárolás Budapest, felelős őrzés, jogilag szabályozott tárolás, vagyonőrzés Budapest, ZEDStore',
    },
    heroSubtitle: 'A felelős őrzés jogi intézmény – mi pedig a legjobb helyet és körülményeket biztosítjuk a jogilag megbízott tárgyak szakszerű megőrzéséhez.',
    intro: [
      'A felelős őrzés jogi értelemben azt jelenti, hogy valaki – jogi előírás alapján – köteles megőrizni egy tárgyat vagy vagyontömeget, és azért teljes körű felelősséggel tartozik. Ehhez fizikailag biztonságos, dokumentált és ellenőrzött raktárra van szükség.',
      'A ZEDStore raktára megfelel a felelős őrzés jogi követelményeinek: dokumentált átvétel, szabályozott hozzáférés, teljes körű biztonsági rendszer és vagyonbiztosítás.',
    ],
    useCases: [
      { title: 'Bírósági megbízás alapján', desc: 'Bíróság által elrendelt felelős őrzési kötelezettség teljesítése.' },
      { title: 'Zálog- és biztosítéki ügyletek', desc: 'Zálogba adott vagy biztosítékként elhelyezett tárgyak jogilag rendezett tárolása.' },
      { title: 'Hatósági megőrzés', desc: 'Hatóság által lefoglalt, megőrzésre kötelező tárgyak elhelyezése.' },
      { title: 'Szerződéses biztosíték', desc: 'Magánjogi szerződésekben biztosítékként elhelyezett értékek őrzése.' },
    ],
    benefits: [
      { icon: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>', title: 'Tételes átvételi leltár', desc: 'Minden tárgy számba véve, leírva, fényképpel dokumentálva – jogilag bizonyítható.' },
      { icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', title: 'Vagyonbiztosítás', desc: 'A ránk bízott tárgyak biztosítással fedetten pihennek – anyagi kockázat nélkül.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: 'Szigorú hozzáférés-kontroll', desc: 'Csak az arra jogosult személy és az ő jelenlétében lehet hozzáférni a tárgyakhoz.' },
      { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>', title: 'Téglaépületi biztonság', desc: 'Nem konténer, nem ideiglenes – stabil, zárt, éjjel-nappal őrzött raktárhelyiség.' },
    ],
    whyUs: [
      { title: 'Jogi elvárásoknak megfelelő folyamat', desc: 'Átvételi-átadási procedúránk megfelel a felelős őrzés jogi követelményeinek.' },
      { title: 'Megbízható partner az igazságszolgáltatásnak', desc: 'Ügyvédek, bírósági végrehajtók és közjegyzők rendszeres partnereként dolgozunk.' },
      { title: 'Azonnali rendelkezésre állás', desc: 'A jogi eljárások ütemezéséhez alkalmazkodunk – gyors befogadás, rugalmas hozzáférés.' },
      { title: '16 év bizonyított megbízhatósággal', desc: 'Egyetlen ügyfél sem mondhatja, hogy becsaptuk – referenciáink az igazán számítanak.' },
    ],
  },
  {
    slug: 'raktar-berbeadas',
    shortTitle: 'Raktár bérbeadás',
    title: 'Raktár bérbeadás Budapesten',
    tagline: 'Saját raktárterület – saját kulcsoddal, a saját ütemezésed szerint',
    image: '/images/services/raktar-berbeadas.jpg',
    heroImage: '/images/services/hero-raktar-berbeadas.jpg',
    useCasesImage: '/images/services/usecases-raktar-berbeadas.jpg',
    icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>',
    seo: {
      title: 'Raktár bérbeadás Budapest | Raktárhelyiség bérlés – ZEDStore',
      description: 'Raktár bérbeadás Budapesten rugalmas feltételekkel. Kis és nagy alapterület, téglaépület, 0-24 biztonság. ZEDStore Kft.',
      keywords: 'raktár bérbeadás Budapest, raktárhelyiség bérlés, raktárbérlet Budapest, ipari raktár bérlés, ZEDStore raktár',
    },
    heroSubtitle: 'Önálló raktárhelyiség bérbeadás kis és nagy alapterületen – rugalmas feltételek, stabil épület, éjjel-nappali biztonság.',
    intro: [
      'A vállalkozások egy pontján szükségessé válik a saját, elkülönített raktárterület. Legyen szó növekvő készletről, fizikai termékkészletezésről vagy csak a tevékenység logisztikai hátteréről – a ZEDStore önálló raktárhelyiséget kínál rugalmas bérleti feltételekkel.',
      'Téglaépületi, földszinti, tehergépjárművel közvetlenül megközelíthető raktárhelyiségek – 0-24 órás biztonsági rendszerrel és az összes szükséges infrastruktúrával.',
    ],
    useCases: [
      { title: 'Kiskereskedők és e-commerce', desc: 'Növekvő termékkészlet – saját raktárterületre van szükség, de még nem érdemes építeni.' },
      { title: 'Szerelő, karbantartó cégek', desc: 'Szerszámok, alkatrészek, felszerelések biztonságos, saját tárolótérben.' },
      { title: 'Import- és disztribúciós cégek', desc: 'Saját raktárterület az áruforgalom hatékony lebonyolításához.' },
      { title: 'Vállalkozás indítása', desc: 'A startupok és kis cégek számára nem kell azonnal saját raktárat venni – bérlés a megoldás.' },
      { title: 'Raktárterület bővítés', desc: 'Meglévő raktár mellé extra terület – pontosan annyira, amennyire szükség van.' },
    ],
    benefits: [
      { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>', title: 'Önálló, elkülönített tér', desc: 'A te területed, a te kulcsoddal – nincs közös tér, nincs zavarás.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: '0-24 biztonság', desc: 'Az épület éjjel-nappal őrzött, kamerás és riasztós – a te raktárad is védett.' },
      { icon: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>', title: 'Közvetlen be-/kiszállítás', desc: 'Tehergépjárművel szinten megközelíthető – nincs átrakodás, nincs lépcsős cipelés.' },
      { icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>', title: 'Rugalmas méret és idő', desc: 'Havitól éves szerződésig, kis szobától nagy csarnoktérig – az igényedhez igazítjuk.' },
    ],
    whyUs: [
      { title: 'Minden benne van az árban', desc: 'Közös területek, biztonság, infrastruktúra – nem jönnek extra tételek.' },
      { title: 'Azonnal belakható', desc: 'Nincs hosszadalmas előkészítés – a kulcsot átadjuk, és már mehetsz is.' },
      { title: 'Cégeknek és magánszemélyeknek', desc: 'ÁFÁ-s számlát és írásos bérleti szerződést adunk – könyvelésileg tiszta.' },
      { title: '16 éve stabil raktáros múlt', desc: 'Nem ingatlanspeculáns – komoly, bevált raktározási vállalkozás áll mögöttünk.' },
    ],
  },
  {
    slug: 'iroda-berbeadas',
    shortTitle: 'Iroda bérbeadás',
    title: 'Iroda bérbeadás Budapesten',
    tagline: 'Professzionális irodaterület – a raktár közvetlen közelében',
    image: '/images/services/iroda-berbeadas.jpg',
    heroImage: '/images/services/hero-iroda-berbeadas.jpg',
    useCasesImage: '/images/services/usecases-iroda-berbeadas.jpg',
    icon: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/>',
    seo: {
      title: 'Iroda bérbeadás Budapest X. kerület | ZEDStore',
      description: 'Iroda bérbeadás Budapesten, X. kerület Kőbányán. Rugalmas feltételek, csendes légkör, raktárral kombinálható. ZEDStore Kft.',
      keywords: 'iroda bérbeadás Budapest, irodabérlés Kőbánya, kis iroda bérlés Budapest, irodahelyiség bérlés, ZEDStore iroda',
    },
    heroSubtitle: 'Elegendő irodaterület rugalmas feltételekkel – ideális vállalkozásoknak, akiknek raktár és iroda egyszerre szükséges.',
    intro: [
      'A raktározási szükségletek mellé sok esetben irodai bázisra is szükség van. A ZEDStore irodabérbeadási szolgáltatásával a raktár és az iroda ugyanazon a helyszínen érhető el – ez a logisztikát egyszerűbbé és költséghatékonyabbá teszi.',
      'Kőbányán, Budapest X. kerületében, megközelíthető tömegközlekedéssel és autóval egyaránt – irodahelyiség bérelhető rugalmas feltételekkel, saját bejárattal vagy megosztott üzlethelyiség formájában.',
    ],
    useCases: [
      { title: 'Raktár + iroda kombináció', desc: 'Aki raktárt bérel nálunk, számára az iroda a leglogikusabb lépés – minden egy helyen.' },
      { title: 'Kis cégek és startupok', desc: 'Nem kell drága belvárosi irodát bérelni – funkcionális iroda a logisztikai bázis mellett.' },
      { title: 'Kereskedelmi vállalkozások', desc: 'Adminisztráció és raktáros tevékenység egyazon helyszínen – hatékony napi üzemeltetés.' },
      { title: 'Ügyfélszolgálati iroda', desc: 'Ahol az ügyfelek is fogadhatók – nem zajos gyárban, hanem rendezett irodakörnyezetben.' },
    ],
    benefits: [
      { icon: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/>', title: 'Rendezett irodakörnyezet', desc: 'Tiszta, berendezett irodahelyiség – komoly benyomást tesz az ügyfelekre és partnerekre.' },
      { icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>', title: 'Raktárral kombinálható', desc: 'Az iroda és a raktár ugyanazon a területen – zökkenőmentes napi operáció.' },
      { icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', title: 'Biztonságos, zárt épület', desc: 'Az irodaterület is a 0-24 órás biztonsági rendszer védelme alatt áll.' },
      { icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>', title: 'Rugalmas bérlés', desc: 'Havitól éves szerződésig, az igény alakulásának megfelelően módosítható.' },
    ],
    whyUs: [
      { title: 'Mindkét igényt kielégítjük', desc: 'Raktár + iroda egyszerre egy helyen – ideális cégek számára.' },
      { title: 'Kőbányai lokáció', desc: 'Budapest X. kerület, könnyen megközelíthető – metróval, autóval, busszal egyaránt.' },
      { title: 'Rugalmas szerződés', desc: 'Nincs 3-5 éves kötelezettség – az üzleti helyzeted változásához igazodik a bérlés.' },
      { title: 'Megbízható bérbeadó', desc: '16 éves, stabil vállalkozás bérbeadóként – nem tűnünk el és nem változtatunk indokolatlanul.' },
    ],
  },
];

export function getAllServices(): Service[] {
  return services;
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(s => s.slug === slug);
}
