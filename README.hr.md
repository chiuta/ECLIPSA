# ECLIPSA — vaša kuća pri Sunčevoj ili Mjesečevoj pomrčini

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Aplikacija u jednoj datoteci koja na temelju vaših podataka o rođenju utvrđuje u koju natalnu astrološku kuću pada pomrčina (212 pomrčina 2024.–2070.).

**Uživo:** https://chiuta.github.io/ECLIPSA/

![Snimka zaslona](screenshot.en.png)

## Što je to

Lokalni astronomski izračun (Sunce, Mjesec, ascendent, MC, kuće) uz simboličke tekstove za svaku kuću. **Astrologija nema znanstvenu potvrdu**: tumačenja služe za promišljanje i zabavu, nisu predviđanja niti medicinski, financijski ili pravni savjeti.

## Mogućnosti

- Deklarirani sustavi kuća: cijeli znakovi (zadano), jednake kuće, Placidus. Bez vremena rođenja: solarna karta (cijeli znakovi).
- Približno vrijeme (interval, uključujući i preko ponoći): prikazuje sve moguće kuće.
- Popis pomrčina provjeren je prema NASA-inu katalogu (datumi i vrste: 106 Sunčevih + 106 Mjesečevih, sve se podudaraju); moguće je dodati vlastitu pomrčinu.
- SVG kotač, kopiranje/preuzimanje rezultata, RO/EN.
- „Nadolazeće pomrčine u vašim kućama”: nakon izračuna, sklopiva tablica sa sljedećih 12 pomrčina (nakon današnjeg datuma, s priloženog NASA-ina popisa) i natalnom kućom u koju pada svaka od njih, s istim podacima o rođenju i istim sustavom kuća (za približno vrijeme koristi se sredina intervala, uz napomenu; bez vremena — solarna karta).
- Prijedlog vremenske zone iz IANA baze preglednika (povijesno ljetno računanje vremena); polje se samo popunjava kad odaberete datum, vrijeme ili grad i ostaje uredivo (ručno upisana vrijednost više se ne prepisuje); gumb „Predloži…” ponovno ga izračunava u svakom trenutku.

## Nove mogućnosti (1.1.0)

Sklopiva ploča „Potpuna pomrčina 2. kolovoza 2027. — na vašem mjestu” ispod rezultata (smanjena inačica one iz Eclipsa-2027), izračunata lokalno pomoću `FFF.ephem`:

- **Lokalne okolnosti:** kontakti C1, C2, maksimum, C3, C4 (UTC i lokalno vrijeme kad je vremenska zona poznata), magnituda, zaklonjenost, trajanje potpunosti i djelomične faze, visina/azimut Sunca, položaj u odnosu na pojas potpunosti. Mjesto: pretraživanje popisa gradova aplikacije (Rumunjska i gradovi svijeta), koordinate `lat, lon`, gumb „Upotrijebi mjesto iz obrasca” (već popunjena zemljopisna širina/dužina) ili GPS.
- **GPS s izričitim dvostupanjskim pristankom** (potvrda na stranici, zatim jedan zahtjev); ništa se ne sprema niti šalje.
- **Odbrojavanje** do sljedećeg kontakta i gumb „Proba” (simulirani sat, počinje 30 s prije C2/maksimuma).
- **Izvoz `.ics`** (događaj C1–C4 i, za potpunost, C2–C3; neobvezni alarmi).
- **Kontrolni popis za sigurno promatranje** (s napretkom; ne sprema se).
- **Jednostavna karta pojasa:** SVG s prorijeđenim obrisom Natural Earth (obale i granice) (≈ 14 KB, javno vlasništvo), pojasom potpunosti i središnjom linijom izračunatima pomoću `FFF.ephem`, točkom globalnog maksimuma i vašim mjestom. Nije interaktivna karta i nema pozadinu od pločica; obris je grub (prorijeđen) i nije prikladan za pronalaženje točnog mjesta.
- Sučelje ima 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU), biraju se u biraču jezika. Dugi tekstovi tumačenja ostaju na RO/EN (na ostalim jezicima prikazuje se engleski). Prijevodi fr/it/es/pt/de/hu su **automatski i nisu provjereni od izvornih govornika**.

## Korisnički priručnik

1. Unesite datum i (po želji) vrijeme rođenja; odaberite grad ili koordinate.
2. Pritisnite „Predloži vremensku zonu” (možete je ručno ispraviti).
3. Odaberite sustav kuća i pomrčinu.
4. Pritisnite „Izračunaj”.

## Privatnost i mreža

- Ne koristi pohranu, kolačiće ni račune; nema vanjskog poslužitelja (CSP `connect-src 'none'`). Podaci nikad ne napuštaju uređaj.
- Dopuštenja: nijedno pri pokretanju; lokacija samo na izričit zahtjev, nakon potvrde na stranici.

- 1.1.0: **geolokacija** koristi se samo ako pritisnete „Upotrijebi moju lokaciju (GPS)” i potvrdite na stranici. Izvoz `.ics` preuzima se lokalno putem `Blob`. Nema novih mrežnih zahtjeva. `fff-kit` (`core`, `label`, `bundle`, `ephem`) dodaje gumb transparentnosti; aplikacija ništa ne zapisuje u pohranu (0 ključeva pri pokretanju).
## Ograničenja i upozorenja

- Točnost, **izmjerena** na 500 datuma u razdoblju 1900.–2050. u odnosu na JPL DE421 (prividna ekliptička dužina): Sunce prosjek 0,4′, maksimum 1,1′ (≈0,02°); Mjesec prosjek 4,7′, 95. percentil 11,4′, maksimum 19,6′ (≈0,33°). Ascendent i kuće (600 datuma i mjesta, širina ≤ 65°, u odnosu na neovisnu geometrijsku definiciju s prividnim zvjezdanim vremenom i pravim nagibom, IAU 2006/2000A): ascendent prosjek 0,20′, p95 0,41′, maksimum 2,05′ (≈0,03°); MC maksimum 0,31′; Placidusovi šiljci prosjek 0,18′, maksimum 0,81′; ista kuća u 600/600 slučajeva (Placidus, jednake, cijeli znakovi). Vremena pomrčina zaokružena su na minutu (±2 min, bez praktičnog učinka).
- Placidus nije definiran iznad ~66° zemljopisne širine (aplikacija odbija); iznad 89,5° nema ascendenta.
- Vremenska zona: provjerite ručno prije ~1970. i na dan promjene sata; datum rođenja ≥ 1900.
- Astrologija nema znanstvenu osnovu.

- **Nove mogućnosti, stvarna ograničenja.** Isto kao u Eclipsa-2027: kontakti se računaju za razinu mora (slaganje s referencom DE421: ≈ 1 s u maksimumu, ≤ 3 s na kontaktima na 10 mjesta; ΔT ≈ ±1 s nesigurno u 2027.), bez reljefa i bez profila Mjesečeva ruba; trajanje potpunosti na rubu pojasa vrlo je osjetljivo. Odbrojavanje koristi sat uređaja. Nije sigurnosni alat i ne daje medicinske savjete; ISO 12312-2 filtri ostaju obvezni.
- Postojeći astrološki izračun (kuće, NASA-ine pomrčine 2024.–2070.) **nije** zamijenjen s `FFF.ephem` niti je mijenjan; nova ploča neovisna je o njemu. Popis gradova ne sadrži mjesta na putanji potpunosti u Africi (Luksor, Cádiz): upotrijebite koordinate.
## Izmjerena točnost astrološkog mehanizma (2026-10-27)

Raniju tvrdnju „točnost reda veličine 0,01–0,1°” nije potkrepljivalo mjerenje i zamijenjena je. Metoda: vlastite funkcije aplikacije `sunLongitude` i `moonLongitude` (reducirane formule Meeus / Astronomical Almanac) pokrenute su u headless Chromiumu na 500 pseudoslučajnih datuma između 1900. i 2050. (fiksno sjeme) i uspoređene s prividnom geocentričnom ekliptičkom dužinom na datum izračunatom iz JPL DE421 (`jplephem` + paket `de421`; svjetlosno vrijeme, aberacija, precesija-nutacija IAU 2006/2000A; ΔT iz Skyfielda). Rezultat (apsolutna pogreška, lučne minute): **Sunce** prosjek 0,44′, 95. percentil 0,86′, maksimum 1,06′ (≈0,02°); **Mjesec** prosjek 4,7′, 95. percentil 11,4′, maksimum 19,6′ (≈0,33°). **Ascendent, MC i kuće (dodano 2026-10-27, 2.0.2):** vlastite funkcije aplikacije `obliquity`, `gmst`, `ascMC`, `placidusCusps`, `equalHouse` i `wholeSignHouse` pokrenute su na 600 pseudoslučajnih datuma (1900.–2050., fiksno sjeme) i mjesta (dužina −180…180°, širina −65…65°) i uspoređene s neovisnom referencom: prividno zvjezdano vrijeme i pravi nagib iz ERFA (IAU 2006/2000A; ΔT iz Skyfielda) i *geometrijska definicija* svake točke riješena numerički (ascendent = točka ekliptike na istočnom horizontu; Placidusovi šiljci = točke ekliptike čiji je satni kut 1/3 ili 2/3 njihova poluluka), a ne zatvorena formula koju aplikacija koristi. Rezultat (lučne minute): ascendent prosjek 0,20′, 95. percentil 0,41′, maksimum 2,05′ (≈0,03°; maksimum 0,47′ ispod 45° širine, 0,94′ na 45–60°, 2,05′ na 60–65°); MC maksimum 0,31′; Placidusovi šiljci prosjek 0,18′, maksimum 0,81′; za nasumične ciljne dužine broj kuće bio je isti u 600/600 slučajeva za Placidus, jednake kuće i cijele znakove (drukčija kuća nastaje samo kad dužina leži unutar nekoliko lučnih minuta od šiljka). Ostatak je reda veličine nutacije (aplikacija koristi srednje zvjezdano vrijeme i srednji nagib). Ponovljivo: `tests/precizie-ascendent.test.mjs` ponovno pokreće aplikaciju prema pohranjenoj referenci `tests/data/asc-ref.json`; `tools/` sadrži generator (Python: `pyerfa`, `skyfield`, `numpy`). Ovo mjeri slaganje sa standardnom definicijom kutova, a ne s nekim određenim astrološkim softverom, a granice kuća ovise o odabranom sustavu. NASA JPL Horizons nije bio dostupan iz korištenog okruženja, pa je korišten sam DE421 (efemerida iza Horizonsa). Podaci o točnosti vremena pomrčina (≈3 s u odnosu na DE421) oni su koji su već dokumentirani u aplikaciji.

## Povijest / Dnevnik promjena

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.3.2 — 2026-10-22
- Radio-gumbi i potvrdni okviri od 24 px; mali tekst povećan na 12 px.

### 1.2.0 — 2026-10-19
- Novo: „↗ TerRa” — za Sunčeve pomrčine, poveznica na TerRa (2D karta) u trenutku maksimuma, sa Mjesečevom sjenom na globusu; ne sadrži mjesto rođenja. U ploči „Pomrčina na vašem mjestu — 2027”: ista poveznica, u lokalnom maksimumu, s odabranim mjestom (zaokruženim na ~1 km) kao „Moja lokacija”.

### 1.1.0 — 2026-10-14
- Novo: ploča „Pomrčina 2. kolovoza 2027. na vašem mjestu” (lokalne okolnosti, odbrojavanje + proba, izvoz `.ics`, kontrolni popis, jednostavna SVG karta pojasa, GPS s dvostupanjskim pristankom); ciklus jezika RO/EN/HU/DE za nove mogućnosti; `FFF.ephem` i `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (91 provjera). Usporedba prije/poslije pri 1280×800: početna stranica vidljivo nepromijenjena (0 piksela s razlikom iznad praga; ploča je zadano zatvorena), pa snimka zaslona nije mijenjana.

- 1.0.0 — 2026-10-12: inačica i datum posljednjeg ažuriranja prikazuju se u aplikaciji
- Krug 7: vremenska zona više ne ostaje prazna dok se ne pritisne gumb prijedloga: popunjava se automatski (iz IANA baze) pri promjeni datuma/vremena/grada, sve dok nije ručno upisana.
- Dodana tablica „Nadolazeće pomrčine u vašim kućama” (RO/EN); CSP: `script-src` prema SHA-256 hashu, bez `'unsafe-inline'`.
- Samoprovjera mehanizma (11.10.2026., lokalni izračun, ne vanjska efemerida): Sunce izračunato za pomrčine od 8.04.2024., 2.10.2024. i 2.08.2027. pada na ~19°24′ Ovna, ~10°04′ Vage, ~9°55′ Lava, što je u skladu sa znakom i stupnjem u kojima su te pomrčine poznate; provjera prema vanjskoj efemeridi ostaje neriješena.
- Obrazac i rezultati omotani su u `<main>` (orijentir pristupačnosti); axe-core: 0 povreda pri 1280 i 360 px.
- Zadana pomrčina u popisu bira se dinamički (najnovija prošla u odnosu na trenutni datum); popis od 212 NASA-inih pomrčina nije mijenjan.
- Neriješeno: referentni rezultat (V. kuća za pomrčinu od 2. listopada 2024.) nije se mogao ponovno neovisno provjeriti, jer radno okruženje nema vanjsku efemeridu.

## Testovi

`node tests/fff-r8.test.mjs` (Playwright iz `/opt/node-tools`, lokalni Chromium, mreža blokirana; `tests/_lib.mjs` sadrži zajedničke pomoćne funkcije). Referentne vrijednosti su u `tests/ref-c3a.json`: lokalne okolnosti za 10 referentnih mjesta (kontakti C1–C4, trajanje, zaklonjenost, visina Sunca; JPL DE421, iz `fff-kit/test/ref`), vremena izlaska/zalaska/prolaska (Sunce, Mjesec; 5 mjesta × 4 datuma), 56 trenutaka faza i 54 alt/az položaja, neovisno izračunatih pomoću **pyephem 4.2.1** (korišten samo izvan mreže za dobivanje brojeva; nije dio aplikacije). Svaki test ima prag zapisan u kodu; test pristupačnosti (axe-core, `bypassCSP`) pokreće se i u otvorenim dijalozima/pločama, pri 1280×800 i 360×740.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku.

## Licencija

MIT — vidi datoteku LICENSE. Treće strane: obris kontinenata u novoj ploči potječe iz Natural Earth (javno vlasništvo), prorijeđen; `FFF.ephem` i `fff-kit` autorov su kod.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Aplikacija u jednoj datoteci, izvan mreže, koja utvrđuje u koju natalnu kuću (cijeli znakovi, jednake ili Placidus) pada Sunčeva/Mjesečeva pomrčina, za 212 pomrčina 2024.–2070. (provjereno prema NASA-inim katalozima). Lokalni izračun, bez pohrane i mreže. Astrologija nema znanstvenu potvrdu; tumačenja su simbolična.
