# CLAUDE.md - Frontend Website Rules

## Always Do First
- Telepítsd az ASTRO legfisebb változatát az NPM csomagokkal

## Content Rules
- Minden tartalomhoz készíts a /data mappában minden oldalhoz vagy posthoz tartozó .ts file-t.

## SEO Rules
- A /data/seo.ts fileba írd be az oldalakhoz és postokhoz tartozó változókat.
- Title
- Keywords
- Description
- OG URL
- OG Image
- AEO informations
- GEO informations
- ETC
- Fontos, hogy az oldal a legmodernebb SEO, AEO, GEO Tagoknak feleljen meg.

## Design Rules
- használj Tailwind CSS-t.
- Legyen nagyon modern UI felület.
- ha ikonokat készítesz akkor csak hairline svg ikonokat használj 1 színnel.

## Color Rules
- red (first color, like H1-H6, links) (#d00707)
- black (text) (#1d1d1d)
- white (background) (#FFFFFF)
- gray (adattional colors) (#f3f3f3)
- green (adattional colors) (#97cc34)

## Language Rules
- Hungarian

## Build Rules
- az oldalt statikusan szeretném futtatni a saját szerveremen

## Page Information
- az oldal domain neve: butortarolas.hu
- A cég, aki a mútortárolás mögött áll a ZEDStore Kft. Raktározással, átmeneti raktározással, tárolással foglalkoznak.
- Az oldal célja, hogy minden olyan embernek információt adjon és gyors megrendelési lehetőséget, aki költözik és tárolásra, átmeneti tárolásra vagy hosszútávú tárolásra van szüksége.

Írok alapinformációkat, amit tudok az oldalhoz, kérlek egészítsd ki az elképzelésiddel, illetve a szöveges részeket írd át kérlek úgy, hogy megtartod a kulcs adatokat, a megfogalmazást akár egészítsd ki Jeff Bezos féle CTA blokkokkal:

// Bemutatkozás

A Zed Store Kft. 2009. január első napjaiban kezdte meg raktározási tevékenységét!

Eleinte cégeknek, illetve más vállalkozásoknak biztosítottuk a raktározási lehetőséget, majd 4 év elteltével bővítettük tevékenységünket és azóta már magánszemélyek számára is megoldást nyújtunk tárolási problémájukra!

Raktáraink biztonságára maximális figyelmet fordítunk és folyamatosan törekszünk arra, hogy szolgáltatásaink Ügyfeleink igényeihez igazítva, minden esetben tényleg személyre szabott legyen!

Úgy véljük, hogy az elégedett Ügyfél a legjobb ajánlólevél!

Büszkék vagyunk arra, hogy Ügyfeleink száma folyamatosan növekedett az elmúlt 16 évben és szolgáltatási színvonalunkat évről évre emeltük, melyet Ügyfeleink pozitív visszajelzései nagy örömünkre alátámasztanak!

Nem kívánunk a konkurenciák közötti árversenybe részt venni! Nem tudunk és őszintén szólva nem is akarunk, a legolcsóbb megoldás lenni…. Egy stabil, jól működő vállalkozásnak és szolgáltatásnak költségei vannak! Mi pedig nem szeretnénk, ha az olcsóság a szolgáltatási színvonalunk rovására menne, így legfőbb szándékunk, hogy korrekt közepes árszínvonalon megbízható és igényes szolgáltatást nyújtsunk Ügyfeleinknek!

Raktározási szolgáltatásunkat úgy tettük teljes körűvé, hogy Költöztetési szolgáltatásunkkal biztosítjuk Ügyfeleink számára az ingóságok raktárba történő be és kiszállítását!

A költöztetési szolgáltatásunkat természetesen címről-címre történő – raktározás nélküli – költözés esetén is igénybe vehetik Kedves Ügyfeleink!

Igény esetén biztosítjuk továbbá a költözés és raktározáshoz szükséges dobozokat, csomagolási segédanyagokat, olyan formán, hogy a dobozokat nem csak megvásárolni tudják nálunk, hanem bérelni is; ezzel a megoldással pedig jelentős költségmegtakarítást tudunk biztosítani Ügyfeleink számára.

Fenti soraink is méltán mutatják…. Legfőbb célunk, hogy személyre szabott szolgáltatásainkkal megkönnyítsük Ügyfeleink számára a költözéssel járó kellemetlenségeket, nehézségeket és megoldást nyújtsunk átmeneti raktározási, tárolási problémájukra!

// Céljaink
Nem kívánunk a konkurenciák közötti árversenybe részt venni! Nem tudunk és őszintén szólva nem is akarunk, a legolcsóbb megoldás lenni…. Egy stabil, jól működő vállalkozásnak és szolgáltatásnak költségei vannak! Mi pedig nem szeretnénk, ha az olcsóság a szolgáltatási színvonalunk rovására menne, így legfőbb szándékunk, hogy korrekt közepes árszínvonalon megbízható és igényes szolgáltatást nyújtsunk Ügyfeleinknek!

Raktározási szolgáltatásunkat úgy tettük teljes körűvé, hogy Költöztetési szolgáltatásunkkal biztosítjuk Ügyfeleink számára az ingóságok raktárba történő be és kiszállítását!

A költöztetési szolgáltatásunkat természetesen címről-címre történő – raktározás nélküli – költözés esetén is igénybe vehetik Kedves Ügyfeleink! Igény esetén biztosítjuk továbbá a költözés és raktározáshoz szükséges dobozokat, csomagolási segédanyagokat, olyan formán, hogy a dobozokat nem csak megvásárolni tudják nálunk, hanem bérelni is; ezzel a megoldással pedig jelentős költségmegtakarítást tudunk biztosítani Ügyfeleinknek!


Fenti soraink is méltán mutatják…. Legfőbb célunk, hogy személyre szabott szolgáltatásainkkal megkönnyítsük Ügyfeleink számára a költözéssel járó kellemetlenségeket, nehézségeket és megoldást nyújtsunk átmeneti raktározási, tárolási problémájuk megoldásában!

//Biztonság és hatékonyság
A biztonságos raktározáson túl, arra is odafigyelünk, hogy a be és kitárolás minél gördülékenyebb; a költöztetés pedig minél hatékonyabb legyen! Ezért minden raktárhelyiségünk földszinten helyezkedik el, tehergépkocsival közvetlenül megközelíthető; továbbá tiszta és száraz épület.

//Ügyfélbarát hozzáállás
Személyre szabott szolgáltatásunkkal legfőbb célunk, hogy Ügyfeleink speciális raktározási igényeire is biztonságos megoldást nyújtsunk. Ez az, ami a legfontosabb számunkra! Ez az, amivel a legelégedettebbek Ügyfeleink ....bármikor, bármivel fordulhatnak Hozzánk! Nem célunk, hogy a legnagyobbak legyünk - DE FŐ CÉLUNK, hogy ezt a szolgáltatási színvonalat és Ügyfél elégedettséget megőrizzük.

//Széleskörű szolgáltatás
Igény szerint szívesen segítünk Ügyfeleinknek költözés előtt a csomagolási előkészületekben. Amennyiben azt Ügyfeleink saját maguk végzik, úgy a biztonságos költözéshez és raktározáshoz szükséges csomagolóanyagok megvásárolhatóak bármely ZEDSTORE raktárunkban vagy Ügyfélszolgálati irodánkban. Személyre szabott szolgáltatásainkkal nap, mint nap azért dolgozunk, hogy megkönnyítsük Ügyfeleink számára a költözéssel kapcsolatos nehézségeket.

//Miért minket válassz?
Ügyfélszolgálatunkkal telefonon tudsz egyeztetni a kiköltözés időpontjáról. A kért időben ott lesz a teherautó a munkatársainkkal. A felpakolást követően már visszük is az új helyre a bútoraidat.

A teherautó fogadó címre érkezését követően elvégezzük a lepakolást és a megbeszélt extra feladatokat. Minden bútordarabot a helyére teszünk, a szétszerelt bútorokat összeszereljük, az általunk csomagolt darabokat kicsomagoljuk. A keletkezett használt csomagoló anyagot elszállítjuk. Miután végrehajtottuk a költöztetést végigjárjuk veled a lakást és ellenőrizzük, hogy minden a helyén van-e.

Általában a mi feladatunk csak a szállítás, rakodás, és a bútorok, kényesebb tárgyak szét és összeszerelése, védőcsomagolása. A szervizünket kiegészíttetheted a dobozokba történő be és kicsomagolással, esetleg képek, lámpatestek, egyéb lakás kiegészítők le és felszerelésével.

Amennyiben kérdésed merülne fel, akkor kérjük, keresd Ügyfélszolgálatunkat, szívesen segítünk.


Munkatársaink
Felkészült, tapasztalt, ügyfélbarát munkatársaink állnak rendelkezésedre.

KUPECZ-SURMAN EDINA
Cégvezető

Örömmel állok minden olyan kedves Ügyfél rendelkezésére:

aki már volt Ügyfelünk
aki éppen meglévő Ügyfelünk
aki a jövőben úgy tervezi, hogy Ügyfelünk lesz
Tudom, hogy milyen sok kérdés kavarog Ügyfeleinkben, amikor olyan élethelyzetbe kerülnek, hogy költözniük kell, vagy tárolási problémájuk merül fel!

Ezért legfőbb célom a munkám során, hogy tényleges segítséget nyújtsak Ügyfeleinknek ezen kérdések megválaszolásában, valamint személyre szabott megoldást biztosítsak számukra a ZedStore biztonságos költöztetési és raktározási szolgáltatásával!

Bármilyen kérése, kérdése esetén örömmel állok rendelkezésére – kérem keressen bizalommal!

Telefonszám:             +36 70 944 3060
E-mail:                       zed@zedstore.hu

A ZedStore fiatalos és lendületes csapatában feladatom a számlázási
és pénzügyi teendők elvégzése.
Készséggel állok minden kedves Ügyfelünk rendelkezésére az ezzel kapcsolatos kérdések, kérések tekintetében!

Telefonszám:  +36 70 944 0016
E-mail: penzugy@zedstore.hu


OLÁHNÉ SZABÓ ÉVA
Számlázás és pénzügyek


BÓCZÉR BÁLINT
Raktározási szolgáltatás

//Ajánlatkérés

Kérj árajánlatot űrlapunk segítségével!

A ténylegesen elfoglalt hely alapján számítjuk ki a raktározás díját!
A borulásveszély figyelembevételével kb. 2 méter magasságig pakolunk, így az ingóságok kevesebb helyet foglalnak, hogy Te a lehető legkevesebbet fizesd.
Bármikor lehet csökkenteni és növelni az elfoglalt területet.
Ajánlatkérés
Töltsd ki ezt a néhány adatot, hogy a lehető leggyorsabban meg tudjuk adni a segítséget, amire szükséged van!
Teljes név*

Email cím*

Telefonszám*

Tárolandó kellékek

Tárolás kezdete *

Terület igény (m2)

Kérek autót a szállításhoz

Rakodók száma

Megjegyzés, egyéb kérés

A szállítási feltételeket elfogadom *

Adatvédelmi tájékoztatót elolvastam és elfogadom *

Ajánlatkérés küldése

//GYIK

Gyakori kérdések

A költözést hogyan kell lebonyolítani?
Ügyfélszolgálatunkkal telefonon tudsz egyeztetni a kiköltözés időpontjáról. A kért időben ott lesz a teherautó a munkatársainkkal. A felpakolást követően már visszük is az új helyre a bútoraidat.

A teherautó fogadó címre érkezését követően elvégezzük a lepakolást és a megbeszélt extra feladatokat. Minden bútordarabot a helyére teszünk, a szétszerelt bútorokat összeszereljük, az általunk csomagolt darabokat kicsomagoljuk. A keletkezett használt csomagoló anyagot elszállítjuk. Miután végrehajtottuk a költöztetést végigjárjuk veled a lakást és ellenőrizzük, hogy minden a helyén van-e.

Általában a mi feladatunk csak a szállítás, rakodás, és a bútorok, kényesebb tárgyak szét és összeszerelése, védőcsomagolása. A szervizünket kiegészíttetheted a dobozokba történő be és kicsomagolással, esetleg képek, lámpatestek, egyéb lakás kiegészítők le és felszerelésével.

Amennyiben kérdésed merülne fel, akkor kérjük, keresd Ügyfélszolgálatunkat, szívesen segítünk.


Mi történik a raktározás során?
A raktározás során a bútoraidat, dobozaidat a lehető legkisebb helyen egymásra halmozva, becsomagolva, letakarva tároljuk. Ezért a fontos, hogy a költözés elején a felpakoláskor megkezdése előtt ennek megfelelően készítsük elő bútoraidat.

Fontos tudnod, hogy a raktározás ideje alatt bármikor hozzáférhetsz a holmidhoz. Ha valamire szükséged lenne. Kérd munkatársaink segítségét a bútorhalmaz megbontásához a holmijaid biztonsága érdekében.

Hogyan zajlik az előkészítés?
A költöztetés előkészülete során felmérjük, vagy bemondás alapján meghatározzuk a költöztetendő mennyiséget. Egyeztetjük a csomagolással, egyéb extra kérésekkel kapcsolatos feladatokat.


Mi lesz az elszállítás és költöztetés menete?
A költözés napján a megrendelés szerint elvégezzük a becsomagolást vagy a felpakolást.

Teljes becsomagolás esetén mindent becsomagolunk, amit szeretnél. Minden tárgyhoz megvan a megfelelő méretű dobozunk. A csomagolás során ügyelünk a ruháid tisztaságára személyes tárgyaid épségére. A dobozokat feliratozzuk.

A dobozolást követően előkészítjük a bútorokat, szükség szerint szétszereljük azokat, gondoskodunk a megfelelő védőcsomagolásukról. A felpakolás során csomaglistát készítünk az átvett ingóságokról. Ezt követően a teherautó elindul a fogadó címre vagy a raktárunkba függően a munka jellegétől.

Hogyan zajlik a rakodás a raktárba?
A raktározás során a bútoraidat, dobozaidat a lehető legkisebb helyen egymásra halmozva, becsomagolva, letakarva tároljuk. Ezért a fontos, hogy a költözés elején a felpakoláskor megkezdése előtt ennek megfelelően készítsük elő bútoraidat.

Fontos tudnod, hogy a raktározás ideje alatt bármikor hozzáférhetsz a holmidhoz. Ha valamire szükséged lenne. Kérd munkatársaink segítségét a bútorhalmaz megbontásához a holmijaid biztonsága érdekében.

//Raktározás oldal tartalom:

Raktározás és tárolás
Köszönjük szépen, hogy felkereste web oldalunkat és érdeklődik raktározási szolgáltatásunk iránt,
bízunk benne, hogy tárolási problémájának megoldásában segíthetünk Önnek!

Raktárunk Budapest középpontjában helyezkedik el a 1106 Budapest, Porcelán utca 3-9. szám alatt.

Raktár kialakításunk során odafigyeltünk az elmúlt 10 évben felmerült Ügyfél igényekre, valamint a mindenre kiterjedő biztonságra:

földszinten elhelyezkedő raktár
magas belvilággal rendelkező tégla építésű épület
éjjel, nappal üzemelő 0-24 órás őrzés-védelem
infrasorompókkal ellátott raktárvédelem
külső és belső térfigyelő kamerarendszer
GSM modullal kiegészített riasztórendszer
vállalkozói vagyon és felelősségbiztosítás
rágcsálómentes raktárhelyiségek
tiszta, száraz, páramentes környezet
speciális tűzvédelemmel biztosított terület

Személyre szabott szolgáltatással igyekszünk Ügyfeleinknek megoldást nyújtani tárolási és raktározási problémájukra – ezért raktárainkban teljeskörű felelősségvállalás mellett – lehetőség van nm alapú elszámolás alapján raktározási szerződést kötni, továbbá a raktáron belül önálló raktárhelyiséget bérelni – de igény szerint önálló irodát és raktárt is tudunk biztosítani Ügyfeleink számára!

SZERETNÉD TÁRGYAIDAT RAKTÁROZNI? GONDOT JELENT A KÖLTÖZÉS?
Készséggel állunk rendelkezésedre, ha bármilyen kérdésed van a betárolt ingóságokkal kapcsolatban, amennyiben a raktárba szeretnél jönni, el kívánsz vinni, vagy be szeretnél hozni valamit. Időpont egyeztetés céljából kérem keress bizalommal elérhetőségeim valamelyikén!

HÍVJ MINKET!
A raktározási és tárolási szolgáltatási területeink:

bútortárolás
irat raktározás
gumi és kerék tárolás
irodai, háztartási és egyéb eszközök raktározása
speciális raktározási igények megoldása
szakszerű kerékpár és sportszer tárolás
átmeneti készlet raktározás
raklapos tárolás
végrehajtói és felszámolói vagyonmegőrzés
felelős őrzői tárolás
raktár bérbeadás
iroda bérbeadás

A ZEDSTORE raktárakban a legfontosabb a biztonság, a személyre szabott szolgáltatás és Ügyfeleink nyugalma, hogy a Ránk bízott értékeiket minőségében, mennyiségében és állagában megőrizzük!

A teljeskörű felelősségvállalás biztosítása céljából nem tárolunk és raktározunk konténer raktárban, szuterén helyiségekben és könnyű szerkezetes épületben sem!

Fentiekben azért írtam le részletesen, hogy mi mindenre figyelünk annak érdekében, hogy a raktározási szolgáltatást maximális biztonsággal tudjuk szolgáltatni Ügyfeleinknek – ezért is büszkélkedhetünk több ezer elégedett Ügyféllel, az elmúlt több mint 10 év során, melyet méltán alátámasztanak a Google és Facebook oldalakon olvasható vélemények, melyeket Ügyfeleink írtak rólunk!

RAKTÁROZÁS
Havi raktározási díj
0 – 20 m²	3.500 Ft/m² / hónap
21-50 m² 	3.400 Ft / nm / hónap
51 – ….. nm	3 300 Ft/m² / hónap
HETI DÍJ
2.000 Ft / nm / hét
NAPI DÍJ
500 Ft / nm / nap
HATÁROZOTT IDŐTARTAM KEDVEZMÉNY
3 hónap 3 %
6 hónap 5 %
12 hónap 10 %
Áraink az ÁFA összegét nem tartalmazzák!

Hívj fel, beszéljük meg a részleteket akár most!


// Raktárbérlés oldal tartalom:
Raktárbérlés
Amikor a raktárbérlés igénye felmerül
Track Product
A raktárbérlés döntő fontosságú lehet számos élethelyzetben és vállalkozási szükségletben. A raktárbérlés szükségessé válhat költözés, otthoni vagy irodai felújítás, szezonális tárgyak tárolása vagy akár egy vállalkozás átmeneti vagy hosszú távú tárolási szükségleteinek kielégítése esetén.

Szolgáltatásaink tökéletes megoldást nyújtanak azok számára, akik megbízható, biztonságos és rugalmas tárolási lehetőségeket keresnek. A raktárbérlés nem csupán a tárgyak elhelyezéséről szól; ez egy átfogó szolgáltatás, amely magában foglalja a tárolt tárgyak védelmét, megőrzését és bármikor történő hozzáférhetőségét.

Szolgáltatásainak jellemzői
Cégünk raktárai földszinten helyezkednek el, magas belvilágú, tégla építésű épületekben, amelyek éjjel-nappal, 0-24 órás őrzés-védelemmel vannak ellátva. Az infrasorompókkal felszerelt raktárvédelem, a külső és belső térfigyelő kamerarendszerek, valamint a GSM modullal kiegészített riasztórendszer a legmagasabb biztonsági szintet garantálja. Emellett a vállalkozói vagyon- és felelősségbiztosítás, a rágcsálómentes raktárhelyiségek, valamint a tiszta, száraz és páramentes környezet biztosítja, hogy minden tárolt tárgy a lehető legjobb állapotban maradjon. A tűzvédelemmel biztosított terület tovább növeli a biztonságot, megvédve a tárolt értékeket a tűz okozta károktól.


SZERETNÉD TÁRGYAIDAT RAKTÁROZNI? GONDOT JELENT A KÖLTÖZÉS?
Készséggel állunk rendelkezésedre, ha bármilyen kérdésed van a betárolt ingóságokkal kapcsolatban, amennyiben a raktárba szeretnél jönni, el kívánsz vinni, vagy be szeretnél hozni valamit. Időpont egyeztetés céljából kérem keress bizalommal elérhetőségeim valamelyikén!

HÍVJ MINKET!
Széleskörű lehetőségeket biztosítunk

Szolgáltatásaink magukban foglalják a bútortárolást, irat raktározást, gumi és kerék tárolást, valamint irodai, háztartási és egyéb eszközök raktározását. Speciális raktározási igények megoldására is készen állunk, legyen szó szakszerű kerékpár és sportszer tárolásról, átmeneti készletraktározásról, raklapos tárolásról, végrehajtói és felszámolói vagyonmegőrzésről, felelős őrzői tárolásról, raktár- és iroda bérbeadásról. Mindezek a szolgáltatások biztosítják, hogy ügyfeleink minden tárolási igényét kielégíthessük, legyen szó akár rövid, akár hosszú távú bérlésről.

Miért a cégünk a legjobb választás? Milyen előnyöket biztosítunk?
Raktárbérlés szolgáltatásunk választása nem csak a biztonság és a rugalmasság miatt előnyös. Ügyfeleink számára a békét és nyugalmat is biztosítjuk, tudva, hogy értékeiket a legmagasabb színvonalon őrizzük. A ténylegesen elfoglalt hely alapján számított díjszabásunkkal ügyfeleink csak a szükséges területért fizetnek, így a raktárbérlés költséghatékony megoldás mindenki számára. A tárolási tér bővítése vagy csökkentése egyszerűen, ügyféligényeknek megfelelően történik, így biztosítva a legnagyobb rugalmasságot. Nézzük az előnyöket:

Biztonság és védelem: Éjjel-nappali őrzés-védelem, infrasorompókkal ellátott raktárvédelem, külső és belső térfigyelő kamerarendszer, valamint tűzvédelem.
Rugalmas tárolási lehetőségek: Kínálatunk a kis alapterületektől az akár 100-1000 négyzetméter felettiekig terjed, lehetőséget biztosítva a tárolási tér bővítésére vagy csökkentésére az igényeknek megfelelően.

Könnyű hozzáférés: Ügyfeleink raktárnyitvatartási időn belül bármikor hozzáférhetnek tárolt tárgyaikhoz, biztosítva a maximális kényelmet és rugalmasságot.
Teljeskörű szolgáltatás: A raktárbérlés mellett kiegészítő szolgáltatásokat is kínálunk, mint például csomagolás, szállítás, és a tárgyak szakszerű elhelyezése, hogy a tárolási folyamat minél zökkenőmentesebb legyen.
Hogyan működik nálunk a raktárbérlés?

A raktárbérlés folyamata nálunk az ügyfelek igényeire szabott. Első lépésként egyeztetünk az ügyféllel a költöztetendő mennyiségről és a tárolási szükségletekről. Ezt követően kiválasztjuk a legmegfelelőbb raktárhelyiséget, figyelembe véve a tárolandó tárgyak típusát és méretét. A tárolási díj a ténylegesen elfoglalt hely alapján kerül kiszámításra, biztosítva, hogy ügyfeleink csak a szükséges területért fizessenek.

A mi olvasatunkban tehát ez nemcsak egy szolgáltatás, hanem egy megoldás, amely segít ügyfeleinknek a mindennapi élet és üzleti kihívásaik kezelésében. Válassz minket, és élvezd a biztonságos, rugalmas és megbízható raktárbérlés lehetőségét.


//Raktár oldal tartalom:
Raktár
Miért fontos a raktár az életünkben?
Track Product
A “raktár” kifejezés hallatán sokan csupán egy tárolóhelyre gondolnak, de valójában sokkal többről van szó. Egy raktár nélkülözhetetlen lehet abban, hogy rendet teremtsünk életünkben, főleg olyan időszakokban, amikor változásokon megyünk keresztül. Legyen szó költözésről, otthoni átalakításról vagy akár a szezonális sporteszközök elhelyezéséről, az általunk biztosított valamennyi raktár terület biztosítja azt a rugalmasságot és biztonságot, amelyre szükségünk van.

A költözés különösen stresszes időszak lehet, amikor rájövünk, mennyi mindent halmoztunk fel az évek során. Az általunk biztosított raktár igénybevétele segít ezt az átmeneti időszakot gördülékenyebbé tenni. A raktározás ideje alatt biztosított hozzáférés lehetővé teszi, hogy bármikor szükség esetén hozzáférhessünk tárgyainkhoz, csökkentve ezzel a stresszt és bizonytalanságot.

A raktár, amely személyre szabott megoldást jelenthet mindenkinek
Cégünk a legkisebb igénytől kezdve a nagyobb négyzetméter feletti tárolási szükségletekig minden ügyfél számára kínál megoldást. Egyedi raktár szolgáltatásaink között szerepel a bútortárolás, ami különösen hasznos lehet költözéskor, felújításkor vagy akár hosszabb távollét esetén. Emellett a gumi és kerék tárolása, valamint a szakszerű kerékpár és sportszer tárolása is rendelkezésre áll, biztosítva, hogy értékes eszközeid megfelelő körülmények között pihenhessenek, amikor éppen nincsen rájuk szükséged.

Nem csupán a nagyobb méretű tárgyak, mint a bútorok vagy sporteszközök kapnak helyet nálunk. Teljes körű raktár megoldást kínálunk az irodai eszközök, háztartási cikkek és minden egyéb, a mindennapok során elengedhetetlen tárgyak tárolására is. Ezek az eszközök és tárgyak ugyan kisebbek lehetnek méretükben, de nem kevésbé fontosak a mindennapi életünk során. Ezért különös figyelmet fordítunk arra, hogy tárolási megoldásaink rugalmasak és személyre szabottak legyenek, megkönnyítve ügyfeleink számára az otthoni és irodai tér optimalizálását.


Raktár az irodai és háztartási tárgyak tárolására
Az irodai eszközök, mint például nyomtatók, számítógépek, és dokumentumok, valamint a háztartási cikkek, mint konyhai eszközök vagy szezonális dekorációk, különleges figyelmet igényelnek. Szolgáltatásunkkal biztosítjuk, hogy ezek a tárgyak megfelelő körülmények között, rendezetten és biztonságban tárolódjanak. Tárolási megoldásaink lehetővé teszik, hogy minden egyes tárgyat a legoptimálisabban használjuk ki a rendelkezésre álló teret, miközben könnyű hozzáférést biztosítunk azokhoz, amikor csak szükség van rájuk.

Az irattárolás kiemelt fontossága
Az irattárolás különösen fontos lehet vállalkozások számára, ahol az archivált dokumentumok, szerződések, és üzleti dokumentáció biztonságos, de könnyen hozzáférhető helyen történő elhelyezése kulcsfontosságú. Raktár megoldásaink nemcsak a fizikai biztonságot garantálják, hanem a dokumentumok állapotának megőrzését is, mint például a páramentes, tiszta környezetet, amely megóvja a papírokat a nedvességtől és egyéb károsodástól. Az iratok rendszerezett tárolása nemcsak a napi működést könnyíti meg, hanem hosszú távon is megkönnyíti az információk megtalálását és azok hatékony kezelését.

E két terület kifejtése hangsúlyozza, hogy a cégünk nemcsak a nagyobb tárgyak tárolásában nyújt kiváló megoldásokat, hanem a napi életünk során használt kisebb eszközök és fontos dokumentumok számára is gondoskodik a legmegfelelőbb tárolási körülmények biztosításáról. Az ügyfelek így biztosak lehetnek abban, hogy értékeik minden szempontból jó kezekben vannak, legyen szó bármilyen tárolási igényről.

SZERETNÉD TÁRGYAIDAT RAKTÁROZNI? GONDOT JELENT A KÖLTÖZÉS?
Készséggel állunk rendelkezésedre, ha bármilyen kérdésed van a betárolt ingóságokkal kapcsolatban, amennyiben a raktárba szeretnél jönni, el kívánsz vinni, vagy be szeretnél hozni valamit. Időpont egyeztetés céljából kérem keress bizalommal elérhetőségeim valamelyikén!

HÍVJ MINKET!
Biztonság és elérhetőség. Ezt tudjuk garantálni!

Biztonság és a hozzáférhetőség. Ez az általunk biztosított raktár szolgáltatásnak a két alappillére. A földszinti elhelyezkedésű, magas belvilágú téglaépületek nemcsak stabil és megbízható tárolási környezetet biztosítanak, hanem az éjjel-nappali őrzés-védelemmel, infrasorompókkal, térfigyelő kamerákkal és GSM riasztórendszerrel fokozott biztonságot is kínálnak. Emellett a tűzvédelem, a rágcsálómentes környezet és a páramentes tárolóhelyiségek garantálják, hogy minden tárgyad épségben és a lehető legjobb állapotban maradjon.


//Raktározás oldal tartalom:
Raktározás
Fedezd fel az általunk biztosított minden igényt kielégítő raktározás megoldásokat, legyen az bútor, iratok vagy speciális tárgyak.

MIÉRT FONTOS IGÉNY A RAKTÁROZÁS?
Track Product
A raktározás elengedhetetlen része lehet mindennapjainknak különböző élethelyzetekben. Mi tisztában vagyunk azzal, hogy ügyfeleink számos okból kényszerülhetnek tárolási megoldások után nézni. Legyen szó költözésről, otthoni vagy irodai felújításról, szezonális tárgyak tárolásáról vagy akár egy vállalkozás átmeneti raktározási szükségleteiről, célunk, hogy megoldást nyújtsunk és megkönnyítsük az életüket ezekben az időszakokban.

A RAKTÁROZÁS IGÉNYÉNEK FELMERÜLÉSE
- Bútortárolás: Amikor otthoni felújítás vagy költözés miatt ideiglenes helyre van szükség a bútoroknak.
- Iratok tárolása: Vállalkozások számára létfontosságú lehet a fontos dokumentumok biztonságos, de könnyen hozzáférhető helyen való tárolása.
- Gumi és kerék tárolás: A szezonális váltás során a nem használt abroncsok számára ideális tárolási lehetőség.
- Irodai, háztartási és egyéb eszközök biztonságos elhelyezése: Kisebb-nagyobb tárgyak, eszközök rendezett és biztonságos tárolása.
- Speciális igények megoldása: Különleges, egyedi tárolási igények, mint például művészeti alkotások vagy antik bútorok biztonságos tárolása.
- Szakszerű kerékpár és sportszer tárolás: Sporteszközök évszakonkénti vagy hosszabb távú tárolása.
- Átmeneti készletek tárolása: Vállalkozások számára különösen fontos lehet, amikor a készlet átmenetileg megnő, vagy új termékek tárolására van szükség.
- Raklapos tárolás: Nagyobb mennyiségű áru ideiglenes vagy hosszabb távú tárolása.
- Végrehajtói és felszámolói vagyonmegőrzés: Jogilag előírt tárolási követelmények teljesítése.
- Felelős őrzés: Bizonyos tárgyak vagy dokumentumok jogilag szabályozott tárolása.
- Raktár és iroda bérbeadás: Vállalkozások számára ideális, amikor további területre van szükségük tevékenységük bővítéséhez.

Cargo Shipping
Ezek a szolgáltatások bemutatják, hogy a raktározás sokkal több, mint csupán "tárolás". Ez egy összetett szolgáltatás, amely képes alkalmazkodni az élet változásaihoz és kihívásaihoz, biztosítva, hogy értékeink biztonságban és rendszerezetten maradjanak, amíg ismét szükségünk lesz rájuk.

SZERETNÉD TÁRGYAIDAT RAKTÁROZNI? GONDOT JELENT A KÖLTÖZÉS?
Készséggel állunk rendelkezésedre, ha bármilyen kérdésed van a betárolt ingóságokkal kapcsolatban, amennyiben a raktárba szeretnél jönni, el kívánsz vinni, vagy be szeretnél hozni valamit. Időpont egyeztetés céljából kérem keress bizalommal elérhetőségeim valamelyikén!

HÍVJ MINKET!
A RAKTÁROZÁS FOLYAMATA

Amikor ügyfeleink hozzánk fordulnak, először is egyeztetünk velük az ideális időpontról és a költöztetés részleteiről. A szállító jármű érkezése után elkezdődik az ingóságok raktárba helyezése, ahol minden egyes tárgyról részletes leltárlistát készítünk. A tárolt értékek végül speciális takarófóliával és név címkével lesznek ellátva a maximális biztonság érdekében. Raktáraink Budapest középpontjában, könnyen megközelíthető helyen Kőbányán találhatók, és ügyfeleink bármikor dönthetnek arról, hogy növelik vagy csökkentik az általuk elfoglalt terület nagyságát, melynek díját az elfoglalt hely nagysága határozza meg.

A RAKTÁROZÁS IGÉNYÉNEK FELMERÜLÉSE
Mottónk: Biztonság és nyugalom. Raktározás szolgáltatásainak középpontjában a biztonság, a személyre szabott szolgáltatás és ügyfeleink nyugalma áll. Biztosítjuk, hogy a raktározott tárgyak rágcsálóktól és kártevőktől mentes környezetben kerüljenek megőrzésre, valamint a borulásveszély figyelembevételével pakoljuk az ingóságokat, optimalizálva ezzel a tárolt területet. A tárolási díj magában foglalja a vagyonbiztosítást is, ami további biztonságot nyújt ügyfeleink számára.

Cégünk több évtizedes tapasztalattal rendelkezik a raktározás területén, és büszkén mondhatjuk, hogy ez idő alatt több ezer elégedett ügyfélnek szolgáltattunk. Szolgáltatásainkat nem csak a fizikai biztonság, hanem a teljeskörű felelősségvállalás is jellemzi, amelyet a Google és Facebook oldalainkon olvasható pozitív vélemények is alátámasztanak. Elkötelezettek vagyunk amellett, hogy raktározási szolgáltatásainkkal megkönnyítsük ügyfeleink életét, biztosítva számukra a nyugalmat és a biztonságot, amire szükségük van.


Válassz minket, ha raktározásra van szükséged, és tapasztald meg az igazi nyugalmat és biztonságot, amit csak egy megbízható raktározással foglalkozó vállalkozás tud nyújtani.

// Elismerések:
Ide szeretném, ha be tudnád tölteni az aktuális Google elismeréseket:

// Footer:
Cím: 1106 Budapest, Porcelán utca 3-9.
Adószám: 14535536-2-42
Cégjegyzékszám: 01-09-194005