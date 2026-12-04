# ECLIPSA — váš dům při zatmění Slunce nebo Měsíce

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** úplně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Aplikace v jediném souboru, která na základě vašich údajů o narození zjistí, do kterého natálního astrologického domu zatmění spadá (212 zatmění v letech 2024–2070).

**Naživo:** https://chiuta.github.io/ECLIPSA/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Místní astronomický výpočet (Slunce, Měsíc, ascendent, MC, domy) a symbolické texty pro každý dům. **Astrologie nemá vědecké potvrzení**: výklady jsou zamyšlení/zábava, nikoli předpovědi ani lékařská, finanční či právní rada.

## Funkce

- Deklarované systémy domů: celé znamení (výchozí), stejné domy, Placidus. Bez času narození: sluneční horoskop (celé znamení).
- Přibližný čas (interval, i přes půlnoc): zobrazí všechny možné domy.
- Seznam zatmění je ověřen podle katalogu NASA (data a typy: 106 slunečních + 106 měsíčních, všechny odpovídají); je možné zadat vlastní zatmění.
- Kolo ve formátu SVG, kopírování/stažení výsledku, RO/EN.
- „Nadcházející zatmění ve vašich domech": po výpočtu rozbalovací tabulka s následujícími 12 zatměními (po dnešním datu, z přiloženého seznamu NASA) a natálním domem, do kterého každé spadá, se stejnými údaji o narození a stejným systémem domů (pro přibližný čas se použije střed intervalu s poznámkou; bez času sluneční horoskop).
- Návrh časového pásma z databáze IANA prohlížeče (historický letní čas); pole se vyplní samo, když zvolíte datum, čas nebo město, a zůstává upravitelné (ručně napsaná hodnota se už nepřepisuje); tlačítko „Navrhnout…" ho kdykoli přepočítá.

## Nové funkce (1.1.0)

Rozbalovací panel „Úplné zatmění Slunce 2. srpna 2027 — na vašem místě" pod výsledky (zmenšená verze panelu z Eclipsa-2027), počítaný lokálně pomocí `FFF.ephem`:

- **Místní podmínky:** kontakty C1, C2, maximum, C3, C4 (UTC a místní čas, je-li časové pásmo známé), magnituda, zákryt, trvání úplnosti a částečné fáze, výška/azimut Slunce, poloha vůči pásu úplnosti. Místo: hledání v seznamu měst aplikace (Rumunsko a města po celém světě), souřadnice `lat, lon`, tlačítko „Použít místo z formuláře" (již vyplněná zeměpisná šířka/délka) nebo GPS.
- **GPS s výslovným dvoukrokovým souhlasem** (potvrzení na stránce, poté jediný požadavek); nic se neukládá ani neodesílá.
- **Odpočet** do dalšího kontaktu a tlačítko „Zkouška" (simulované hodiny, začínají 30 s před C2/maximem).
- **Export `.ics`** (událost C1–C4 a pro úplnost C2–C3; volitelné alarmy).
- **Kontrolní seznam pro bezpečné pozorování** (s postupem; neukládá se).
- **Jednoduchá mapa pásu:** SVG s decimovaným obrysem Natural Earth (pobřeží a hranice) (≈ 14 KB, volné dílo), pás úplnosti a středová čára vypočtené pomocí `FFF.ephem`, bod globálního maxima a vaše poloha. Není to interaktivní mapa a nemá dlaždicové pozadí; obrys je hrubý (decimovaný) a nehodí se k nalezení přesného místa.
- Rozhraní má 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU), volených v přepínači jazyků. Dlouhé výkladové texty zůstávají v RO/EN (v ostatních jazycích se zobrazí angličtina). Překlady fr/it/es/pt/de/hu jsou **automatické a nebyly ověřeny rodilými mluvčími**.

## Návod k použití

1. Vyplňte datum a (volitelně) čas narození; zvolte město nebo souřadnice.
2. Stiskněte „Navrhnout časové pásmo" (můžete ho ručně opravit).
3. Zvolte systém domů a zatmění.
4. Stiskněte „Vypočítat".

## Soukromí a síť

- Nepoužívá úložiště, cookies ani účty; žádný externí hostitel (CSP `connect-src 'none'`). Data nikdy neopustí zařízení.
- Oprávnění: žádná při spuštění; poloha jen na výslovnou žádost, po potvrzení na stránce.

- 1.1.0: **geolokace** se používá, jen pokud stisknete „Použít mou polohu (GPS)" a potvrdíte na stránce. Export `.ics` se stahuje lokálně přes `Blob`. Nejsou žádné nové síťové požadavky. `fff-kit` (`core`, `label`, `bundle`, `ephem`) přidává tlačítko průhlednosti; aplikace nic nezapisuje do úložiště (0 klíčů při spuštění).
## Omezení a upozornění

- Přesnost, **změřená** na 500 datech v letech 1900–2050 oproti JPL DE421 (zdánlivá ekliptikální délka): Slunce průměr 0,4′, max. 1,1′ (≈0,02°); Měsíc průměr 4,7′, 95. percentil 11,4′, max. 19,6′ (≈0,33°). Ascendent a domy (600 dat a míst, zeměpisná šířka ≤ 65°, oproti nezávislé geometrické definici se zdánlivým hvězdným časem a skutečnou šikmostí ekliptiky, IAU 2006/2000A): ascendent průměr 0,20′, p95 0,41′, max. 2,05′ (≈0,03°); MC max. 0,31′; hroty Placidus průměr 0,18′, max. 0,81′; stejný dům v 600/600 případech (Placidus, stejné domy, celé znamení). Časy zatmění jsou zaokrouhleny na minutu (±2 min, bez praktického vlivu).
- Placidus není definován nad ~66° zeměpisné šířky (aplikace odmítne); nad 89,5° ascendent neexistuje.
- Časové pásmo: před ~1970 a v den změny času zkontrolujte ručně; datum narození ≥ 1900.
- Astrologie nemá vědecký základ.

- **Nové funkce, skutečná omezení.** Stejná jako v Eclipsa-2027: kontakty se počítají pro hladinu moře (shoda s referencí DE421: ≈ 1 s v maximu, ≤ 3 s u kontaktů na 10 místech; ΔT ≈ ±1 s nejisté v roce 2027), bez terénu a bez profilu okraje Měsíce; trvání úplnosti na okraji pásu je velmi citlivé. Odpočet používá hodiny zařízení. Není to bezpečnostní nástroj a neposkytuje lékařskou radu; filtry ISO 12312-2 zůstávají povinné.
- Stávající astrologický výpočet (domy, zatmění NASA 2024–2070) **nebyl** nahrazen `FFF.ephem` a nebyl upraven; nový panel je na něm nezávislý. Seznam měst neobsahuje místa na dráze úplnosti v Africe (Luxor, Cádiz): použijte souřadnice.
## Změřená přesnost astrologického jádra (2026-10-27)

Dřívější tvrzení „přesnost řádu 0,01–0,1°" nebylo podloženo měřením a bylo nahrazeno. Metoda: vlastní funkce aplikace `sunLongitude` a `moonLongitude` (redukované vzorce Meeus / Astronomical Almanac) byly spuštěny v headless Chromiu na 500 pseudonáhodných datech mezi lety 1900 a 2050 (pevné semínko) a porovnány se zdánlivou geocentrickou ekliptikální délkou data vypočtenou z JPL DE421 (`jplephem` + balíček `de421`; světelná doba, aberace, precese-nutace IAU 2006/2000A; ΔT ze Skyfield). Výsledek (absolutní chyba, úhlové minuty): **Slunce** průměr 0,44′, 95. percentil 0,86′, max. 1,06′ (≈0,02°); **Měsíc** průměr 4,7′, 95. percentil 11,4′, max. 19,6′ (≈0,33°). **Ascendent, MC a domy (přidáno 2026-10-27, 2.0.2):** vlastní funkce aplikace `obliquity`, `gmst`, `ascMC`, `placidusCusps`, `equalHouse` a `wholeSignHouse` byly spuštěny na 600 pseudonáhodných datech (1900–2050, pevné semínko) a místech (zeměpisná délka −180…180°, šířka −65…65°) a porovnány s nezávislou referencí: zdánlivý hvězdný čas a skutečná šikmost ekliptiky z ERFA (IAU 2006/2000A; ΔT ze Skyfield) a *geometrická definice* každého bodu řešená numericky (ascendent = bod ekliptiky na východním obzoru; hroty Placidus = body ekliptiky, jejichž hodinový úhel je 1/3 nebo 2/3 jejich polodenního oblouku), nikoli uzavřený vzorec, který aplikace používá. Výsledek (úhlové minuty): ascendent průměr 0,20′, 95. percentil 0,41′, max. 2,05′ (≈0,03°; max. 0,47′ pod 45° šířky, 0,94′ při 45–60°, 2,05′ při 60–65°); MC max. 0,31′; hroty Placidus průměr 0,18′, max. 0,81′; pro náhodné cílové délky bylo číslo domu stejné v 600/600 případech pro Placidus, stejné domy i celé znamení (jiný dům nastane jen tehdy, když délka leží v rozmezí několika úhlových minut od hrotu). Zbytek je řádu nutace (aplikace používá střední hvězdný čas a střední šikmost ekliptiky). Reprodukovatelné: `tests/precizie-ascendent.test.mjs` znovu spouští aplikaci proti uložené referenci `tests/data/asc-ref.json`; `tools/` obsahuje generátor (Python: `pyerfa`, `skyfield`, `numpy`). Měří to shodu se standardní definicí úhlů, nikoli s nějakým konkrétním astrologickým softwarem, a hranice domů závisejí na zvoleném systému. NASA JPL Horizons nebyl z použitého prostředí dostupný, proto byl použit samotný DE421 (efemerida, na níž Horizons stojí). Údaje o načasování zatmění (≈3 s oproti DE421) jsou ty, které jsou již v aplikaci zdokumentovány.

## Historie / Seznam změn

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.3.2 — 2026-10-22
- Přepínače a zaškrtávací políčka o velikosti 24 px; malý text zvětšen na 12 px.

### 1.2.0 — 2026-10-19
- Nové: „↗ TerRa" — u slunečních zatmění odkaz na TerRa (2D mapa) v okamžiku maxima, se stínem Měsíce na zeměkouli; neobsahuje místo narození. V panelu „Zatmění na vašem místě — 2027": stejný odkaz v místním maximu, s vybraným místem (zaokrouhleno na ~1 km) jako „Moje poloha".

### 1.1.0 — 2026-10-14
- Nové: panel „Zatmění 2. srpna 2027 na vašem místě" (místní podmínky, odpočet + zkouška, export `.ics`, kontrolní seznam, jednoduchá SVG mapa pásu, GPS s dvoukrokovým souhlasem); cyklus jazyků RO/EN/HU/DE pro nové funkce; `FFF.ephem` a `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (91 kontrol). Porovnání před/po při 1280×800: úvodní stránka vizuálně beze změny (0 pixelů s rozdílem nad prahem; panel je ve výchozím stavu zavřený), snímek obrazovky se proto nezměnil.

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci
- Kolo 7: časové pásmo už nezůstává prázdné, dokud se nestiskne tlačítko návrhu: vyplní se automaticky (z databáze IANA) při změně data/času/města, pokud nebylo napsáno ručně.
- Přidána tabulka „Nadcházející zatmění ve vašich domech" (RO/EN); CSP: `script-src` pomocí hashe SHA-256, bez `'unsafe-inline'`.
- Samokontrola jádra (11. 10. 2026, lokální výpočet, nikoli externí efemerida): Slunce vypočtené pro zatmění z 8. 4. 2024, 2. 10. 2024 a 2. 8. 2027 vychází na ~19°24′ Berana, ~10°04′ Vah, ~9°55′ Lva, což odpovídá znamení a stupni, v nichž tato zatmění jsou známa; ověření podle externí efemeridy zůstává nevyřešeno.
- Formulář a výsledky jsou obaleny v `<main>` (přístupnostní orientační bod); axe-core: 0 porušení při 1280 a 360 px.
- Výchozí zatmění v seznamu se volí dynamicky (nejnovější minulé zatmění vzhledem k aktuálnímu datu); seznam 212 zatmění NASA nebyl upraven.
- Nevyřešeno: referenční výsledek (dům V pro zatmění z 2. října 2024) se nepodařilo znovu nezávisle ověřit, protože pracovní prostředí nemá externí efemeridu.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokální Chromium, síť zablokována; `tests/_lib.mjs` obsahuje sdílené pomocné funkce). Referenční hodnoty jsou v `tests/ref-c3a.json`: místní podmínky pro 10 referenčních míst (kontakty C1–C4, trvání, zákryt, výška Slunce; JPL DE421, z `fff-kit/test/ref`), časy východu/západu/průchodu (Slunce, Měsíc; 5 míst × 4 data), 56 okamžiků fází a 54 poloh alt/az, vypočtených nezávisle pomocí **pyephem 4.2.1** (používán jen offline ke generování čísel; není součástí aplikace). Každý test má svůj práh zapsaný v kódu; test přístupnosti (axe-core, `bypassCSP`) běží i v otevřených dialozích/panelech, při 1280×800 a 360×740.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete ho v prohlížeči.

## Licence

MIT — viz soubor LICENSE. Třetí strany: obrys kontinentů v novém panelu pochází z Natural Earth (volné dílo), decimovaný; `FFF.ephem` a `fff-kit` jsou autorův kód.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Offline aplikace v jediném souboru, která zjistí, do kterého natálního domu (celé znamení, stejné domy nebo Placidus) spadá sluneční/měsíční zatmění, pro 212 zatmění v letech 2024–2070 (ověřeno podle katalogů NASA). Místní výpočet, žádné úložiště ani síť. Astrologie nemá vědecké potvrzení; výklady jsou symbolické.
