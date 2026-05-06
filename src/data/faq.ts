export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSection {
  slug: string;
  title: string;
  icon: string; // inline SVG path, hairline, 24×24 viewBox
  items: FaqItem[];
}

export const faqSections: FaqSection[] = [
  {
    slug: 'butortarolas',
    title: 'Bútortárolás',
    icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    items: [
      {
        question: 'Szét kell szerelnem a bútorokat tárolás előtt?',
        answer: 'Nem kötelező, de a szétszerelt bútorok kevesebb helyet foglalnak el, ami csökkenti a bérleti díjat. Ha kéred, munkatársaink segítenek a szétszerelésben és újbóli összeszerelésnél is – akár a kiszállításkor, akár a bevitelkor.',
      },
      {
        question: 'Hogyan csomagolják be a bútorokat?',
        answer: 'Minden bútordarabot védőfóliával és takarófóliával csomagolunk be – a kárpitoktól a sarokelemeig. A különösen érzékeny, törékeny részeket extra védőcsomagolással biztosítjuk.',
      },
      {
        question: 'Hogyan tárolják a bútorokat a raktárban?',
        answer: 'A bútorokat becsomagolva, egymásra halmozva, kb. 2 méter magasságig helyezzük el a borulásveszély figyelembevételével. Minden bútorcsomag felirattal van ellátva, hogy visszakeresésnél ne okozzon gondot.',
      },
      {
        question: 'Mi van, ha a felújítás tovább tart a tervezettnél?',
        answer: 'Semmi gond – a bérleti időszak rugalmasan hosszabbítható. Egyszerűen értesítsd munkatársainkat, és módosítjuk a szerződést az új igényednek megfelelően.',
      },
      {
        question: 'Hozhatom a saját csomagolóanyagaimat?',
        answer: 'Igen, természetesen. Ha már rendelkezel megfelelő fóliával, kartonokkal, nálunk is vásárolhatsz csomagolóanyagot, sőt bérelni is tudod a dobozokat – ezzel jelentős költséget takaríthatsz meg.',
      },
      {
        question: 'Mennyi ideig tárolható a bútor?',
        answer: 'Nincs maximális tárolási idő. Tárolhatsz napi, heti vagy havi elszámolással – akár évekig is. A szerződés időtartama rugalmasan alakítható az igényed szerint.',
      },
      {
        question: 'Hogyan jutok hozzá egy adott bútoromhoz tárolás közben?',
        answer: 'A nyitvatartási időn belül bármikor. Kérjük, értesíts előzetesen, hogy munkatársaink el tudják készíteni a szükséges darabot és biztonságosan meg tudják bontani a bútorhalmazt.',
      },
      {
        question: 'Van biztosítás a tárolt bútorokra?',
        answer: 'Igen. A ZEDStore vállalkozói vagyon- és felelősségbiztosítással rendelkezik, amely a tárolt bútorokat is lefedi. A biztosítás pontos feltételeiről a szerződéskötés előtt részletes tájékoztatást adunk.',
      },
      {
        question: 'Tárolhatok antik vagy különösen értékes bútordarabot?',
        answer: 'Igen. Értékes, antik bútordarabok esetén egyéni konzultációval indulunk: felmérjük az igényeket, különleges csomagolással és tételes leltárral biztosítjuk az optimális tárolást. Vagyonbiztosításunk ezekre is kiterjed.',
      },
      {
        question: 'Hogyan zajlik a bútor visszaszállítása?',
        answer: 'Miután jelzed az igényt, egyeztetünk az időpontról. Munkatársaink a raktárból kipakolják és tehergépjárművel elszállítják a megadott helyre, ahol összeszerelik és a kért helyre helyezik a bútordarabokat.',
      },
    ],
  },
  {
    slug: 'irat-raktarozas',
    title: 'Irat raktározás',
    icon: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    items: [
      {
        question: 'Hogyan szervezi meg az irattár a dokumentumok elhelyezését?',
        answer: 'Dobozos elrendezéssel dolgozunk – minden dobozt felirattal látunk el (tartalom, dátumtartomány, ügyfélnév szerint). Igény esetén segítünk az iratok rendszerezésében és dobozolásában is.',
      },
      {
        question: 'Ki férhet hozzá a tárolt irataimhoz?',
        answer: 'Kizárólag te, illetve az általad meghatalmazott személyek. Hozzáférési kérelmet előzetesen kell bejelenteni, és minden belépést dokumentálunk. Harmadik fél számára semmiféle hozzáférést nem biztosítunk.',
      },
      {
        question: 'Alkalmas-e a raktár az archív dokumentumok hosszú távú megőrzésére?',
        answer: 'Igen. A raktárhelyiségek páramentes, tiszta és száraz környezetet biztosítanak, ami megakadályozza a papír nedvességtől való romlását. Tűzjelző és oltórendszer védi a dokumentumokat a tűzkártól is.',
      },
      {
        question: 'Mennyibe kerül az irat raktározás?',
        answer: 'Az irat raktározás díjazása azonos a többi tárolási szolgáltatással: a ténylegesen elfoglalt terület (m²) alapján számítjuk. Kompakt, dobozos elrendezéssel kisebb területen is sok irat elfér, ami csökkenti a díjat.',
      },
      {
        question: 'Vissza tudok keresni egyes dokumentumokat?',
        answer: 'Igen. Ha egy adott iratot szükséged van, értesítsd munkatársainkat – segítünk megtalálni a megfelelő dobozt, és kérésedre hozzáférést biztosítunk az adott anyaghoz.',
      },
      {
        question: 'Milyen dokumentumok tárolhatók a raktárban?',
        answer: 'Számviteli bizonylatok, szerződések, munkajogi iratok, hatósági dokumentumok, üzleti levelezés, projekt-dokumentáció és bármely más, jogi megőrzési kötelezettség alá eső irat. Nem tárolunk veszélyes anyagokat tartalmazó dokumentumokat.',
      },
      {
        question: 'Kötelező-e dobozolva bevinni az iratokat?',
        answer: 'Nem kötelező, de erősen ajánlott. A dobozos elrendezés megkönnyíti a keresést, védi az iratokat, és jellemzően több fér el kisebb területen – ez csökkenti a bérleti díjat is. Dobozokat nálunk is vásárolhatsz vagy bérelhetsz.',
      },
      {
        question: 'Van-e titoktartási garancia?',
        answer: 'Igen. Munkatársaink titoktartási kötelezettség alatt dolgoznak. Az iratokhoz kizárólag a megbízó által meghatalmazott személyek férhetnek hozzá. Az üzleti és ügyfél-adatokat tartalmazó dokumentumok kezelése teljes diszkrécióval történik.',
      },
      {
        question: 'Mekkora helyen fér el egy vállalkozás irattára?',
        answer: 'Egy átlagos vállalkozás éves iratanyaga jellemzően 1–5 m² területen elfér dobozos elrendezéssel. Pontos igényfelmérést telefonon is elvégzünk – mondd el, hány doboznyi vagy folyóméternyi iratról van szó.',
      },
      {
        question: 'Hogyan intézik az iratok megsemmisítését a megőrzési idő lejárta után?',
        answer: 'Ez nem tartozik az alaptevékenységünk körébe, de irányítunk megfelelő partnerhez. Az iratok megsemmisítési kötelezettség alá esnek – jogi szempontból fontos, hogy dokumentált, adatvédelmileg szabályos formában történjen.',
      },
    ],
  },
  {
    slug: 'gumi-tarolas',
    title: 'Gumi és kerék tárolás',
    icon: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/>',
    items: [
      {
        question: 'Hogyan tárolják a gumikat?',
        answer: 'A gumikat a típustól és mérettől függően fekve vagy állva tároljuk. Felni nélküli abroncsokat általában fekve, felnis kerékszetteket állva helyezzük el. Minden kerék jelölve van tulajdonos nevével és az autó adataival.',
      },
      {
        question: 'Felnissel együtt is tárolhatom a kerekeket?',
        answer: 'Igen. A komplett, felnis kerékszetteket egészben fogadjuk – nem kell szétszedni, nem kell a felniket külön becsomagolni. Ügyelünk arra, hogy ne sérüljenek a szállítás és elhelyezés során.',
      },
      {
        question: 'Mikor kell leadni a gumikat és mikor vehetem vissza?',
        answer: 'A leadás és visszavétel rugalmas – telefonon egyezteted a pontos időpontot. Az abroncsok mindig készen állnak; szezoncsere előtt nem kell napokat várni.',
      },
      {
        question: 'Biztonságos a gumik tárolása ebben a raktárban?',
        answer: 'A raktárban nincsen közvetlen napfény, ami ozonos és UV-degradációt okozna. A hőmérséklet kiegyensúlyozott – sem extrém hideg, sem hőség nem éri az abroncsokat. Ez a szakszerű gumitárolás alapkövetelménye.',
      },
      {
        question: 'Mennyibe kerül a gumi tárolás?',
        answer: 'A díjat a ténylegesen elfoglalt terület (m²) alapján számítjuk. Egy személyautó kerékszettje általában kis helyet foglal el – az árakról pontos tájékoztatást telefonon adunk.',
      },
      {
        question: 'Szükséges-e előzetesen megmosni a gumikat?',
        answer: 'Nem kötelező, de ajánlott. A tiszta, száraz abroncsok jobban megőrzik állapotukat tárolás közben, és az azonosítás is egyszerűbb. Ha a gumikat piszkosan hozod, mi gondoskodunk a megfelelő elhelyezésről.',
      },
      {
        question: 'Jelölik-e a gumikat a könnyű azonosítás érdekében?',
        answer: 'Igen. Minden kerékszett feliratot kap a tulajdonos nevével, rendszámmal és az autó típusával. A visszaadáskor pontosan a te kerékszetteidet kapod vissza – nem keverjük össze a kerekeket.',
      },
      {
        question: 'Elveszhet-e a gumijaim szezon végére?',
        answer: 'Nem. Minden kerékszett egyedileg azonosított és leltárban van. Átvételkor leltárbizonylatot adunk, és visszaadáskor a dokumentáció alapján adunk vissza mindent. Eltévedett gumiról az elmúlt 16 évben egyetlen panasz sem érkezett.',
      },
      {
        question: 'Hogyan befolyásolja a nem megfelelő tárolás a gumik élettartamát?',
        answer: 'A rossz tárolás (UV-sugárzás, nagy hőingadozás, nedvesség, ózonszennyezés) repedéshez, deformációhoz, gumiöregedéshez vezet. Ez menetbiztonsági kockázatot jelent, és idő előtt tönkreteszi az abroncsot – a szakszerű tárolás meghosszabbítja az élettartamot.',
      },
      {
        question: 'Tárolhatok motorkerékpár gumikat is?',
        answer: 'Igen. Motorkerékpár-abroncsokat és kerékszetteket is befogadunk. Az elhelyezési mód és a szükséges terület kisebb, mint a személyautók esetén – erről telefonon adunk pontosabb tájékoztatást.',
      },
    ],
  },
  {
    slug: 'irodai-eszkozok',
    title: 'Irodai, háztartási eszközök',
    icon: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    items: [
      {
        question: 'Tárolhatok elektronikai eszközöket (monitor, nyomtató, szerver)?',
        answer: 'Igen. Az elektronikai eszközök tárolásához tiszta, száraz és páramentes környezetet biztosítunk. Ajánlott az eszközöket eredeti vagy megfelelő méretű dobozokban hozni a sérülés elkerülése érdekében.',
      },
      {
        question: 'Mennyire rugalmas a be- és kihozatal?',
        answer: 'Nagyon rugalmas. Nyitvatartási időn belül bármikor hozhatsz be új tárgyakat vagy vihetsz el korábban beraktározottakat. Előzetesen egyeztess munkatársainkkal, hogy minden zökkenőmentesen menjen.',
      },
      {
        question: 'Tárolhatok vegyszereket, festékeket, éghető anyagokat?',
        answer: 'Nem. Tűzveszélyes, mérgező, éghető vagy veszélyes anyagok tárolása nem megengedett a raktárban – sem biztonságossági, sem biztosítási, sem jogszabályi okokból.',
      },
      {
        question: 'Kis mennyiséget is átvesznek, pl. néhány doboznyit?',
        answer: 'Igen. Nincs minimális mennyiség. Egyetlen doboztól egy teljes irodaberendezésig mindent befogadunk – a díjat a tényleges területfelhasználás alapján számítjuk.',
      },
      {
        question: 'Hogyan csomagolják az elektronikai eszközöket?',
        answer: 'Azokat az eszközöket, amelyeket mi csomagolunk be, buborékfóliával és kartondobozban helyezzük el. Törékeny, érzékeny berendezéseknél extra polisztirol vagy habanyag védelmet alkalmazunk. Ha saját dobozod van, azt is elfogadjuk.',
      },
      {
        question: 'Tárolhatok fehér árut (hűtőgép, mosógép, sütő)?',
        answer: 'Igen. Fehér árukat is befogadunk. Fontos, hogy a hűtőgépek, mosógépek esetén a szállítás előtt megfelelően leereszd és kiszárítsd a vizet, hogy a tárolás során ne keletkezzen penész vagy kellemetlen szag.',
      },
      {
        question: 'Hogyan vigyem be a tárgyaimat?',
        answer: 'Saját fuvarral vagy a mi szállítási szolgáltatásunkkal. Ha szállítást kérsz, előzetesen egyeztetjük az időpontot, és a teherautó megérkezik a megadott helyre. A betárolást, csomagolást munkatársaink végzik.',
      },
      {
        question: 'Van biztosítás az elektronikai eszközökre?',
        answer: 'Igen. A ZEDStore vállalkozói vagyon- és felelősségbiztosítása kiterjed a raktárban tárolt valamennyi tárgyra, beleértve az elektronikai eszközöket is. A biztosítás részleteiről a szerződéskötés előtt tájékoztatunk.',
      },
      {
        question: 'Tárolhatok kerti bútorokat és kerti eszközöket?',
        answer: 'Igen. Kerti bútorok, grillsütők, kerti szerszámok, fűnyírók mind elférnek a raktárban. A kültéri eszközök szezon utáni tárolása megóvja azokat a téli időjárás és a tárolási körülmények okozta károsodástól.',
      },
      {
        question: 'Mennyi ideig tárolhatom az eszközöket?',
        answer: 'Nincs maximális időkorlát. Tárolhatsz napi, heti vagy havi elszámolással – a szerződés tetszőleges időtartamra köthető. Hosszabb tárolás esetén kedvezményes díjat biztosítunk.',
      },
    ],
  },
  {
    slug: 'specialis-raktarozas',
    title: 'Speciális raktározás',
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>',
    items: [
      {
        question: 'Milyen értékes tárgyakat tárolnak speciálisan?',
        answer: 'Műtárgyak, festmények, antik bútorok, hangszerek (zongorák, hegedűk), gyűjteményes tárgyak (porcelán, érmék), örökölt értékek. Minden esetben egyéni konzultációval kezdjük a folyamatot.',
      },
      {
        question: 'Hogyan zajlik az átvétel speciális tárolás esetén?',
        answer: 'Személyes egyeztetéssel és tételes átvételi leltárral. Minden darabot leírunk, fényképpel dokumentálunk – az átadás-átvétel mindkét fél által aláírt dokumentummal zárul.',
      },
      {
        question: 'Van biztosítás a speciálisan tárolt tárgyakra?',
        answer: 'Igen. A ZEDStore vállalkozói vagyon- és felelősségbiztosítása kiterjed a speciálisan tárolt tárgyakra is. A biztosítás pontos mértékéről és feltételeiről a szerződéskötés előtt tájékoztatunk.',
      },
      {
        question: 'Tárolhatok zongorát?',
        answer: 'Igen, nagyméretű hangszereket is fogadunk. A zongora stabil, száraz, mérsékelt hőmérsékletű helyen lesz – ezek az akusztikus hangszerek megőrzésének alapfeltételei.',
      },
      {
        question: 'Tárolhatok festményeket vagy más képzőművészeti alkotásokat?',
        answer: 'Igen. Festményeket, szobrokat és egyéb képzőművészeti alkotásokat egyéni csomagolással és elhelyezéssel kezeljük. A vászonra festett vagy keretezett alkotásokat UV-mentes, stabilan nem párás környezetben tároljuk.',
      },
      {
        question: 'Hogyan kell előkészíteni az értékes tárgyakat szállítás előtt?',
        answer: 'Legjobb, ha velünk konzultálsz mielőtt csomagolsz. Munkatársaink megmondják, milyen csomagolóanyagra van szükség. Mi is elvégezhetjük a csomagolást – vállaljuk a gondos, szakszerű előkészítést az értékes tárgyak beérhozatala előtt.',
      },
      {
        question: 'Befolyásolja a páratartalom a speciálisan tárolt tárgyakat?',
        answer: 'A magas páratartalom komoly károkat okozhat műtárgyakban, festményekben, hangszerekben. Raktárhelyiségeink páramentes, száraz és tiszta környezetet biztosítanak, ami megakadályozza a penészesedést és a nedvességből eredő károsodást.',
      },
      {
        question: 'Hogyan zajlik a speciális tárgyak visszaszolgáltatása?',
        answer: 'Előzetes egyeztetés alapján, az átvételi leltár alapján adjuk vissza a tárgyakat. Minden darab visszakerül az általad meghatalmazott személy kezébe, az állapot ellenőrzésével és a dokumentáció lezárásával.',
      },
      {
        question: 'Van-e különleges csomagolóanyag-igény a speciális tárgyakhoz?',
        answer: 'Igen. Értékes tárgyakhoz savmentes szövetet, buborékfóliát, speciális habanyagot és merev dobozokat alkalmazunk. Festményekhez egyedi keretező csomagolást, hangszerekhez puha tömítést biztosítunk.',
      },
      {
        question: 'Tárolhatok gyűjteményes tárgyakat (bélyeg, érem, porcelán)?',
        answer: 'Igen. Kis méretű, de nagy értékű gyűjteményes tárgyakat egyéni dobozos elrendezésben, tételes leltárral tárolunk. Az állagmegőrzésre különös figyelmet fordítunk – a gyűjtemény értéke szempontunkból ugyanolyan fontos, mint a nagy méretű tárgyaké.',
      },
    ],
  },
  {
    slug: 'kerekpar-sportszer',
    title: 'Kerékpár és sportszer tárolás',
    icon: '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
    items: [
      {
        question: 'Milyen sportszereket tárolnak?',
        answer: 'Kerékpárokat (MTB, road, e-bike), sífelszerelést (síléc, sícipő, sisakok), szörfdeszkákat, kajak-kenu-kat, rollereket, gördeszkákat, golffelszerelést és más szezonális sporteszközöket.',
      },
      {
        question: 'Kell-e dobozba csomagolni a kerékpárt?',
        answer: 'Nem szükséges. A kerékpárokat egészben, vagy szükség esetén részben szétszerelve (pl. első kerék levéve) helyezzük el. Ügyelünk arra, hogy ne érjenek egymáshoz a tárgyak, és ne keletkezzen karcolás.',
      },
      {
        question: 'Biztonságos a kerékpár tárolása az eltulajdonítás ellen?',
        answer: 'Igen. A raktár éjjel-nappal kamerás és riasztós védelemmel működik, személyes őrzéssel. Kerékpárlopás ott, ahol 0-24 órás biztonság van, szinte kizárt.',
      },
      {
        question: 'Tárolhatok e-bike-ot, amelynek lítium akkumulátora van?',
        answer: 'Kérjük, ezt egyeztesd előzetesen munkatársainkkal, mivel a lítium-ion akkumulátorok speciális tűzbiztonsági szabályok alá esnek. Az egyeztetés alapján döntünk a konkrét elhelyezési lehetőségről.',
      },
      {
        question: 'Tárolhatok sífelszerelést és snowboard-ot?',
        answer: 'Igen. Síléceket, snowboardot, sícipőket, sisakokat és egyéb téli sporteszközöket is befogadunk. Az elhelyezés során ügyelünk arra, hogy a tárgyak ne deformálódjanak és ne sérüljenek meg.',
      },
      {
        question: 'Hogyan adjam le a kerékpárt?',
        answer: 'Telefonon egyeztetünk az időpontról. A raktárba hozod a kerékpárt, munkatársaink átveszik, leltárt készítenek és biztonságos helyre helyezik. Visszavételkor szintén időpontot egyeztetünk – a kerékpár készen áll.',
      },
      {
        question: 'Elérhetek váratlanul hozzá a kerékpárhoz?',
        answer: 'A nyitvatartási időn belül igen. Kérjük, előzetesen értesítsd munkatársainkat, hogy a kerékpárt elő tudják készíteni a halmaz megbontása nélküli biztonságos hozzáféréshez.',
      },
      {
        question: 'Van biztosítás a tárolt kerékpárra?',
        answer: 'Igen. A ZEDStore vállalkozói vagyon- és felelősségbiztosítása kiterjed a tárolt sporteszközökre is. Sérülés vagy lopás esetén a biztosítás fedezi az értéket – a részletekről a szerződéskötéskor tájékoztatunk.',
      },
      {
        question: 'Elfér-e egy szállítókosárral/csomagtartóval szerelt kerékpár?',
        answer: 'Igen. Felszerelt kerékpárokat is befogadunk – szállítókosárral, gyermeküléssel, bőrönddel. Ha szükséges, a kiegészítőket külön csomagoljuk be, hogy ne sérüljenek tárolás közben.',
      },
      {
        question: 'Tárolhatok kajak-kenu-t vagy más nagy vízi sporteszközt?',
        answer: 'Igen. Nagy méretű sporteszközöket is befogadunk, de kérjük, előzetesen egyeztesd velünk, hogy megfelelő helyet tudjunk biztosítani. A méret és a súly alapján tájékoztatunk az elhelyezési lehetőségekről és a díjról.',
      },
    ],
  },
  {
    slug: 'atmeneti-keszlet',
    title: 'Átmeneti készlet raktározás',
    icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    items: [
      {
        question: 'Milyen gyorsan lehet megkezdeni a raktározást?',
        answer: 'Sürgős esetben akár 24-48 órán belül. A szerződéskötés és az első szállítmány beérkezése között általában 1-2 munkanap elég – nincs hosszas adminisztrációs folyamat.',
      },
      {
        question: 'Tárolhatunk élelmiszeripari termékeket, kozmetikumokat?',
        answer: 'Nem romlandó, szabályosan csomagolt élelmiszeripari és kozmetikai termékek esetén igen, de előzetesen kérjük az egyeztetést. Hűtést igénylő termékeket nem tudunk befogadni.',
      },
      {
        question: 'Kapunk ÁFA-s számlát?',
        answer: 'Igen. Vállalkozások számára ÁFA-s számlát állítunk ki, a raktározás könyvelési szempontból teljesen tisztán kezelhető kiadásnak minősül.',
      },
      {
        question: 'Milyen készletmennyiségtől érdemes nálunk raktározni?',
        answer: 'Nincs alsó határ. Akár egy raklapnyi árura is bérelhetődsz – a díjat a tényleges területfoglalás alapján számítjuk. Ha a mennyiség gyorsan változik, a bérelt területet rugalmasan tudod módosítani.',
      },
      {
        question: 'Tudnak-e átvételi listát adni az áruról?',
        answer: 'Igen. Minden betároláskor részletes átvételi listát készítünk az érkező árucikkekről. Ez biztosítja a nyomon követhetőséget és megkönnyíti a leltárellenőrzést.',
      },
      {
        question: 'Naponta többször is be- és kiszállíthatunk?',
        answer: 'Igen, a nyitvatartási időn belül. Aktív forgalmú készletek esetén rugalmasan kezeljük a be- és kiszállítási igényeket. Kérjük, tervezett szállítmányokról előzetesen értesíts minket.',
      },
      {
        question: 'Szükséges-e saját targonca?',
        answer: 'Nem. A raktárunk rendelkezik targoncával a raklapos áru kezeléséhez. Ha saját targoncával érkezel, az is befér a raktárba – szintben, közvetlen teherautó-hozzáféréssel biztosítjuk a hatékony ki-/berakodást.',
      },
      {
        question: 'Milyen típusú árucikkeket nem fogadnak be?',
        answer: 'Nem fogadunk be tűz- és robbanásveszélyes anyagokat, veszélyes vegyi anyagokat, kábítószereket, hűtést igénylő élelmiszereket, élő állatokat és jogszabályba ütköző tárgyakat. Minden kétes esetben előzetesen egyeztess velünk.',
      },
      {
        question: 'Megkötnek-e hosszú távú szerződést?',
        answer: 'Nem kötelező. Rugalmas, rövid távú (havi megújuló) szerződéssel is együttműködünk. Hosszabb távú bérlés esetén kedvezményes díjat biztosítunk – 3, 6 és 12 hónapos bontásban.',
      },
      {
        question: 'Van online nyilvántartás a tárolt készletekről?',
        answer: 'Jelenleg papír alapú és e-mailen kommunikált leltárnyilvántartást biztosítunk. A készlet aktuális állapotáról kérésre bármikor tájékoztatást küldünk.',
      },
    ],
  },
  {
    slug: 'raklapos-tarolas',
    title: 'Raklapos tárolás',
    icon: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    items: [
      {
        question: 'Milyen méretű raklapokat fogadnak be?',
        answer: 'Standard EUR-palettákat (120×80 cm) és egyedi méretű raklapokat is befogadunk. Kérjük, a szokványostól eltérő méretű raklapokat előzetesen jelezd, hogy megfelelően tudjuk előkészíteni a helyet.',
      },
      {
        question: 'Van targonca a ki- és betároláshoz?',
        answer: 'Igen. A raktár rendelkezik targoncás kezeléssel – a palettás áru szinten, közvetlenül érhető el tehergépjárművel, így a be- és kiszállítás gyors és hatékony.',
      },
      {
        question: 'Hány raklapot tudnak tárolni?',
        answer: 'A befogadható raklapok száma a bérelt területtől és az áru magasságától függ. Erről a konkrét igények alapján adunk pontos tájékoztatást – kérjük, vedd fel a kapcsolatot munkatársainkkal.',
      },
      {
        question: 'Lehetséges-e csak egyes raklapokhoz hozzáférni (picking)?',
        answer: 'Igen. Az egyedi raklapokhoz nyitvatartási időn belül bármikor hozzáférhetsz. Előzetes egyeztetéssel a targoncás segítség is biztosítható a kiszedéshez.',
      },
      {
        question: 'Milyen teherbírású a raktárpadló?',
        answer: 'A raktárhelyiségek ipari minőségű, teherbíró betonpadlóval rendelkeznek. A konkrét terhelési adatokról kérjük, érdeklődj munkatársainknál – a pontos kapacitás a választott helyiségtől függ.',
      },
      {
        question: 'Mekkora magasságig lehet raklapokat egymásra pakolni?',
        answer: 'A raktárterületek magas belvilággal rendelkeznek. A maximális pakolási magasságot a targonca típusa és a raktárhelyiség mérete határozza meg – erről a helyszíni felmérés után tájékoztatunk.',
      },
      {
        question: 'Hogyan zajlik a raklapos átvétel?',
        answer: 'A szállítmány megérkezésekor munkatársaink egyeztetnek a raklapok számáról és állapotáról, majd átvételi dokumentumot állítanak ki. A targoncás elhelyezés közvetlenül a tehergépjármű megérkezése után megtörténik.',
      },
      {
        question: 'Kaphatok leltárlistát a tárolt raklapokról?',
        answer: 'Igen. Az átvételkor leltárt készítünk az összes tárolt raklapról. Kérésre bármikor küldünk aktuális leltárjegyzéket a tárolt tételekről.',
      },
      {
        question: 'Befogadnak-e nem standard méretű raklapokat?',
        answer: 'Igen, egyedi méretű raklapokat is kezelünk. Kérjük, a méreteket és a raklap súlyát előzetesen add meg, hogy a megfelelő helyet és a szükséges eszközöket elő tudjuk készíteni.',
      },
      {
        question: 'Mi a minimális bérlési időszak raklapos tárolás esetén?',
        answer: 'Nincs kötelező minimális időszak. Napi, heti és havi elszámolással is dolgozunk. Hosszabb bérleteknél (3, 6, 12 hónap) kedvezményes díjat biztosítunk.',
      },
    ],
  },
  {
    slug: 'vegrehajtoi-vagyon',
    title: 'Végrehajtói vagyonmegőrzés',
    icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    items: [
      {
        question: 'Megfelel a raktár a végrehajtói vagyonmegőrzés jogi feltételeinek?',
        answer: 'Igen. A raktár téglaépületben, földszinten helyezkedik el, éjjel-nappal őrzött, kamerás, riasztós védelemmel ellátva – megfelel a bírósági végrehajtásról szóló jogszabályokban előírt megőrzési feltételeknek.',
      },
      {
        question: 'Milyen dokumentáció készül az átvételkor?',
        answer: 'Részletes, tételes átvételi leltár, amelyet mindkét fél (a végrehajtó/megbízó és a ZEDStore képviselője) aláír. Igény esetén fényképes dokumentáció is készül a tárgyak állapotáról.',
      },
      {
        question: 'Ki férhet hozzá a tárolt vagyontárgyakhoz?',
        answer: 'Kizárólag a végrehajtó vagy az általa meghatalmazott személy – a vonatkozó jogi előírásoknak megfelelően. Minden hozzáférést dokumentálunk.',
      },
      {
        question: 'Gyorsan be lehet hozni az ingóságokat?',
        answer: 'Igen. Végrehajtási eljárások ütemezése sokszor nem kiszámítható – igyekszünk gyorsan és rugalmasan reagálni a megkeresésekre, hogy az eljárás ne akadjon el logisztikai okokból.',
      },
      {
        question: 'Milyen tárgyakat fogadnak be végrehajtói megőrzésre?',
        answer: 'Ingóságokat, bútorokat, gépeket, berendezéseket, elektronikai eszközöket és egyéb lefoglalt vagyontárgyakat. Nem fogadunk be veszélyes anyagokat, járóképes járműveket (kivétel: tárgyak formájában) és szankciólistás tételeket.',
      },
      {
        question: 'Mennyi ideig tárolnak végrehajtási eljárás keretein belül?',
        answer: 'Az eljárás lezárásáig – nincs előre meghatározott időkorlát. A tárolás a bírósági vagy hatósági eljárás menetéhez igazodik, és a vonatkozó jogerős határozatig tart.',
      },
      {
        question: 'Van speciális biztosítás a végrehajtási eljárásban tárolt tárgyakra?',
        answer: 'Igen. Vállalkozói vagyon- és felelősségbiztosításunk a végrehajtói vagyonmegőrzés keretében tárolt tárgyakra is kiterjed. A biztosítás összegéről és feltételeiről egyedi esetenként tájékoztatunk.',
      },
      {
        question: 'Hogyan zajlik a kiadás az eljárás végén?',
        answer: 'A jogerős határozat vagy a végrehajtó utasítása alapján adjuk ki a tárgyakat. A kiadáskor az átvételi leltárral egybevetjük a tárgyak állapotát, és mindkét fél aláírásával dokumentáljuk a kiadást.',
      },
      {
        question: 'Kombinálható-e más raktározási szolgáltatással?',
        answer: 'Igen, más raktározási igény – például vállalkozói készletraktározás – párhuzamosan is kezelhető. A végrehajtói vagyonmegőrzési terület azonban minden esetben elkülönítetten, saját dokumentációval kerül kezelésre.',
      },
      {
        question: 'Hogyan kell megbízást adni a vagyonmegőrzésre?',
        answer: 'Telefonon vagy e-mailben vedd fel a kapcsolatot munkatársainkkal. Ismertesd az eljárás jellegét, a tárgyak hozzávetőleges mennyiségét és a tervezett beérkezési időpontot – a szerződéskötés gyorsan lezajlik.',
      },
    ],
  },
  {
    slug: 'felelos-orzes',
    title: 'Felelős őrzői tárolás',
    icon: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    items: [
      {
        question: 'Mi a különbség a felelős őrzés és a normál raktározás között?',
        answer: 'A felelős őrzés jogi intézmény: a tárolt tárgyakért jogszabályban meghatározott felelősség terheli az őrzőt. Ez szigorúbb dokumentációt, szabályozott hozzáférést és teljes körű felelősségvállalást jelent.',
      },
      {
        question: 'Kiállítanak-e felelős őrzési igazolást?',
        answer: 'Igen. Az átvételkor olyan dokumentumot állítunk ki, amely tartalmazza a tárolt tárgyak tételes listáját, állapotukat, az átvétel dátumát és a ZEDStore aláírását – ez jogi bizonyítékul szolgál.',
      },
      {
        question: 'Érvényes-e a vagyonbiztosítás a felelős őrzés során tárolt tárgyakra?',
        answer: 'Igen. A ZEDStore vállalkozói felelősségbiztosítása kiterjed a felelős őrzés keretében tárolt vagyontárgyakra is. A konkrét biztosítási összegről és feltételekről kérjük, érdeklődj munkatársainknál.',
      },
      {
        question: 'Vállalnak-e közjegyzői zálog alá vont tárgyak tárolást?',
        answer: 'Igen, közjegyzői zálogjoggal terhelt vagy peres eljárásban biztosítékként elhelyezett tárgyak felelős őrzését is vállaljuk. Kérjük, az esetet előzetesen ismertesd munkatársainkkal.',
      },
      {
        question: 'Milyen jogszabályi előírásoknak felelnek meg?',
        answer: 'Raktárunk és eljárásrendünk megfelel a Ptk. felelős őrzésre vonatkozó rendelkezéseinek, a bírósági végrehajtásról szóló törvénynek és az egyéb vonatkozó hatósági előírásoknak. Kérésre részletesebb jogi tájékoztatást adunk.',
      },
      {
        question: 'Harmadik fél hozzáférhet-e a felelős őrzés alatt tartott tárgyakhoz?',
        answer: 'Nem. Felelős őrzés esetén kizárólag a megbízó vagy az általa írásban meghatalmazott személy kaphat hozzáférést. Minden belépést dokumentálunk, és harmadik fél részére hozzáférést nem biztosítunk.',
      },
      {
        question: 'Hogyan dokumentálják a tárgyak állapotát átvételkor?',
        answer: 'Minden tárgyat tételesen leírunk, szükség esetén lefényképezünk, és az állapotot az átvételi leltárban rögzítjük. A dokumentumot mindkét fél aláírja – ez a felelős őrzés jogilag kötelező eleme.',
      },
      {
        question: 'Mennyi ideig tart a felelős őrzési eljárás?',
        answer: 'A felelős őrzés időtartama a jogi eljárás menetétől függ – nincs előre meghatározott időkorlát. Az eljárás lezárásáig, a vonatkozó határozat jogerőre emelkedéséig tart.',
      },
      {
        question: 'Hogyan adják vissza a tárgyakat az eljárás végén?',
        answer: 'A jogi eljárás lezárásakor, a megbízó írásbeli kérelme alapján adjuk vissza a tárgyakat. A visszaadáskor az átvételi leltárral összevetjük az állapotot, és mindkét fél aláírásával dokumentáljuk a kiadást.',
      },
      {
        question: 'Szükséges-e előre egyeztetni a felelős őrzési megbízáshoz?',
        answer: 'Igen. Felelős őrzési megbízás esetén kérjük, előzetesen vedd fel a kapcsolatot munkatársainkkal. Ismertesd az eljárás jellegét és a tárgyak jellemzőit – az egyeztetés alapján gyorsan megkötjük a szükséges szerződést.',
      },
    ],
  },
  {
    slug: 'raktar-berbeadas',
    title: 'Raktár bérbeadás',
    icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="3" y1="14" x2="21" y2="14"/>',
    items: [
      {
        question: 'Mekkora alapterülettől bérelhető önálló raktárhelyiség?',
        answer: 'Jelenlegi kínálatunkban különböző méretű raktárhelyiségek állnak rendelkezésre. A pontos elérhető méreteket és árakat kérjük, kérdezd meg munkatársainkat – az aktuális kínálat folyamatosan változik.',
      },
      {
        question: 'Saját kulcsot kapok a raktárhoz?',
        answer: 'Igen. Az önállóan bérelt raktárhelyiséget saját kulccsal nyithatod – a terület kizárólag a tiéd, más ügyfél nem fér hozzá.',
      },
      {
        question: 'Milyen hosszú a bérleti szerződés?',
        answer: 'Rugalmas feltételekkel dolgozunk. Lehetséges rövidebb (havi megújuló) és hosszabb (féléves, éves) szerződés is. A hosszabb időtartamú szerződésekre kedvezményes díjat biztosítunk.',
      },
      {
        question: 'Belakható-e a raktár azonnal a szerződéskötés után?',
        answer: 'Igen. A kulcsátadás után azonnal megkezdhető a raktár használata – nincs előkészítési, berendezési várakozási idő.',
      },
      {
        question: 'Kapok ÁFÁ-s számlát?',
        answer: 'Igen. Minden bérleti díjról ÁFA-s számlát állítunk ki, amely könyvelési szempontból teljesen tisztán kezelhető.',
      },
      {
        question: 'Van-e parkoló az épületnél?',
        answer: 'Igen. Az épület közelében parkolási lehetőség biztosított, tehergépjárművek számára is. A pontos parkolási feltételekről helyszíni megtekintéskor tájékoztatunk.',
      },
      {
        question: 'Berendezhetem-e a raktárhelyiséget saját igényeim szerint?',
        answer: 'Igen. Az önállóan bérelt raktárban saját polcokat, berendezéseket helyezhetsz el az igényeid szerint. A falakba, mennyezetbe szögeket verni vagy strukturális változtatásokat végezni nem megengedett – az egyéb berendezési kérdéseket esetenként megbeszéljük.',
      },
      {
        question: 'Van-e áramcsatlakozás az önálló raktárban?',
        answer: 'Áramcsatlakozás meglétéről és az esetleges felhasználási feltételekről a helyszíni megtekintéskor adunk pontos tájékoztatást – ez raktárhelyiségenként eltérő lehet.',
      },
      {
        question: 'Milyen közös területek tartoznak a raktárbérlethez?',
        answer: 'Az épület közös területeit – parkoló, rakodóudvar, folyosók – valamennyi bérlő használhatja. A közös területek karbantartásáról a ZEDStore gondoskodik, ezért külön díjat nem számítunk fel.',
      },
      {
        question: 'Módosítható-e a bérleti szerződés?',
        answer: 'Igen. Az alapterület növelhető vagy csökkenthető az aktuális igényeknek megfelelően – az elérhető szabad kapacitástól függően. A módosításról előzetesen egyeztetünk, és a szerződést kölcsönös megállapodással módosítjuk.',
      },
    ],
  },
  {
    slug: 'iroda-berbeadas',
    title: 'Iroda bérbeadás',
    icon: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="22" x2="9" y2="12"/><line x1="15" y1="22" x2="15" y2="12"/><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/>',
    items: [
      {
        question: 'Kombinálható az iroda a raktárbérlessel?',
        answer: 'Igen – ez az egyik legnagyobb előnyünk. Aki raktárat bérel nálunk, az irodát is bérelheti ugyanazon a helyszínen. Ez ideális megoldás azoknak a vállalkozásoknak, akiknek adminisztrációs és logisztikai bázisra egyaránt szükségük van.',
      },
      {
        question: 'Megközelíthető az iroda tömegközlekedéssel?',
        answer: 'Igen. A kőbányai helyszín Budapesten belül metróval, busszal és autóval egyaránt könnyen elérhető. A pontos megközelítési lehetőségekről munkatársainktól kaphatsz tájékoztatást.',
      },
      {
        question: 'Fogadhatok ügyfeleket az irodában?',
        answer: 'Igen. Az irodahelyiség rendelkezik a megfelelő körülményekkel ahhoz, hogy ügyfeleidet, partnereidet fogadd – rendezett, csendes irodai környezetben.',
      },
      {
        question: 'Milyen alapterületű irodák érhetők el?',
        answer: 'Az elérhető irodaterületek méretéről és aktuális kínálatáról kérjük, érdeklődj munkatársainknál – a lehetőségek az aktuális kihasználtságtól függnek.',
      },
      {
        question: 'Van-e internet az irodában?',
        answer: 'Az internet-infrastruktúra meglétéről és a csatlakozási lehetőségekről a helyszíni megtekintéskor adunk pontos tájékoztatást. Igény esetén segítünk az internetszolgáltatás megszervezésében.',
      },
      {
        question: 'Milyen infrastruktúrát tartalmaz az iroda?',
        answer: 'Az irodák alapinfrastruktúrával – áram, fűtés, megvilágítás – rendelkeznek. Bútorozottság és egyéb felszereltség az aktuális helyszíntől és a bérleti megállapodástól függ – erről az egyeztetés során tájékoztatunk.',
      },
      {
        question: 'Van-e közös tárgyaló?',
        answer: 'A közös tárgyaló elérhetőségéről és a foglalási rendjéről a helyszíni megtekintéskor adunk tájékoztatást. Ügyfeleket az irodán belül is lehet fogadni, ha a helyiség erre alkalmas.',
      },
      {
        question: 'Mennyibe kerül az iroda bérlése?',
        answer: 'Az irodabérleti díj az alapterülettől és a bérleti időtartamtól függ. Pontos ajánlatot telefonon vagy e-mailben adunk – az egyeztetés gyors és kötelezettségmentes.',
      },
      {
        question: 'Mi van benne az irodabérleti díjban?',
        answer: 'A bérleti díj magában foglalja az irodaterület kizárólagos használatát, a közös területek igénybevételét és az épület 0-24 órás biztonsági rendszerét. Az egyéb közüzemi díjak megoszlásáról a szerződéskötéskor tájékoztatunk.',
      },
      {
        question: 'Milyen hosszú a minimális bérlési időszak?',
        answer: 'Rugalmas feltételekkel dolgozunk – havi megújuló szerződéstől éves bérletig. Nincs merev minimális időszak, a bérleti feltételeket az igényekhez igazítjuk.',
      },
    ],
  },
];

export function getFaqSectionBySlug(slug: string): FaqSection | undefined {
  return faqSections.find(s => s.slug === slug);
}

export function getFaqSectionsBySlugs(slugs: string[]): FaqSection[] {
  return slugs.flatMap(slug => {
    const section = getFaqSectionBySlug(slug);
    return section ? [section] : [];
  });
}
