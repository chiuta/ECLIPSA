# ECLIPSA — shtëpia juaj në eklipsin diellor ose hënor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Gjendja:** e qëndrueshme · **Pa rrjet:** plotësisht (pa kërkesa në rrjet)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Aplikacion me një skedar të vetëm që gjen në cilën shtëpi natale astrologjike bie një eklips (212 eklipse 2024–2070), duke u nisur nga të dhënat tuaja të lindjes.

**Drejtpërdrejt:** https://chiuta.github.io/ECLIPSA/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Llogaritje astronomike lokale (Dielli, Hëna, ascendenti, MC, shtëpitë) plus tekste simbolike për çdo shtëpi. **Astrologjia nuk ka vlerësim shkencor**: interpretimet janë reflektim/argëtim, jo parashikime dhe jo këshilla mjekësore, financiare ose juridike.

## Funksionet

- Sisteme shtëpish të deklaruara: shenja të plota (parazgjedhja), shtëpi të barabarta, Placidus. Pa orën e lindjes: hartë diellore (shenja të plota).
- Ora e përafërt (një interval, përfshirë përtej mesnatës): tregon të gjitha shtëpitë e mundshme.
- Lista e eklipseve është kontrolluar me katalogun e NASA-s (datat dhe llojet: 106 diellore + 106 hënore, të gjitha përputhen); është i mundur një eklips i personalizuar.
- Rrota SVG, kopjimi/shkarkimi i rezultatit, RO/EN.
- „Eklipset e ardhshme në shtëpitë tuaja“: pas llogaritjes, një tabelë e palosshme me 12 eklipsat e radhës (pas datës së sotme, nga lista e përfshirë e NASA-s) dhe shtëpinë natale ku bie secili, me të njëjtat të dhëna lindjeje dhe të njëjtin sistem shtëpish (për orën e përafërt përdoret pika e mesit e intervalit, me shënim; pa orë, harta diellore).
- Sugjerimi i brezit orar nga baza e të dhënave IANA e shfletuesit (ora verore historike); fusha plotësohet vetë kur zgjidhni datën, orën ose qytetin dhe mbetet e redaktueshme (vlera e shkruar me dorë nuk mbishkruhet më); butoni „Sugjero…“ e rillogarit në çdo kohë.

## Funksione të reja (1.1.0)

Një panel i palosshëm „Eklipsi i plotë i 2 gushtit 2027 — në vendndodhjen tuaj“, nën rezultate (një version i vogël i atij në Eclipsa-2027), i llogaritur lokalisht me `FFF.ephem`:

- **Rrethanat lokale:** kontaktet C1, C2, maksimumi, C3, C4 (UTC dhe ora vendore kur brezi orar është i njohur), magnituda, errësimi, kohëzgjatja e plotësisë dhe e fazës së pjesshme, lartësia/azimuti i Diellit, pozicioni në raport me brezin e plotësisë. Vendndodhja: një kërkim në listën e qyteteve të aplikacionit (Rumania dhe qytete në mbarë botën), koordinata `lat, lon`, butoni „Përdor vendin nga formulari“ (gjerësia/gjatësia gjeografike të plotësuara tashmë) ose GPS.
- **GPS me pëlqim të shprehur në dy hapa** (konfirmim në faqe, pastaj një kërkesë e vetme); asgjë nuk ruhet dhe nuk dërgohet.
- **Numërim mbrapsht** deri te kontakti i radhës dhe një buton „Provë“ (orë e simuluar, nis 30 s para C2/maksimumit).
- **Eksport `.ics`** (një ngjarje C1–C4 dhe, për plotësinë, C2–C3; alarme opsionale).
- **Listë kontrolli për vëzhgim të sigurt** (me përparim; nuk ruhet).
- **Hartë e thjeshtë e brezit:** një SVG me konturin e decimuar të Natural Earth (brigje dhe kufij) (≈ 14 KB, e domenit publik), brezin e plotësisë dhe vijën qendrore të llogaritura nga `FFF.ephem`, pikën e maksimumit global dhe vendndodhjen tuaj. Nuk është hartë ndërvepruese dhe nuk ka sfond pllakash; konturi është i përafërt (i decimuar) dhe nuk është i përshtatshëm për të gjetur një vend të saktë.
- Ndërfaqja ka 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU), të zgjedhura nga përzgjedhësi i gjuhës. Tekstet e gjata të interpretimit mbeten në RO/EN (në gjuhët e tjera shfaqet anglishtja). Përkthimet fr/it/es/pt/de/hu janë **automatike dhe të paverifikuara nga folës amtarë**.

## Udhëzues për përdoruesin

1. Plotësoni datën dhe (opsionalisht) orën e lindjes; zgjidhni qytetin ose koordinatat.
2. Shtypni „Sugjero brezin orar“ (mund ta korrigjoni me dorë).
3. Zgjidhni sistemin e shtëpive dhe eklipsin.
4. Shtypni „Llogarit“.

## Privatësia dhe rrjeti

- Nuk përdor ruajtje, cookie ose llogari; nuk ka host të jashtëm (CSP `connect-src 'none'`). Të dhënat nuk largohen kurrë nga pajisja.
- Lejet: asnjë në nisje; vendndodhja vetëm me kërkesë të shprehur, pas konfirmimit në faqe.

- 1.1.0: **gjeolokalizimi** përdoret vetëm nëse shtypni „Përdor vendndodhjen time (GPS)“ dhe konfirmoni në faqe. Eksporti `.ics` shkarkohet lokalisht përmes një `Blob`. Nuk ka kërkesa të reja në rrjet. `fff-kit` (`core`, `label`, `bundle`, `ephem`) shton butonin e transparencës; aplikacioni nuk shkruan asgjë në ruajtje (0 çelësa në nisje).
## Kufizime dhe paralajmërime

- Saktësia, **e matur** në 500 data në 1900–2050 kundrejt JPL DE421 (gjatësia ekliptikore e dukshme): Dielli mesatarisht 0.4′, maks. 1.1′ (≈0.02°); Hëna mesatarisht 4.7′, përqindshi i 95-të 11.4′, maks. 19.6′ (≈0.33°). Ascendenti dhe shtëpitë (600 data dhe vende, gjerësia ≤ 65°, kundrejt një përkufizimi gjeometrik të pavarur me kohë yjore të dukshme dhe zhdrejtësi të vërtetë, IAU 2006/2000A): ascendenti mesatarisht 0.20′, p95 0.41′, maks. 2.05′ (≈0.03°); MC maks. 0.31′; majat e Placidus-it mesatarisht 0.18′, maks. 0.81′; e njëjta shtëpi në 600/600 raste (Placidus, të barabarta, shenja të plota). Orët e eklipseve rrumbullakosen në minutë (±2 min, pa efekt praktik).
- Placidus nuk është i përcaktuar mbi gjerësinë ~66° (aplikacioni e refuzon); mbi 89.5° nuk ka ascendent.
- Brezi orar: kontrollojeni me dorë para ~1970 dhe në ditën e një ndryshimi ore; data e lindjes ≥ 1900.
- Astrologjia nuk ka bazë shkencore.

- **Funksione të reja, kufizime reale.** Njësoj si në Eclipsa-2027: kontaktet llogariten për nivelin e detit (përputhja me referencën DE421: ≈ 1 s në maksimum, ≤ 3 s te kontaktet në 10 vende; ΔT ≈ ±1 s e pasigurt në 2027), pa terren dhe pa profilin e skajit të Hënës; kohëzgjatja e plotësisë në buzë të brezit është shumë e ndjeshme. Numërimi mbrapsht përdor orën e pajisjes. Nuk është mjet sigurie dhe nuk jep këshilla mjekësore; filtrat ISO 12312-2 mbeten të detyrueshëm.
- Llogaritja ekzistuese astrologjike (shtëpitë, eklipset e NASA-s 2024–2070) **nuk** u zëvendësua me `FFF.ephem` dhe nuk u ndryshua; paneli i ri është i pavarur prej saj. Lista e qyteteve nuk përmban vende në rrugën e plotësisë në Afrikë (Luxor, Cádiz): përdorni koordinatat.
## Saktësia e matur e motorit të astrologjisë (2026-10-27)

Pohimi i mëparshëm „saktësi në rendin 0.01–0.1°“ nuk mbështetej nga një matje dhe është zëvendësuar. Metoda: funksionet e vetë aplikacionit `sunLongitude` dhe `moonLongitude` (formula të reduktuara Meeus / Astronomical Almanac) u ekzekutuan në Chromium pa ndërfaqe në 500 data pseudo-rastësore midis 1900 dhe 2050 (farë e fiksuar) dhe u krahasuan me gjatësinë ekliptikore gjeocentrike të dukshme të datës, të llogaritur nga JPL DE421 (`jplephem` + paketa `de421`; kohë drite, aberacion, precesion-nutacion IAU 2006/2000A; ΔT nga Skyfield). Rezultati (gabimi absolut, minuta hark): **Dielli** mesatarisht 0.44′, përqindshi i 95-të 0.86′, maks. 1.06′ (≈0.02°); **Hëna** mesatarisht 4.7′, përqindshi i 95-të 11.4′, maks. 19.6′ (≈0.33°). **Ascendenti, MC dhe shtëpitë (shtuar 2026-10-27, 2.0.2):** funksionet e vetë aplikacionit `obliquity`, `gmst`, `ascMC`, `placidusCusps`, `equalHouse` dhe `wholeSignHouse` u ekzekutuan në 600 data pseudo-rastësore (1900–2050, farë e fiksuar) dhe vende (gjatësia −180…180°, gjerësia −65…65°) dhe u krahasuan me një referencë të pavarur: koha yjore e dukshme dhe zhdrejtësia e vërtetë nga ERFA (IAU 2006/2000A; ΔT nga Skyfield) dhe *përkufizimi gjeometrik* i çdo pike i zgjidhur numerikisht (ascendenti = pika ekliptikore në horizontin lindor; majat e Placidus-it = pikat ekliptikore, këndi orar i të cilave është 1/3 ose 2/3 e gjysmëharkut të tyre), jo formula e mbyllur që përdor aplikacioni. Rezultati (minuta hark): ascendenti mesatarisht 0.20′, përqindshi i 95-të 0.41′, maks. 2.05′ (≈0.03°; maks. 0.47′ nën gjerësinë 45°, 0.94′ në 45–60°, 2.05′ në 60–65°); MC maks. 0.31′; majat e Placidus-it mesatarisht 0.18′, maks. 0.81′; për gjatësi objektiv të rastësishme numri i shtëpisë ishte i njëjtë në 600/600 raste për Placidus, shtëpitë e barabarta dhe shenjat e plota (një shtëpi tjetër shfaqet vetëm kur një gjatësi bie brenda disa minutave hark nga një majë). Mbetja është në rendin e nutacionit (aplikacioni përdor kohën yjore mesatare dhe zhdrejtësinë mesatare). I riprodhueshëm: `tests/precizie-ascendent.test.mjs` e ekzekuton përsëri aplikacionin kundrejt referencës së ruajtur `tests/data/asc-ref.json`; `tools/` ka gjeneratorin (Python: `pyerfa`, `skyfield`, `numpy`). Kjo mat përputhjen me përkufizimin standard të këndeve, jo me ndonjë softuer të veçantë astrologjik, dhe kufijtë e shtëpive varen nga sistemi i zgjedhur. NASA JPL Horizons nuk ishte i arritshëm nga mjedisi i përdorur, prandaj u përdor vetë DE421 (efemerida pas Horizons). Shifrat e kohës së eklipseve (≈3 s kundrejt DE421) janë ato të dokumentuara tashmë në aplikacion.

## Historiku / Regjistri i ndryshimeve

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: sipërfaqe prekjeje dhe madhësi minimale e tekstit.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.3.2 — 2026-10-22
- Butona radio dhe kuti zgjedhjeje 24 px; teksti i vogël u ngrit në 12 px.

### 1.2.0 — 2026-10-19
- E re: „↗ TerRa“ — për eklipset diellore, një lidhje me TerRa (hartë 2D) në çastin e maksimumit, me hijen e Hënës mbi glob; nuk përmban vendlindjen. Në panelin „Eklips në vendndodhjen tuaj — 2027“: e njëjta lidhje, në maksimumin lokal, me vendin e zgjedhur (të rrumbullakosur në ~1 km) si „Vendndodhja ime“.

### 1.1.0 — 2026-10-14
- E re: paneli „Eklipsi i 2 gushtit 2027 në vendndodhjen tuaj“ (rrethana lokale, numërim mbrapsht + provë, eksport `.ics`, listë kontrolli, hartë e thjeshtë SVG e brezit, GPS me pëlqim në dy hapa); cikël gjuhësh RO/EN/HU/DE për funksionet e reja; `FFF.ephem` dhe `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (91 kontrolle). Krahasim para/pas në 1280×800: faqja fillestare e pandryshuar në dukje (0 piksel me dallim mbi pragun; paneli është i mbyllur si parazgjedhje), ndaj pamja e ekranit nuk ndryshoi.

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Raundi 7: brezi orar nuk mbetet më bosh derisa të shtypet butoni i sugjerimit: plotësohet automatikisht (nga baza e të dhënave IANA) kur ndryshon data/ora/qyteti, për sa kohë nuk është shkruar me dorë.
- U shtua tabela „Eklipset e ardhshme në shtëpitë tuaja“ (RO/EN); CSP: `script-src` me hash SHA-256, pa `'unsafe-inline'`.
- Vetëkontrolli i motorit (11.10.2026, llogaritje lokale, jo efemeridë e jashtme): Dielli i llogaritur për eklipset e 8.04.2024, 2.10.2024 dhe 2.08.2027 bie në ~19°24′ Dashi, ~10°04′ Peshorja, ~9°55′ Luani, në përputhje me shenjën dhe shkallën në të cilat dihet se bien këto eklipse; verifikimi me një efemeridë të jashtme mbetet i pazgjidhur.
- Formulari dhe rezultatet janë mbështjellë në `<main>` (pikë referimi për qasshmërinë); axe-core: 0 shkelje në 1280 dhe 360 px.
- Eklipsi i parazgjedhur në listë zgjidhet në mënyrë dinamike (eklipsi i fundit i kaluar në raport me datën aktuale); lista me 212 eklipse të NASA-s nuk u ndryshua.
- E pazgjidhur: rezultati i referencës (shtëpia V për eklipsin e 2 tetorit 2024) nuk u rikontrollua dot në mënyrë të pavarur, sepse mjedisi i punës nuk ka efemeridë të jashtme.

## Testet

`node tests/fff-r8.test.mjs` (Playwright nga `/opt/node-tools`, Chromium lokal, rrjeti i bllokuar; `tests/_lib.mjs` ka ndihmësit e përbashkët). Vlerat e referencës janë në `tests/ref-c3a.json`: rrethanat lokale për 10 vende referimi (kontaktet C1–C4, kohëzgjatja, errësimi, lartësia e Diellit; JPL DE421, nga `fff-kit/test/ref`), orët e lindjes/perëndimit/kalimit (Dielli, Hëna; 5 vende × 4 data), 56 çaste fazash dhe 54 pozicione alt/az, të llogaritura në mënyrë të pavarur me **pyephem 4.2.1** (përdorur vetëm jashtë linje për të gjeneruar numrat; nuk është pjesë e aplikacionit). Çdo test ka pragun e vet të shkruar në kod; testi i qasshmërisë (axe-core, `bypassCSP`) ekzekutohet edhe në dialogët/panelet e hapura, në 1280×800 dhe 360×740.

## Ekzekutimi lokalisht / pa rrjet

Shkarkoni `index.html` dhe hapeni në një shfletues.

## Licenca

MIT — shihni skedarin LICENSE. Palë të treta: kontura e kontinenteve në panelin e ri vjen nga Natural Earth (domen publik), e decimuar; `FFF.ephem` dhe `fff-kit` janë kodi i autorit.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Aplikacion pa rrjet me një skedar të vetëm që gjen në cilën shtëpi natale (shenja të plota, të barabarta ose Placidus) bie një eklips diellor/hënor, për 212 eklipse 2024–2070 (kontrolluar me katalogët e NASA-s). Llogaritje lokale, pa ruajtje dhe pa rrjet. Astrologjia nuk ka vlerësim shkencor; interpretimet janë simbolike.
