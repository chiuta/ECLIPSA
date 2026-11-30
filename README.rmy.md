# ECLIPSA — o ćher ko ćhamutro vaj ko ćhonutro eclipsa

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.3 · **Applesko update:** 2026-11-22

**Statuso:** stabili · **Offline:** pherdo (bi retake mangimata)

Čhibă le interfaţakă: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh aplikaţia ando jekh file, savi arakhel ko savo astrologikano ćher anglo nasalipe peske perel jekh eclipsa (212 eclipse 2024–2070), pe bază le datenge tire bijanimaske.

**Live:** https://chiuta.github.io/ECLIPSA/

![Screenshot](screenshot.en.png)

## So si

Lokalo astronomikano arithmetika (o Ćhamutro, o Ćhonutro, o ascendento, o MC, o ćhera) thaj simbolikane vorbe vaś sa o ćher. **E astrologia naj le ni jekh sikavimos štiinţifiko**: o tălmăćimata si gândipe/hohavipe, na prorokimata thaj na sfaturi medikale, finanţiale vaj legale.

## Šajipena

- Sistemurĭ le ćherengere pe save si vorba: kuću semnuri (sar si majbut), ćhera barabar, Placidus. Bi o ceas le bijanimaske: o ćhamutrano harta (kuću semnuri).
- Aproximativo ceas (jekh interval, ĺi vaj prekal o miźlocos le rătjakoro): sikavel sa o ćhera so šaj te si.
- E lista le eclipsengiri si controlimi le katalogoha NASA (datume thaj tipuri: 106 ćhamutrane + 106 ćhonutrane, sa si jekhe); šaj te kerel pes jekh eclipsa pesko.
- SVG ćakro, kopiimos/descărcimos le rezultatosko, RO/EN.
- „O averimata eclipse ando ćhera tire": pala kalkulimos, jekh tabela so šaj te phandel thaj te putrel pes le 12 averimata eclipsenca (pala e data de aźi, andal e lista NASA so si ando aplikaţia) thaj o ćher le bijanimaske ando savo perel sa jekh, le jekhe datenca le bijanimaske thaj le jekhe sistemoha le ćherengo (vaś o aproximativo ceas lel pes o miźlocos le intervalosko, jekha notaha; bi ceas, o ćhamutrano harta).
- Sugestia le fusosko ceas andal e IANA baza le browserosko (istorikano ceas de vară); o than pherel pes korkoro kana alosares e data, o ceas vaj o foro thaj ačhel te šaj te lel pes ande (jekh valoare ćhindi le vastenca na mai ćhinel pes opral); o buton „Sugerează…" kalkulil les palpale kana kames.

## Neve šajipena (1.1.0)

Jekh panel so šaj te phandel thaj te putrel pes „Sasti eclipsa le 2 avgust 2027 — ko than tiro", telal o rezultate (jekh cikno versia la kaka andar Eclipsa-2027), kalkulimi lokalo le `FFF.ephem`:

- **Lokale circumstanţe:** o kontaktura C1, C2, maksimumo, C3, C4 (UTC thaj lokalo ceas kana si džanglo o fusoso), e mărimea, o obscuraţia, o drom le sasti fazako thaj le partikulaćako, o ūndzimos/azimutos le Ćhamutresko, e pozicia pe lăngă e bandă le sasti fazako. O than: jekh rodimos ande lista le forurengiri la aplikaţiakiri (Rumănia thaj forurĭ andar sa e lumea), koordinate `lat, lon`, o buton „Chiđ o than andar e formă" (e latitudine/longitudine pherde dej) vaj GPS.
- **GPS jekha vakardi duj-pașimaski ačhipaske** (ačhipen ande pagina, pala jekh korkoro rodimos); ništ na ćhuvel pes ni na bićhalel pes.
- **Numărătoare palal** ko aver kontakto thaj jekh buton „Repetiţia" (simulimo ceas, počinil 30 s angla C2/maksimumo).
- **Export `.ics`** (jekh event C1–C4 thaj, vaś e sasti fază, C2–C3; alarme ko kamlo).
- **Lista le controloskiri vaś bišukar dikhipe** (le progresoha; na ćhuvel pes).
- **Simplo harta le bandakiri:** jekh SVG le decimimo conturosa andar Natural Earth (ćhera thaj granice) (≈ 14 KB, public domain), e banda le sasti fazako thaj e centrali linia kalkulime le `FFF.ephem`, o punkto le globalo maksimumosko thaj o than tiro. Naj interaktivo harta thaj naj la fondo andar tile; o contur si groso (decimimo) thaj na mudarel te arakhes jekh exakto than.
- O interfaţa si le 8 čhibenca (RO, EN, FR, IT, ES, PT, DE, HU), alome andar o selector le čhibako. E lunge tekstura le tălmăćimaske ačhen RO/EN (ando avera čhiba sikavel pes e englezika). E traducţie fr/it/es/pt/de/hu si **automatike thaj na controlime le manušenca so vorbin lengi čhib sar dej-čhib**.

## Ghid le lolako

1. Pher e data thaj (ko kamlo) o ceas le bijanimaske; alo o foro vaj e koordinate.
2. Dab „Sugerează fusul orar" (šaj te ćhines les le vastenca).
3. Alo o sistemo le ćherengo thaj e eclipsa.
4. Dab „Calculează".

## Privatnost thaj reţa

- Na lel ni storage, ni cookie, ni konturi; ni jekh avri hosto (CSP `connect-src 'none'`). O dată ni kana na džan avri andar o aparato.
- Permisiuni: ni jekh ko počinimos; o than numa kana si rodimo vakardes, pala ačhipen ande pagina.

- 1.1.0: **e geolokaţia** lel pes numa te dabes „Use my location (GPS)" thaj te ačhes ande pagina. O export `.ics` descărcil pes lokalo prekal jekh `Blob`. Naj neve retake rodimata. O `fff-kit` (`core`, `label`, `bundle`, `ephem`) ćhuvel o buton le transparenţakoro; e aplikaţia ništ na ćhinel ando storage (0 ćhavi ko počinimos).
## Limite thaj avertismenturĭ

- Preciziunea, **mesurimi** pe 500 datume ando 1900–2050 le JPL DE421 (aparento ekliptikano longitudo): o Ćhamutro maj mesto 0,4′, max. 1,1′ (≈0,02°); o Ćhonutro maj mesto 4,7′, percentila 95 11,4′, max. 19,6′ (≈0,33°). O ascendento thaj o ćhera (600 datume thaj thana, latitudo ≤ 65°, le jekhe nezavisimo geometrikano definiţiaha le aparento sideralo ceasosa thaj le beršutne obliquităţasa, IAU 2006/2000A): ascendento maj mesto 0,20′, p95 0,41′, max. 2,05′ (≈0,03°); MC max. 0,31′; e Placidus kuspide maj mesto 0,18′, max. 0,81′; o jekh ćher ande 600/600 kazurĭ (Placidus, barabar, kuću semnuri). O ceasuri le eclipsengere si rotunjime ko minuto (±2 min, bi praktikano efekto).
- O Placidus naj definimo opral ~66° latitudo (e aplikaţia na primil); opral 89,5° naj ascendento.
- Fusoso ceas: controlin les le vastenca angla ~1970 thaj ko źi kana ćhinel pes o ceas; data le bijanimaske ≥ 1900.
- E astrologia naj la štiinţifiko temelo.

- **Neve šajipena, čače limite.** Sar ande Eclipsa-2027: e kontaktura kalkulin pes vaś o nivelo le moreske (jekhipen le referinţa DE421: ≈ 1 s ko maksimumo, ≤ 3 s ko kontaktura ko 10 thana; ΔT ≈ ±1 s na si sigurno ando 2027), bi relief thaj bi o profilo le ćhonutrane ćhinakoro; o drom le sasti fazako ko ćhoro le bandakoro si zorales senzitivo. E numărătoare palal lel o ceas le aparatosko. Naj instrumento vaś bezeksitipe thaj na del medikale sfaturi; e filtrurĭ ISO 12312-2 ačhen obligatorii.
- O astrologikano kalkulimos so sas (o ćhera, o eclipse NASA 2024–2070) **na** sas ćhuvdo ande thana le `FFF.ephem` thaj na sas ćhindo; o neva panel si nezavisimo lestar. E lista le forurengiri na ćhuvel o thana pe drom le sasti fazako ande Afrika (Luxor, Cádiz): ćhuv e koordinate.
## Mesurimi preciziunea le astrologikane motoreskiri (2026-10-27)

O purano vakeripen „preciziunea ko ordin 0,01–0,1°" na sas thodo pe jekh mesurimos thaj sas ćhuvdo ande lako than. Metoda: e funkţie la aplikaţiakiri korkori `sunLongitude` thaj `moonLongitude` (redusime formule Meeus / Astronomical Almanac) sas pustime ando headless Chromium pe 500 pseudo-întâmplătoare datume maškar o 1900 thaj o 2050 (fiksno seed) thaj sas hramime le aparento geocentrikano ekliptikano longitudoha le datako, kalkulimo andar JPL DE421 (`jplephem` + o paketo `de421`; ceas le ćhandostar, aberaţia, precesia-nutaţia IAU 2006/2000A; ΔT andar Skyfield). Rezultato (absolutno ghešo, arcminute): **o Ćhamutro** maj mesto 0,44′, percentila 95 0,86′, max. 1,06′ (≈0,02°); **o Ćhonutro** maj mesto 4,7′, percentila 95 11,4′, max. 19,6′ (≈0,33°). **Ascendento, MC thaj o ćhera (ćhuvdo 2026-10-27, 2.0.2):** e korkori `obliquity`, `gmst`, `ascMC`, `placidusCusps`, `equalHouse` thaj `wholeSignHouse` la aplikaţiakiri sas pustime pe 600 pseudo-întâmplătoare datume (1900–2050, fiksno seed) thaj thana (longitudo −180…180°, latitudo −65…65°) thaj sas hramime jekha nezavisimo referinţaha: aparento sideralo ceas thaj beršutni obliquitate andar ERFA (IAU 2006/2000A; ΔT andar Skyfield) thaj e *geometrikano definiţia* vaś sa punkto, rezolvime numerikanes (ascendento = o punkto le ekliptikako ko estikano orizonto; Placidus kuspide = o punkturĭ le ekliptikake so lengo ceasosko ungro si 1/3 vaj 2/3 lengere semi-arkosko), na e formula phandli so lel la aplikaţia. Rezultato (arcminute): ascendento maj mesto 0,20′, percentila 95 0,41′, max. 2,05′ (≈0,03°; max. 0,47′ telal 45° latitudo, 0,94′ ko 45–60°, 2,05′ ko 60–65°); MC max. 0,31′; Placidus kuspide maj mesto 0,18′, max. 0,81′; vaś pseudo-întâmplătoare longitude o numero le ćherosko sas o jekh ande 600/600 kazurĭ vaś Placidus, ćhera barabar thaj kuću semnuri (aver ćher ćhinel pes numa kana jekh longitudo si ande cikne arcminute le kuspidatar). O ačhipen si le nutaţiakere ordinosko (e aplikaţia lel o mesto sideralo ceas thaj o mesto obliquitate). Šaj te repetil pes: `tests/precizie-ascendent.test.mjs` pustil palpale e aplikaţia pe o referinţa ćhuvdi `tests/data/asc-ref.json`; ando `tools/` si o generatoro (Python: `pyerfa`, `skyfield`, `numpy`). Kava mesurinel o jekhipen la standardo definiţiaha le ungrengiri, na ni jekha anume astrologikani programa, thaj e granice le ćherengere ćhinen pes le sistemostar so si alome. NASA JPL Horizons na sas dikhlo andar o mediu ćhuvdo ande buti, vaj sas ćhuvdo o DE421 korkoro (e efemeride pala Horizons). E cifre le ceasoske le eclipsengere (≈3 s pe DE421) si kala so si dej dokumentime ando aplikaţia.

## Istoria / Changelog

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: zonele vaś o ćhivipen le angustenca thaj minimalo mărime le tekstosko.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 le 600 000 iteraţienca, protekţia anti-clickjacking.

### 1.3.2 — 2026-10-22
- Radio butoane thaj checkbox le 24 px; o cikno tekst sas barardo ko 12 px.

### 1.2.0 — 2026-10-19
- Nevo: „↗ TerRa" — vaś e ćhamutrane eclipse, jekh link ka TerRa (2D harta) ando moment le maksimumosko, le ćhonutrane chajaha pe globo; na ćhuvel o than le bijanimaske. Ando panel „Eclipsa ko than tiro — 2027": o jekh link, ko lokalo maksimumo, le alosardo than (rotunjimo ko ~1 km) sar „Moro than".

### 1.1.0 — 2026-10-14
- Nevo: o panel „Eclipsa le 2 avgust 2027 ko than tiro" (lokale circumstanţe, numărătoare palal + repetiţia, export `.ics`, lista le controloskiri, simplo SVG harta le bandakiri, GPS duj-pașimaski ačhipaske); ciklo le čhibengo RO/EN/HU/DE vaś e neve šajipena; `FFF.ephem` thaj `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (91 controle). Paruvimos angla/pala ko 1280×800: e počinimaski pagina na parudyas dikhimasa (0 pixelurĭ le diferenţaha opral o prag; o panel si phandlo sar si), vaj o screenshot na paruvdyas.

- 1.0.0 — 2026-10-12: e versia thaj e data le applesko update sikavel pes ando aplikaţia
- Runda 7: o fusoso ceas na ačhel mai phuro dži kana dabes o buton le sugestiakoro: pherel pes korkoro (andar e IANA baza) kana paruvel pes e data/o ceas/o foro, dži kana na sas hramime le vastenca.
- Ćhuvdo o tabela „O averimata eclipse ando ćhera tire" (RO/EN); CSP: `script-src` pala SHA-256 hash, bi `'unsafe-inline'`.
- Autocontrolo le motoreskoro (11.10.2026, lokalo kalkulimos, na avri efemeride): o Ćhamutro kalkulimo vaś e eclipse le 8.04.2024, 2.10.2024 thaj 2.08.2027 perel ko ~19°24′ Berbeč, ~10°04′ Vaga, ~9°55′ Lav, jekhe le semnoha thaj le gradoha ande save si džanglo kala eclipse; o controlo avri efemeridenca ačhel nerezolvimo.
- E forma thaj o rezultate si phandle ande `<main>` (landmark vaś o accessibilitate); axe-core: 0 violaţie ko 1280 thaj 360 px.
- E eclipsa sar si ando lista si alosardi dinamikanes (e maj neva eclipsa palal pe data de aźi); e lista le 212 NASA eclipsengiri na sas paruvdi.
- Nerezolvimo: o rezultato le referinţakoro (ćher V vaś e eclipsa le 2 oktombro 2024) na sas šaj te controlil pes palpale nezavisimo, ke o mediu le butjakoro naj avri efemeride.

## Testurĭ

`node tests/fff-r8.test.mjs` (Playwright andar `/opt/node-tools`, lokalo Chromium, reţa phandli; `tests/_lib.mjs` si le helperi so si le sa le testenge). E valori le referinţakere si ando `tests/ref-c3a.json`: e lokale circumstanţe vaś 10 thana le referinţakere (kontaktura C1–C4, durata, obscuraţia, ūndzimos le Ćhamutresko; JPL DE421, andar `fff-kit/test/ref`), o ceasurĭ le ćhandipaske/lungipaske/transitosko (Ćhamutro, Ćhonutro; 5 thana × 4 datume), 56 momente le fazengere thaj 54 pozicie alt/az, kalkulime nezavisimo le **pyephem 4.2.1** (ćhuvdo numa offline te kerel o numere; naj kotor la aplikaţiakoro). Sa o test si le peskero prag ćhindo ando kodo; o test le accessibilitatesko (axe-core, `bypassCSP`) pustil pes ande putrde dialoge/paneluri, ko 1280×800 thaj 360×740.

## Pustipen lokalo / offline

Descarcin `index.html` thaj putr les ando browser.

## Licenţa

MIT — dikh o file LICENSE. Aver manušengere: o contur le kontinentengoro ando neva panel avel andar Natural Earth (public domain), decimimo; `FFF.ephem` thaj `fff-kit` si o kodo le autorosko.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Sumaro

Offline aplikaţia ando jekh file so arakhel ko savo bijanimasko ćher (kuću semnuri, barabar vaj Placidus) perel jekh ćhamutrani/ćhonutrani eclipsa, vaś 212 eclipse 2024–2070 (controlime le NASA katalogenca). Lokalo kalkulimos, bi storage vaj reţa. E astrologia naj la štiinţifiko sikavimos; e tălmăćimata si simbolikane.
