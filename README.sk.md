# ECLIPSA — váš dom pri slnečnom alebo mesačnom zatmení

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne (bez sieťových požiadaviek)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Aplikácia v jedinom súbore, ktorá podľa vašich údajov o narodení zistí, do ktorého natálneho astrologického domu zatmenie padne (212 zatmení v rokoch 2024–2070).

**Online:** https://chiuta.github.io/ECLIPSA/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Lokálny astronomický výpočet (Slnko, Mesiac, ascendent, MC, domy) plus symbolické texty ku každému domu. **Astrológia nemá vedecké overenie**: výklady slúžia na zamyslenie a zábavu, nie sú predpoveďami ani lekárskou, finančnou či právnou radou.

## Funkcie

- Podporované systémy domov: celé znamenia (predvolené), rovnaké domy, Placidus. Bez času narodenia: slnečná karta (celé znamenia).
- Približný čas (interval, aj cez polnoc): zobrazí všetky možné domy.
- Zoznam zatmení je overený voči katalógu NASA (dátumy a typy: 106 slnečných + 106 mesačných, všetky sa zhodujú); možno pridať vlastné zatmenie.
- SVG kolo, kopírovanie/stiahnutie výsledku, RO/EN.
- „Nadchádzajúce zatmenia vo vašich domoch“: po výpočte rozbaľovacia tabuľka s nasledujúcimi 12 zatmeniami (po dnešnom dátume, z priloženého zoznamu NASA) a natálnym domom, do ktorého každé padne, s rovnakými údajmi o narodení a rovnakým systémom domov (pri približnom čase sa použije stred intervalu, s poznámkou; bez času slnečná karta).
- Návrh časového pásma z databázy IANA prehliadača (historický letný čas); pole sa vyplní samo pri výbere dátumu, času alebo mesta a zostáva upraviteľné (ručne zadaná hodnota sa už neprepisuje); tlačidlo „Navrhnúť…“ ho kedykoľvek prepočíta.

## Nové funkcie (1.1.0)

Rozbaľovací panel „Úplné zatmenie Slnka 2. augusta 2027 — na vašom mieste“ pod výsledkami (zmenšená verzia panela z Eclipsa-2027), vypočítaný lokálne pomocou `FFF.ephem`:

- **Miestne podmienky:** kontakty C1, C2, maximum, C3, C4 (UTC a miestny čas, ak je časové pásmo známe), magnitúda, zakrytie, trvanie úplnosti a čiastočnej fázy, výška/azimut Slnka, poloha vzhľadom na pás úplnosti. Miesto: vyhľadávanie v zozname miest aplikácie (Rumunsko a mestá sveta), súradnice `lat, lon`, tlačidlo „Použiť miesto z formulára“ (už vyplnená šírka/dĺžka) alebo GPS.
- **GPS s výslovným dvojkrokovým súhlasom** (potvrdenie na stránke, potom jediná požiadavka); nič sa neukladá ani neodosiela.
- **Odpočítavanie** do nasledujúceho kontaktu a tlačidlo „Skúška“ (simulované hodiny, začína 30 s pred C2/maximom).
- **Export `.ics`** (udalosť C1–C4 a pre úplnosť C2–C3; voliteľné budíky).
- **Kontrolný zoznam bezpečného pozorovania** (s postupom; neukladá sa).
- **Jednoduchá mapa pásu:** SVG s rozriedeným obrysom Natural Earth (pobrežia a hranice) (≈ 14 KB, verejná doména), pásom úplnosti a stredovou čiarou vypočítanými pomocou `FFF.ephem`, bodom globálneho maxima a vaším miestom. Nie je to interaktívna mapa a nemá dlaždicové pozadie; obrys je hrubý (rozriedený) a nehodí sa na hľadanie presného miesta.
- Rozhranie má 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU), vyberajú sa vo výbere jazyka. Dlhé texty výkladov zostávajú v RO/EN (v ostatných jazykoch sa zobrazuje angličtina). Preklady fr/it/es/pt/de/hu sú **automatické a neoverené rodenými hovorcami**.

## Používateľská príručka

1. Vyplňte dátum a (voliteľne) čas narodenia; vyberte mesto alebo súradnice.
2. Stlačte „Navrhnúť časové pásmo“ (môžete ho ručne opraviť).
3. Vyberte systém domov a zatmenie.
4. Stlačte „Vypočítať“.

## Súkromie a sieť

- Nepoužíva úložisko, súbory cookie ani účty; žiadny externý hostiteľ (CSP `connect-src 'none'`). Údaje nikdy neopúšťajú zariadenie.
- Oprávnenia: pri spustení žiadne; poloha iba na výslovnú žiadosť, po potvrdení na stránke.

- 1.1.0: **geolokácia** sa používa, iba ak stlačíte „Použiť moju polohu (GPS)“ a potvrdíte na stránke. Export `.ics` sa sťahuje lokálne cez `Blob`. Žiadne nové sieťové požiadavky. `fff-kit` (`core`, `label`, `bundle`, `ephem`) pridáva tlačidlo transparentnosti; aplikácia nič nezapisuje do úložiska (0 kľúčov pri spustení).
## Obmedzenia a upozornenia

- Presnosť, **nameraná** na 500 dátumoch z rokov 1900–2050 voči JPL DE421 (zdanlivá ekliptikálna dĺžka): Slnko priemer 0,4′, maximum 1,1′ (≈0,02°); Mesiac priemer 4,7′, 95. percentil 11,4′, maximum 19,6′ (≈0,33°). Ascendent a domy (600 dátumov a miest, šírka ≤ 65°, voči nezávislej geometrickej definícii so zdanlivým hviezdnym časom a skutočným sklonom, IAU 2006/2000A): ascendent priemer 0,20′, p95 0,41′, maximum 2,05′ (≈0,03°); MC maximum 0,31′; hroty Placidus priemer 0,18′, maximum 0,81′; ten istý dom v 600/600 prípadoch (Placidus, rovnaké, celé znamenia). Časy zatmení sú zaokrúhlené na minútu (±2 min, bez praktického vplyvu).
- Placidus nie je definovaný nad ~66° šírky (aplikácia odmietne); nad 89,5° nie je ascendent.
- Časové pásmo: skontrolujte ručne pred rokom ~1970 a v deň zmeny času; dátum narodenia ≥ 1900.
- Astrológia nemá vedecký základ.

- **Nové funkcie, skutočné obmedzenia.** Rovnaké ako v Eclipsa-2027: kontakty sú vypočítané pre morskú hladinu (zhoda s referenciou DE421: ≈ 1 s v maxime, ≤ 3 s pri kontaktoch na 10 miestach; ΔT ≈ ±1 s neistota v roku 2027), bez terénu a bez profilu okraja Mesiaca; trvanie úplnosti na okraji pásu je veľmi citlivé. Odpočítavanie používa hodiny zariadenia. Nie je to bezpečnostný nástroj a neposkytuje lekárske rady; filtre ISO 12312-2 zostávajú povinné.
- Existujúci astrologický výpočet (domy, zatmenia NASA 2024–2070) **nebol** nahradený `FFF.ephem` a nebol upravený; nový panel je od neho nezávislý. Zoznam miest neobsahuje miesta na dráhe úplnosti v Afrike (Luxor, Cádiz): použite súradnice.
## Nameraná presnosť astrologického jadra (2026-10-27)

Skoršie tvrdenie „presnosť rádovo 0,01–0,1°“ nebolo podložené meraním a bolo nahradené. Metóda: vlastné funkcie aplikácie `sunLongitude` a `moonLongitude` (redukované vzorce Meeus / Astronomical Almanac) boli spustené v bezhlavom Chromiu na 500 pseudonáhodných dátumoch medzi rokmi 1900 a 2050 (pevné semienko) a porovnané so zdanlivou geocentrickou ekliptikálnou dĺžkou k danému dátumu vypočítanou z JPL DE421 (`jplephem` + balík `de421`; svetelný čas, aberácia, precesia-nutácia IAU 2006/2000A; ΔT zo Skyfield). Výsledok (absolútna chyba, oblúkové minúty): **Slnko** priemer 0,44′, 95. percentil 0,86′, maximum 1,06′ (≈0,02°); **Mesiac** priemer 4,7′, 95. percentil 11,4′, maximum 19,6′ (≈0,33°). **Ascendent, MC a domy (pridané 2026-10-27, 2.0.2):** vlastné funkcie aplikácie `obliquity`, `gmst`, `ascMC`, `placidusCusps`, `equalHouse` a `wholeSignHouse` boli spustené na 600 pseudonáhodných dátumoch (1900–2050, pevné semienko) a miestach (dĺžka −180…180°, šírka −65…65°) a porovnané s nezávislou referenciou: zdanlivý hviezdny čas a skutočný sklon z ERFA (IAU 2006/2000A; ΔT zo Skyfield) a *geometrická definícia* každého bodu riešená numericky (ascendent = bod ekliptiky na východnom horizonte; hroty Placidus = body ekliptiky, ktorých hodinový uhol je 1/3 alebo 2/3 ich polovičného oblúka), nie uzavretý vzorec, ktorý aplikácia používa. Výsledok (oblúkové minúty): ascendent priemer 0,20′, 95. percentil 0,41′, maximum 2,05′ (≈0,03°; maximum 0,47′ pod 45° šírky, 0,94′ pri 45–60°, 2,05′ pri 60–65°); MC maximum 0,31′; hroty Placidus priemer 0,18′, maximum 0,81′; pre náhodné cieľové dĺžky bolo číslo domu rovnaké v 600/600 prípadoch pre Placidus, rovnaké domy a celé znamenia (iný dom vzniká, iba keď dĺžka leží niekoľko oblúkových minút od hrotu). Zvyšok je rádovo nutácia (aplikácia používa stredný hviezdny čas a stredný sklon). Reprodukovateľné: `tests/precizie-ascendent.test.mjs` znova spustí aplikáciu voči uloženej referencii `tests/data/asc-ref.json`; `tools/` obsahuje generátor (Python: `pyerfa`, `skyfield`, `numpy`). Meria sa zhoda so štandardnou definíciou uhlov, nie s nejakým konkrétnym astrologickým softvérom, a hranice domov závisia od zvoleného systému. NASA JPL Horizons nebol z použitého prostredia dostupný, preto sa použil samotný DE421 (efemerida, na ktorej Horizons stojí). Údaje o načasovaní zatmení (≈3 s voči DE421) sú tie, ktoré sú už zdokumentované v aplikácii.

## História / Zoznam zmien

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.3.2 — 2026-10-22
- Prepínače a zaškrtávacie polia s veľkosťou 24 px; malý text zväčšený na 12 px.

### 1.2.0 — 2026-10-19
- Nové: „↗ TerRa“ — pri slnečných zatmeniach odkaz na TerRa (2D mapa) v okamihu maxima s tieňom Mesiaca na glóbuse; neobsahuje miesto narodenia. V paneli „Zatmenie na vašom mieste — 2027“: ten istý odkaz, v miestnom maxime, s vybraným miestom (zaokrúhleným na ~1 km) ako „Moja poloha“.

### 1.1.0 — 2026-10-14
- Nové: panel „Zatmenie 2. augusta 2027 na vašom mieste“ (miestne podmienky, odpočítavanie + skúška, export `.ics`, kontrolný zoznam, jednoduchá SVG mapa pásu, GPS s dvojkrokovým súhlasom); cyklus jazykov RO/EN/HU/DE pre nové funkcie; `FFF.ephem` a `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (91 kontrol). Porovnanie pred/po pri 1280×800: úvodná stránka sa viditeľne nezmenila (0 pixelov s rozdielom nad prahom; panel je predvolene zatvorený), takže snímka obrazovky sa nezmenila.

- 1.0.0 — 2026-10-12: v aplikácii sa zobrazuje verzia a dátum poslednej aktualizácie
- Kolo 7: časové pásmo už nezostáva prázdne, kým sa nestlačí tlačidlo návrhu: vyplní sa automaticky (z databázy IANA) pri zmene dátumu/času/mesta, pokiaľ nebolo zadané ručne.
- Pridaná tabuľka „Nadchádzajúce zatmenia vo vašich domoch“ (RO/EN); CSP: `script-src` podľa hashu SHA-256, bez `'unsafe-inline'`.
- Samokontrola jadra (11.10.2026, lokálny výpočet, nie externá efemerida): Slnko vypočítané pre zatmenia z 8.04.2024, 2.10.2024 a 2.08.2027 pripadá na ~19°24′ Barana, ~10°04′ Váh, ~9°55′ Leva, čo je v súlade so znamením a stupňom, v ktorých sú tieto zatmenia známe; overenie voči externej efemeride zostáva nevyriešené.
- Formulár a výsledky sú obalené v `<main>` (orientačný bod prístupnosti); axe-core: 0 porušení pri 1280 a 360 px.
- Predvolené zatmenie v zozname sa vyberá dynamicky (najnovšie minulé vzhľadom na aktuálny dátum); zoznam 212 zatmení NASA nebol upravený.
- Nevyriešené: referenčný výsledok (dom V pre zatmenie z 2. októbra 2024) sa nepodarilo nezávisle znova overiť, pretože pracovné prostredie nemá externú efemeridu.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokálny Chromium, sieť zablokovaná; `tests/_lib.mjs` obsahuje spoločné pomocné funkcie). Referenčné hodnoty sú v `tests/ref-c3a.json`: miestne podmienky pre 10 referenčných miest (kontakty C1–C4, trvanie, zakrytie, výška Slnka; JPL DE421, z `fff-kit/test/ref`), časy východu/západu/prechodu (Slnko, Mesiac; 5 miest × 4 dátumy), 56 okamihov fáz a 54 polôh alt/az, vypočítaných nezávisle pomocou **pyephem 4.2.1** (použitý iba offline na vytvorenie čísel; nie je súčasťou aplikácie). Každý test má prah zapísaný v kóde; test prístupnosti (axe-core, `bypassCSP`) beží aj v otvorených dialógoch/paneloch, pri 1280×800 a 360×740.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači.

## Licencia

MIT — pozri súbor LICENSE. Tretie strany: obrys kontinentov v novom paneli pochádza z Natural Earth (verejná doména), rozriedený; `FFF.ephem` a `fff-kit` sú kódom autora.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Offline aplikácia v jedinom súbore, ktorá zistí, do ktorého natálneho domu (celé znamenia, rovnaké alebo Placidus) padne slnečné/mesačné zatmenie, pre 212 zatmení v rokoch 2024–2070 (overené voči katalógom NASA). Lokálny výpočet, bez úložiska a siete. Astrológia nemá vedecké overenie; výklady sú symbolické.
