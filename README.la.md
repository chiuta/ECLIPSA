# ECLIPSA — domus tua in defectu solis vel lunae

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.3 · **Postrema renovatio:** die 22 mensis Novembris 2026

**Status:** stabilis · **Sine rete:** omnino (nullae rogationes retis)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Applicatio unius fasciculi, quae invenit in qua domo astrologica natali defectus cadat (212 defectus annorum 2024–2070), ex datis tuae nativitatis.

**In directo:** https://chiuta.github.io/ECLIPSA/

![Imago tabulae](screenshot.en.png)

## Quid sit

Computatio astronomica localis (Sol, Luna, ascendens, MC, domus) et textus symbolici pro unaquaque domo. **Astrologia validationem scientificam non habet**: interpretationes sunt meditatio/oblectatio, non praedictiones neque consilia medica, oeconomica vel iuridica.

## Facultates

- Systemata domorum declarata: signa tota (praeposita), domus aequales, Placidus. Sine hora nativitatis: tabula solaris (signa tota).
- Hora approximata (intervallum, etiam per mediam noctem): omnes domos possibiles ostendit.
- Index defectuum cum catalogo NASA collatus est (dies et genera: 106 solares + 106 lunares, omnes congruunt); defectus proprius adhiberi potest.
- Rota SVG, exscriptio/depositio eventus, RO/EN.
- „Defectus futuri in domibus tuis“: post computationem, tabula replicabilis cum proximis 12 defectibus (post diem hodiernum, ex indice NASA inclusi) et domo natali in qua quisque cadit, isdem datis nativitatis et eodem systemate domorum (pro hora approximata punctum medium intervalli adhibetur, cum nota; sine hora, tabula solaris).
- Suggestio zonae horariae ex base IANA navigatri (tempus aestivum historicum); campus ipse impletur cum diem, horam vel urbem eligis et emendabilis manet (valor manu scriptus non iam supprimitur); pulsator „Suggere…“ eam quovis tempore recomputat.

## Facultates novae (1.1.0)

Tabula replicabilis „Defectus totalis solis die 2 Augusti 2027 — in loco tuo“, sub eventibus (exemplum parvum eius quae est in Eclipsa-2027), localiter computata per `FFF.ephem`:

- **Condiciones locales:** contactus C1, C2, maximum, C3, C4 (UTC et hora localis cum zona horaria nota est), magnitudo, obscuratio, duratio totalitatis et phasis partialis, altitudo/azimuth Solis, positio respectu zonae totalitatis. Locus: quaestio in indice urbium applicationis (Romania et urbes toto orbe), coordinatae `lat, lon`, pulsator „Utere loco ex formula“ (latitudo/longitudo iam impletae) vel GPS.
- **GPS cum consensu expresso duobus gradibus** (confirmatio in pagina, deinde una rogatio); nihil servatur neque mittitur.
- **Numeratio retrograda** ad proximum contactum et pulsator „Exercitatio“ (horologium simulatum, incipit 30 s ante C2/maximum).
- **Exportatio `.ics`** (eventus C1–C4 et, pro totalitate, C2–C3; monita optativa).
- **Index probationis pro observatione tuta** (cum progressu; non servatur).
- **Tabula simplex zonae:** SVG cum ambitu decimato Natural Earth (litora et fines) (≈ 14 KB, iuris publici), zona totalitatis et linea centralis per `FFF.ephem` computatae, punctum maximi globalis et locus tuus. Non est tabula interactiva neque fundum tegularum habet; ambitus est grossus (decimatus) nec ad locum exactum inveniendum aptus.
- Interfacies 8 linguas habet (RO, EN, FR, IT, ES, PT, DE, HU), ex selectore linguae electas. Textus interpretationis longi in RO/EN manent (in aliis linguis Anglice ostenduntur). Versiones fr/it/es/pt/de/hu sunt **automaticae et a locutoribus nativis non verificatae**.

## Manuale usoris

1. Imple diem et (optione) horam nativitatis; elige urbem vel coordinatas.
2. Preme „Suggere zonam horariam“ (manu emendare potes).
3. Elige systema domorum et defectum.
4. Preme „Computa“.

## Secretum et rete

- Nullam memoriam, crustula vel rationes adhibet; nullum hospitem externum (CSP `connect-src 'none'`). Data numquam e machina exeunt.
- Permissiones: nullae in initio; locus tantum ex rogatione expressa, post confirmationem in pagina.

- 1.1.0: **geolocatio** adhibetur tantum si premis „Utere loco meo (GPS)“ et in pagina confirmas. Exportatio `.ics` localiter per `Blob` deponitur. Nullae sunt novae rogationes retis. `fff-kit` (`core`, `label`, `bundle`, `ephem`) pulsatorem perspicuitatis addit; applicatio nihil in memoriam scribit (0 claves in initio).
## Limites et monita

- Praecisio, **mensurata** in 500 diebus annorum 1900–2050 contra JPL DE421 (longitudo ecliptica apparens): Sol medie 0.4′, max. 1.1′ (≈0.02°); Luna medie 4.7′, percentile nonagesimum quintum 11.4′, max. 19.6′ (≈0.33°). Ascendens et domus (600 dies et loca, latitudo ≤ 65°, contra definitionem geometricam independentem cum tempore sidereo apparenti et obliquitate vera, IAU 2006/2000A): ascendens medie 0.20′, p95 0.41′, max. 2.05′ (≈0.03°); MC max. 0.31′; cuspides Placidi medie 0.18′, max. 0.81′; eadem domus in 600/600 casibus (Placidus, aequales, signa tota). Tempora defectuum ad minutum rotundantur (±2 min, sine effectu practico).
- Placidus supra latitudinem ~66° non definitur (applicatio recusat); supra 89.5° ascendens non est.
- Zona horaria: manu verifica ante ~1970 et die mutationis horologii; dies nativitatis ≥ 1900.
- Astrologia fundamentum scientificum non habet.

- **Facultates novae, limites reales.** Eadem ac in Eclipsa-2027: contactus pro altitudine maris computantur (congruentia cum norma DE421: ≈ 1 s in maximo, ≤ 3 s in contactibus in 10 locis; ΔT ≈ ±1 s incertum anno 2027), sine terreno et sine profilo limbi Lunae; duratio totalitatis in margine zonae valde sensibilis est. Numeratio retrograda horologio machinae utitur. Instrumentum securitatis non est nec consilia medica dat; filtra ISO 12312-2 obligatoria manent.
- Computatio astrologica existens (domus, defectus NASA 2024–2070) per `FFF.ephem` **non** substituta est neque mutata; tabula nova ab ea independens est. Index urbium loca in itinere totalitatis in Africa non continet (Luxor, Cádiz): coordinatis utere.
## Praecisio mensurata machinae astrologicae (2026-10-27)

Assertio prior „praecisio ordinis 0.01–0.1°“ mensura non sustentabatur et substituta est. Methodus: functiones ipsius applicationis `sunLongitude` et `moonLongitude` (formulae reductae Meeus / Astronomical Almanac) in Chromium sine capite in 500 diebus pseudo-fortuitis inter 1900 et 2050 (semine fixo) exsecutae et cum longitudine ecliptica geocentrica apparenti diei, ex JPL DE421 computata (`jplephem` + fasciculus `de421`; tempus lucis, aberratio, praecessio-nutatio IAU 2006/2000A; ΔT ex Skyfield), collatae sunt. Eventus (error absolutus, minuta arcus): **Sol** medie 0.44′, percentile nonagesimum quintum 0.86′, max. 1.06′ (≈0.02°); **Luna** medie 4.7′, percentile nonagesimum quintum 11.4′, max. 19.6′ (≈0.33°). **Ascendens, MC et domus (additum 2026-10-27, 2.0.2):** functiones ipsius applicationis `obliquity`, `gmst`, `ascMC`, `placidusCusps`, `equalHouse` et `wholeSignHouse` in 600 diebus pseudo-fortuitis (1900–2050, semine fixo) et locis (longitudo −180…180°, latitudo −65…65°) exsecutae et cum norma independenti collatae sunt: tempus sidereum apparens et obliquitas vera ex ERFA (IAU 2006/2000A; ΔT ex Skyfield) et *definitio geometrica* cuiusque puncti numerice soluta (ascendens = punctum eclipticum in horizonte orientali; cuspides Placidi = puncta ecliptica quorum angulus horarius est 1/3 vel 2/3 semiarcus eorum), non formula clausa quam applicatio adhibet. Eventus (minuta arcus): ascendens medie 0.20′, percentile nonagesimum quintum 0.41′, max. 2.05′ (≈0.03°; max. 0.47′ infra latitudinem 45°, 0.94′ in 45–60°, 2.05′ in 60–65°); MC max. 0.31′; cuspides Placidi medie 0.18′, max. 0.81′; pro longitudinibus propositis fortuitis numerus domus idem erat in 600/600 casibus pro Placido, domibus aequalibus et signis totis (domus diversa oritur tantum cum longitudo intra pauca minuta arcus a cuspide iacet). Residuum est ordinis nutationis (applicatio tempore sidereo medio et obliquitate media utitur). Reproducibile: `tests/precizie-ascendent.test.mjs` applicationem iterum exsequitur contra normam servatam `tests/data/asc-ref.json`; `tools/` generatorem habet (Python: `pyerfa`, `skyfield`, `numpy`). Hoc congruentiam cum definitione normali angulorum metitur, non cum aliquo programmate astrologico particulari, et fines domorum a systemate electo pendent. NASA JPL Horizons ex ambitu adhibito attingi non poterat, itaque ipse DE421 (ephemeris post Horizons) adhibitus est. Numeri temporis defectuum (≈3 s contra DE421) sunt illi iam in applicatione documentati.

## Historia / Index mutationum

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo textus minima.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

### 1.3.2 — 2026-10-22
- Pulsatores radio et arcae selectionis 24 px; textus parvus ad 12 px auctus.

### 1.2.0 — 2026-10-19
- Novum: „↗ TerRa“ — pro defectibus solaribus, nexus ad TerRa (tabula 2D) in momento maximi, cum umbra Lunae in globo; locum nativitatis non continet. In tabula „Defectus in loco tuo — 2027“: idem nexus, in maximo locali, cum loco electo (ad ~1 km rotundato) ut „Locus meus“.

### 1.1.0 — 2026-10-14
- Novum: tabula „Defectus diei 2 Augusti 2027 in loco tuo“ (condiciones locales, numeratio retrograda + exercitatio, exportatio `.ics`, index probationis, tabula SVG simplex zonae, GPS cum consensu duobus gradibus); cyclus linguarum RO/EN/HU/DE pro facultatibus novis; `FFF.ephem` et `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (91 verificationes). Comparatio ante/post in 1280×800: pagina initialis visibiliter immutata (0 pixeles cum differentia supra limen; tabula praeposita clausa est), itaque imago tabulae non mutata est.

- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur
- Circuitus 7: zona horaria non iam vacua manet donec pulsator suggestionis premitur: automatice impletur (ex base IANA) cum dies/hora/urbs mutatur, dum manu scripta non est.
- Tabula „Defectus futuri in domibus tuis“ addita (RO/EN); CSP: `script-src` per hash SHA-256, sine `'unsafe-inline'`.
- Autoexamen machinae (11.10.2026, computatio localis, non ephemeris externa): Sol computatus pro defectibus diebus 8.04.2024, 2.10.2024 et 2.08.2027 cadit in ~19°24′ Arietis, ~10°04′ Librae, ~9°55′ Leonis, congruenter cum signo et gradu in quibus hi defectus noti sunt; verificatio contra ephemeridem externam insoluta manet.
- Forma et eventus in `<main>` involuti sunt (signum accessibilitatis); axe-core: 0 violationes in 1280 et 360 px.
- Defectus praepositus in indice dynamice eligitur (defectus praeteritus recentissimus respectu diei currentis); index 212 defectuum NASA non mutatus est.
- Insolutum: eventus normae (domus V pro defectu diei 2 Octobris 2024) iterum independenter verificari non potuit, quia ambitus laboris ephemeridem externam non habet.

## Probationes

`node tests/fff-r8.test.mjs` (Playwright ex `/opt/node-tools`, Chromium locale, rete impedito; `tests/_lib.mjs` adiumenta communia habet). Valores normae sunt in `tests/ref-c3a.json`: condiciones locales pro 10 locis normae (contactus C1–C4, duratio, obscuratio, altitudo Solis; JPL DE421, ex `fff-kit/test/ref`), tempora ortus/occasus/transitus (Sol, Luna; 5 loca × 4 dies), 56 momenta phasium et 54 positiones alt/az, independenter computata per **pyephem 4.2.1** (solum sine nexu adhibitum ad numeros generandos; pars applicationis non est). Quaeque probatio limen suum in codice scriptum habet; probatio accessibilitatis (axe-core, `bypassCSP`) etiam in dialogis/tabulis apertis exsequitur, in 1280×800 et 360×740.

## Exsecutio localis / sine rete

Depone `index.html` et in navigatro aperi.

## Licentia

MIT — vide fasciculum LICENSE. Tertiae partes: ambitus continentium in tabula nova ex Natural Earth (iuris publici) venit, decimatus; `FFF.ephem` et `fff-kit` sunt codex auctoris.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

Applicatio unius fasciculi sine rete, quae invenit in qua domo natali (signa tota, aequales vel Placidus) defectus solis/lunae cadat, pro 212 defectibus annorum 2024–2070 (cum catalogis NASA collatis). Computatio localis, sine memoria et sine rete. Astrologia validationem scientificam non habet; interpretationes sunt symbolicae.
