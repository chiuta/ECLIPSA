# ECLIPSA — via domo ĉe la suna aŭ luna eklipso

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila · **Senrete:** plene (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Unudosiera aplikaĵo, kiu trovas en kiu naskiĝa astrologia domo falas eklipso (212 eklipsoj 2024–2070), surbaze de viaj naskiĝdatenoj.

**Rete:** https://chiuta.github.io/ECLIPSA/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Loka astronomia kalkulo (Suno, Luno, ascendanto, MC, domoj) kaj simbolaj tekstoj por ĉiu domo. **Astrologio ne havas scienan validigon**: la interpretoj estas pripensado/amuzo, ne antaŭdiroj kaj ne kuracaj, financaj aŭ juraj konsiloj.

## Funkcioj

- Deklaritaj domsistemoj: tutaj signoj (implicite), egalaj domoj, Placidus. Sen la naskiĝhoro: suna mapo (tutaj signoj).
- Proksimuma horo (intervalo, ankaŭ tra noktomezo): montras ĉiujn eblajn domojn.
- La listo de eklipsoj estas kontrolita kontraŭ la katalogo de NASA (datoj kaj tipoj: 106 sunaj + 106 lunaj, ĉiuj kongruas); propra eklipso eblas.
- SVG-rado, kopiado/elŝutado de la rezulto, RO/EN.
- „Venontaj eklipsoj en viaj domoj“: post la kalkulo, faldebla tabelo kun la venontaj 12 eklipsoj (post la hodiaŭa dato, el la inkluzivita listo de NASA) kaj la naskiĝa domo, en kiu falas ĉiu, kun la samaj naskiĝdatenoj kaj la sama domsistemo (por proksimuma horo oni uzas la mezpunkton de la intervalo, kun noto; sen horo, la suna mapo).
- Propono de horzono el la IANA-datumbazo de la retumilo (historia somera horo); la kampo plenigas sin mem, kiam vi elektas la daton, la horon aŭ la urbon, kaj restas redaktebla (mane tajpita valoro ne plu estas anstataŭata); la butono „Proponi…“ rekalkulas ĝin iam ajn.

## Novaj funkcioj (1.1.0)

Faldebla panelo „Plena eklipso de la 2-a de aŭgusto 2027 — ĉe via loko“, sub la rezultoj (malgranda versio de tiu en Eclipsa-2027), kalkulita loke per `FFF.ephem`:

- **Lokaj cirkonstancoj:** la kontaktoj C1, C2, maksimumo, C3, C4 (UTC kaj loka horo, kiam la horzono estas konata), magnitudo, obskuriĝo, daŭro de la plenfazo kaj de la parta fazo, alto/azimuto de la Suno, pozicio rilate al la plenfaza zono. La loko: serĉo en la urbolisto de la aplikaĵo (Rumanio kaj urboj tutmonde), koordinatoj `lat, lon`, la butono „Uzi la lokon el la formularo“ (la jam plenigita latitudo/longitudo) aŭ GPS.
- **GPS kun eksplicita konsento en du paŝoj** (konfirmo en la paĝo, poste unu sola peto); nenio estas konservata aŭ sendata.
- **Retronombrado** al la sekva kontakto kaj butono „Provludo“ (simulita horloĝo, komenciĝas 30 s antaŭ C2/maksimumo).
- **Eksporto `.ics`** (evento C1–C4 kaj, por la plenfazo, C2–C3; laŭvolaj alarmoj).
- **Kontrollisto por sekura observado** (kun progreso; ne konservata).
- **Simpla mapo de la zono:** SVG kun la decimita konturo de Natural Earth (marbordoj kaj landlimoj) (≈ 14 KB, publika havaĵo), la plenfaza zono kaj la centra linio kalkulitaj per `FFF.ephem`, la punkto de tutmonda maksimumo kaj via loko. Ĝi ne estas interaga mapo kaj ne havas kaheran fonon; la konturo estas malglata (decimita) kaj ne taŭgas por trovi precizan lokon.
- La interfaco havas 8 lingvojn (RO, EN, FR, IT, ES, PT, DE, HU), elektatajn el la lingvoelektilo. La longaj interpretaj tekstoj restas en RO/EN (en la aliaj lingvoj aperas la angla). La tradukoj fr/it/es/pt/de/hu estas **aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj**.

## Uzogvidilo

1. Plenigu la daton kaj (laŭvole) la horon de naskiĝo; elektu la urbon aŭ la koordinatojn.
2. Premu „Proponi horzonon“ (vi povas korekti ĝin mane).
3. Elektu la domsistemon kaj la eklipson.
4. Premu „Kalkuli“.

## Privateco kaj reto

- Ĝi uzas neniun konservejon, kuketojn aŭ kontojn; neniun eksteran gastigon (CSP `connect-src 'none'`). La datenoj neniam forlasas la aparaton.
- Permesoj: neniu ĉe la starto; loko nur laŭ eksplicita peto, post konfirmo en la paĝo.

- 1.1.0: **geolokado** estas uzata nur se vi premas „Uzi mian lokon (GPS)“ kaj konfirmas en la paĝo. La eksporto `.ics` estas elŝutata loke per `Blob`. Ne ekzistas novaj retaj petoj. La `fff-kit` (`core`, `label`, `bundle`, `ephem`) aldonas la travideblecan butonon; la aplikaĵo skribas nenion en konservejon (0 ŝlosiloj ĉe la starto).
## Limoj kaj avertoj

- Precizeco, **mezurita** sur 500 datoj en 1900–2050 kontraŭ JPL DE421 (ŝajna ekliptika longitudo): Suno meznombre 0.4′, maks. 1.1′ (≈0.02°); Luno meznombre 4.7′, 95-a percentilo 11.4′, maks. 19.6′ (≈0.33°). Ascendanto kaj domoj (600 datoj kaj lokoj, latitudo ≤ 65°, kontraŭ sendependa geometria difino kun ŝajna stela tempo kaj vera oblikveco, IAU 2006/2000A): ascendanto meznombre 0.20′, p95 0.41′, maks. 2.05′ (≈0.03°); MC maks. 0.31′; Placidus-kuspoj meznombre 0.18′, maks. 0.81′; sama domo en 600/600 kazoj (Placidus, egalaj, tutaj signoj). La tempoj de eklipsoj estas rondigitaj al la minuto (±2 min, sen praktika efiko).
- Placidus ne estas difinita super ~66° da latitudo (la aplikaĵo rifuzas); super 89.5° ne ekzistas ascendanto.
- Horzono: kontrolu mane antaŭ ~1970 kaj en la tago de horloĝŝanĝo; naskiĝdato ≥ 1900.
- Astrologio ne havas sciencan bazon.

- **Novaj funkcioj, realaj limoj.** Same kiel en Eclipsa-2027: la kontaktoj estas kalkulitaj por marnivelo (kongruo kun la referenco DE421: ≈ 1 s ĉe la maksimumo, ≤ 3 s ĉe la kontaktoj en 10 lokoj; ΔT ≈ ±1 s necerta en 2027), sen tereno kaj sen la profilo de la lunlimbo; la daŭro de la plenfazo ĉe la rando de la zono estas tre sentema. La retronombrado uzas la horloĝon de la aparato. Ĝi ne estas sekureca ilo kaj donas neniujn kuracajn konsilojn; filtriloj ISO 12312-2 restas devigaj.
- La ekzistanta astrologia kalkulo (domoj, eklipsoj de NASA 2024–2070) **ne** estis anstataŭigita per `FFF.ephem` kaj ne estis modifita; la nova panelo estas sendependa de ĝi. La urbolisto ne enhavas lokojn sur la vojo de la plenfazo en Afriko (Luksoro, Cádiz): uzu la koordinatojn.
## Mezurita precizeco de la astrologia motoro (2026-10-27)

La antaŭa aserto „precizeco de la ordo 0.01–0.1°“ ne estis subtenata de mezuro kaj estis anstataŭigita. Metodo: la propraj funkcioj de la aplikaĵo `sunLongitude` kaj `moonLongitude` (reduktitaj formuloj de Meeus / Astronomical Almanac) estis rulitaj en senkapa Chromium sur 500 pseŭdokazaj datoj inter 1900 kaj 2050 (fiksa semo) kaj komparitaj kun la ŝajna geocentra ekliptika longitudo de la dato, kalkulita el JPL DE421 (`jplephem` + la pakaĵo `de421`; lumtempo, aberacio, precesio-nutacio IAU 2006/2000A; ΔT el Skyfield). Rezulto (absoluta eraro, arkminutoj): **Suno** meznombre 0.44′, 95-a percentilo 0.86′, maks. 1.06′ (≈0.02°); **Luno** meznombre 4.7′, 95-a percentilo 11.4′, maks. 19.6′ (≈0.33°). **Ascendanto, MC kaj domoj (aldonita 2026-10-27, 2.0.2):** la propraj funkcioj de la aplikaĵo `obliquity`, `gmst`, `ascMC`, `placidusCusps`, `equalHouse` kaj `wholeSignHouse` estis rulitaj sur 600 pseŭdokazaj datoj (1900–2050, fiksa semo) kaj lokoj (longitudo −180…180°, latitudo −65…65°) kaj komparitaj kun sendependa referenco: ŝajna stela tempo kaj vera oblikveco el ERFA (IAU 2006/2000A; ΔT el Skyfield) kaj la *geometria difino* de ĉiu punkto solvita nombre (ascendanto = ekliptika punkto sur la orienta horizonto; Placidus-kuspoj = ekliptikaj punktoj, kies horangulo estas 1/3 aŭ 2/3 de ilia duonarko), ne la fermita formulo uzata de la aplikaĵo. Rezulto (arkminutoj): ascendanto meznombre 0.20′, 95-a percentilo 0.41′, maks. 2.05′ (≈0.03°; maks. 0.47′ sub 45° da latitudo, 0.94′ ĉe 45–60°, 2.05′ ĉe 60–65°); MC maks. 0.31′; Placidus-kuspoj meznombre 0.18′, maks. 0.81′; por hazardaj celaj longitudoj la domnumero estis sama en 600/600 kazoj por Placidus, egalaj domoj kaj tutaj signoj (malsama domo aperas nur kiam longitudo situas ene de kelkaj arkminutoj de kuspo). La resto estas de la ordo de la nutacio (la aplikaĵo uzas averaĝan stelan tempon kaj averaĝan oblikvecon). Reprodukteble: `tests/precizie-ascendent.test.mjs` rerulas la aplikaĵon kontraŭ la konservita referenco `tests/data/asc-ref.json`; `tools/` havas la generilon (Python: `pyerfa`, `skyfield`, `numpy`). Tio mezuras la kongruon kun la norma difino de la anguloj, ne kun iu aparta astrologia programaro, kaj la limoj de la domoj dependas de la elektita sistemo. NASA JPL Horizons ne estis atingebla el la uzata medio, tial oni uzis DE421 mem (la efemeridon malantaŭ Horizons). La ciferoj pri eklipsa tempo (≈3 s kontraŭ DE421) estas tiuj jam dokumentitaj en la aplikaĵo.

## Historio / Ŝanĝoprotokolo

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 1.3.2 — 2026-10-22
- Radiobutonoj kaj markkestoj de 24 px; malgranda teksto altigita al 12 px.

### 1.2.0 — 2026-10-19
- Nova: „↗ TerRa“ — por sunaj eklipsoj, ligilo al TerRa (2D-mapo) en la momento de maksimumo, kun la ombro de la Luno sur la terglobo; ĝi ne enhavas la naskiĝlokon. En la panelo „Eklipso ĉe via loko — 2027“: la sama ligilo, ĉe la loka maksimumo, kun la elektita loko (rondigita al ~1 km) kiel „Mia loko“.

### 1.1.0 — 2026-10-14
- Nova: la panelo „Eklipso de la 2-a de aŭgusto 2027 ĉe via loko“ (lokaj cirkonstancoj, retronombrado + provludo, eksporto `.ics`, kontrollisto, simpla SVG-mapo de la zono, GPS kun konsento en du paŝoj); lingvociklo RO/EN/HU/DE por la novaj funkcioj; `FFF.ephem` kaj `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (91 kontroloj). Komparo antaŭ/post ĉe 1280×800: la komenca paĝo videble neŝanĝita (0 pikseloj kun diferenco super la sojlo; la panelo estas implicite fermita), do la ekrankopio ne ŝanĝiĝis.

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo
- Raŭndo 7: la horzono ne plu restas malplena ĝis oni premas la proponan butonon: ĝi plenigiĝas aŭtomate (el la IANA-datumbazo), kiam ŝanĝiĝas la dato/horo/urbo, tiel longe kiel ĝi ne estis tajpita mane.
- Aldonita la tabelo „Venontaj eklipsoj en viaj domoj“ (RO/EN); CSP: `script-src` per SHA-256-haŝo, sen `'unsafe-inline'`.
- Mem-kontrolo de la motoro (11.10.2026, loka kalkulo, ne ekstera efemerido): la Suno kalkulita por la eklipsoj de 8.04.2024, 2.10.2024 kaj 2.08.2027 falas je ~19°24′ Ŝafo, ~10°04′ Pesilo, ~9°55′ Leono, konforme al la signo kaj grado, en kiuj tiuj eklipsoj estas konataj; kontrolo kontraŭ ekstera efemerido restas nesolvita.
- La formularo kaj la rezultoj estas envolvitaj en `<main>` (alirebla orientilo); axe-core: 0 malobservoj ĉe 1280 kaj 360 px.
- La implicita eklipso en la listo estas elektata dinamike (la plej lastatempa pasinta eklipso rilate al la nuna dato); la listo de 212 eklipsoj de NASA ne estis modifita.
- Nesolvite: la referenca rezulto (domo V por la eklipso de la 2-a de oktobro 2024) ne povis esti sendepende reverifikita, ĉar la laborvario ne havas eksteran efemeridon.

## Testoj

`node tests/fff-r8.test.mjs` (Playwright el `/opt/node-tools`, loka Chromium, reto blokita; `tests/_lib.mjs` havas la komunajn helpaĵojn). La referencaj valoroj estas en `tests/ref-c3a.json`: la lokaj cirkonstancoj por 10 referencaj lokoj (kontaktoj C1–C4, daŭro, obskuriĝo, alto de la Suno; JPL DE421, el `fff-kit/test/ref`), la tempoj de sunleviĝo/sunsubiro/transito (Suno, Luno; 5 lokoj × 4 datoj), 56 fazmomentoj kaj 54 alt/az-pozicioj, kalkulitaj sendepende per **pyephem 4.2.1** (uzita nur eksterrete por generi la nombrojn; ĝi ne estas parto de la aplikaĵo). Ĉiu testo havas sian sojlon skribitan en la kodo; la alirebleca testo (axe-core, `bypassCSP`) rulas ankaŭ en malfermitaj dialogoj/paneloj, ĉe 1280×800 kaj 360×740.

## Loka / senreta ruligo

Elŝutu `index.html` kaj malfermu ĝin en retumilo.

## Licenco

MIT — vidu la dosieron LICENSE. Triaj partioj: la konturo de la kontinentoj en la nova panelo venas de Natural Earth (publika havaĵo), decimita; `FFF.ephem` kaj `fff-kit` estas kodo de la aŭtoro.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Senreta unudosiera aplikaĵo, kiu trovas en kiu naskiĝa domo (tutaj signoj, egalaj aŭ Placidus) falas suna/luna eklipso, por 212 eklipsoj 2024–2070 (kontrolitaj kontraŭ la katalogoj de NASA). Loka kalkulo, sen konservado kaj sen reto. Astrologio ne havas scienan validigon; la interpretoj estas simbolaj.
