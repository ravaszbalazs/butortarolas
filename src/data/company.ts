export const company = {
  name: 'ZEDStore Kft.',
  shortName: 'ZEDStore',
  domain: 'butortarolas.hu',
  founded: 2009,
  address: {
    street: 'Porcelán utca 3-9.',
    city: 'Budapest',
    zip: '1106',
    full: '1106 Budapest, Porcelán utca 3-9.',
    district: 'Kőbánya',
  },
  taxNumber: '14535536-2-42',
  companyRegNumber: '01-09-194005',
  phone: '+36 70 944 3060',
  phonePrimary: '+36709443060',
  email: 'zed@zedstore.hu',
  emailFinance: 'penzugy@zedstore.hu',
  phoneFinance: '+36 70 944 0016',
};

export const team = [
  {
    name: 'Surman Edina',
    role: 'Tulajdonos, ügyvezető',
    phone: '+36 70 944 3060',
    email: 'zed@zedstore.hu',
    image: '/images/surman-edina.webp',
    bio: 'A Zed Store Kft. alapítójaként és ügyvezetőjeként célom mindig is az volt, hogy ügyfeleink valódi biztonságot, rugalmasságot és személyre szabott figyelmet kapjanak. A mindennapokban nemcsak a cég irányítását végzem, hanem személyesen foglalkozom az új ügyfelek igényeinek feltérképezésével és a legjobb raktározási megoldások kialakításával is. Kiemelt célom, hogy minden hozzánk érkező ügyfél — legyen szó vállalkozásról vagy magánszemélyről — olyan megoldást kapjon, amely számára hosszú távon is stabil, biztonságos és jól működő háttér. Hiszek abban, hogy a jó együttműködés a bizalommal kezdődik, és minden nap azért dolgozom, hogy ezt a bizalmat megteremtsük és megőrizzük.',
  },
  {
    name: 'Oláhné Szabó Éva',
    role: 'Pénzügyi, gazdasági ügyintéző',
    phone: '+36 70 944 0016',
    email: 'penzugy@zedstore.hu',
    image: '/images/olahne-szabo-eva.webp',
    bio: 'A Zed Store pénzügyi és gazdasági folyamataiban azon dolgozom, hogy ügyfeleink számára minden együttműködés átlátható, kiszámítható és megbízható legyen. Feladataim közé tartozik a pénzügyi adminisztráció, szerződéses és gazdasági ügyek kezelése, valamint az, hogy ügyfeleink minden elszámolással kapcsolatos kérdésükre gyors és pontos választ kapjanak. Fontos számomra, hogy a háttérfolyamatok ugyanazzal a biztonsággal és rendezettséggel működjenek, amelyet a Zed Store szolgáltatása is képvisel.',
  },
  {
    name: 'Baghy Andrea',
    role: 'Ügyfélszolgálat',
    phone: '+36 70 524 3766',
    email: 'info@zedstore.hu',
    image: '/images/baghy-andrea.webp',
    bio: 'Ügyfélszolgálati munkatársként a mindennapi munkám során a be- és kiköltöző ügyfelekkel való kapcsolattartás, a szerződéskötések, valamint az irodai adminisztráció gördülékeny lebonyolítása tartozik hozzám. Fontos számomra, hogy ügyfeleink minden kérdésére gyors és megbízható választ kapjanak. Aktívan tartom a kapcsolatot szállítóinkkal és partnereinkkel is, hogy minden folyamat zökkenőmentesen és magas színvonalon valósuljon meg. Számomra az ügyfelek elégedettsége a legnagyobb motiváció.',
  },
  {
    name: 'Hallai Krisztofer',
    role: 'Ügyfélkezelő raktáros',
    phone: '+36 20 558 5101',
    email: 'raktar@zedstore.hu',
    image: '/images/hallai-krisztofer.webp',
    bio: 'Készséggel állok a Zed Store meglévő és leendő ügyfelei rendelkezésére minden raktározással kapcsolatos kérdésben. Segítséget nyújtok: betárolt ingóságokkal kapcsolatos ügyekben, raktárlátogatás és be-/kitárolás egyeztetésében, targoncás segítség biztosításában, raktáron belüli információkban és időpont-egyeztetésben, valamint angol nyelvű ügyfelekkel való kapcsolattartásban is. Számomra fontos, hogy ügyfeleink biztonságban érezzék magukat és bármikor számíthatnak segítségre.',
  },
  {
    name: 'Bóczér Bálint',
    role: 'Ügyfélkezelő raktáros',
    phone: '+36 20 558 5101',
    email: 'raktar@zedstore.hu',
    image: '/images/boczer-balint.webp',
    bio: 'Munkám során arra törekszem, hogy ügyfeleink számára a raktározás ne csak egyszerűen működjön, hanem kiszámítható, rendezett és megbízható háttér legyen. Feladataim közé tartozik a napi raktári folyamatok támogatása, az ügyfelek fogadása, a ki- és betárolások gördülékeny lebonyolítása, valamint a raktáron belüli rend és hatékonyság fenntartása. Hiszem, hogy a jó raktározás alapja a rend, a figyelem és a megbízhatóság.',
  },
];

export const pricing = {
  monthly: [
    { range: '0–20 m²', price: '3.500 Ft/m²/hó' },
    { range: '21–50 m²', price: '3.400 Ft/m²/hó' },
    { range: '51 m² felett', price: '3.300 Ft/m²/hó' },
  ],
  weekly: '2.000 Ft/m²/hét',
  daily: '500 Ft/m²/nap',
  discounts: [
    { period: '3 hónap', discount: '3%' },
    { period: '6 hónap', discount: '5%' },
    { period: '12 hónap', discount: '10%' },
  ],
  vatNote: 'Az árak az ÁFA összegét nem tartalmazzák.',
};

export const services = [
  'Bútortárolás',
  'Irat raktározás',
  'Gumi és kerék tárolás',
  'Irodai, háztartási és egyéb eszközök raktározása',
  'Speciális raktározási igények megoldása',
  'Szakszerű kerékpár és sportszer tárolás',
  'Átmeneti készlet raktározás',
  'Raklapos tárolás',
  'Végrehajtói és felszámolói vagyonmegőrzés',
  'Felelős őrzői tárolás',
  'Raktár bérbeadás',
  'Iroda bérbeadás',
];

export const securityFeatures = [
  'Földszinten elhelyezkedő raktár',
  'Magas belvilágú tégla építésű épület',
  'Éjjel-nappal üzemelő 0-24 órás őrzés-védelem',
  'Infrasorompókkal ellátott raktárvédelem',
  'Külső és belső térfigyelő kamerarendszer',
  'GSM modullal kiegészített riasztórendszer',
  'Vállalkozói vagyon- és felelősségbiztosítás',
  'Rágcsálómentes raktárhelyiségek',
  'Tiszta, száraz, páramentes környezet',
  'Speciális tűzvédelemmel biztosított terület',
];

export const faq = [
  {
    question: 'A költözést hogyan kell lebonyolítani?',
    answer: 'Ügyfélszolgálatunkkal telefonon egyeztetsz a kiköltözés időpontjáról. A kért időben ott lesz a teherautó munkatársainkkal. A felpakolást követően visszük is az új helyre a bútoraidat. A fogadó címre érkezés után lerakodunk, minden bútordarabot a helyére teszünk, a szétszerelteket összeszereljük, a becsomagoltakat kicsomagoljuk. Végezetül végigjárjuk veled a lakást, hogy minden rendben legyen.',
  },
  {
    question: 'Mi történik a raktározás során?',
    answer: 'A bútoraidat és dobozaidat a lehető legkisebb helyen, egymásra halmozva, becsomagolva és letakarva tároljuk. A raktározás ideje alatt bármikor hozzáférhetsz a holmidhoz – munkatársaink segítenek a bútorhalmaz biztonságos megbontásában.',
  },
  {
    question: 'Hogyan zajlik az előkészítés?',
    answer: 'A költöztetés előkészülete során felmérjük, vagy bemondás alapján meghatározzuk a költöztetendő mennyiséget. Egyeztetjük a csomagolással és az egyéb extra kérésekkel kapcsolatos feladatokat, hogy a nap zökkenőmentesen teljen.',
  },
  {
    question: 'Mi lesz az elszállítás és költöztetés menete?',
    answer: 'A költözés napján elvégezzük a becsomagolást vagy felpakolást. Teljes becsomagolás esetén minden tárgyhoz megvan a megfelelő méretű dobozunk – feliratozzuk azokat. A bútorokat szükség szerint szétszereljük és gondoskodunk a védőcsomagolásukról. A felpakolás során csomaglistát készítünk az átvett ingóságokról.',
  },
  {
    question: 'Hogyan zajlik a rakodás a raktárba?',
    answer: 'A raktározás során a bútoraidat és dobozaidat a lehető legkisebb helyen, egymásra halmozva, becsomagolva, letakarva tároljuk. Kb. 2 méter magasságig pakoljuk az ingóságokat a borulásveszély figyelembevételével, így Te a lehető legkevesebbet fizeted. A raktározás ideje alatt bármikor hozzáférhetsz a holmidhoz.',
  },
  {
    question: 'Változtatható a bérelt terület nagysága?',
    answer: 'Igen, bármikor lehet csökkenteni és növelni az elfoglalt területet. A díjat mindig a ténylegesen elfoglalt hely nagysága alapján számítjuk ki.',
  },
];
