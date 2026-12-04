# ECLIPSA — küneş yaki ay tutulmasında sizin eviñiz

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.2.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam (areket ağı soraman yoq)

Yüzey tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Doğuv malümatlarıñıznen tutulmanıñ natal astrologik evniñ qaysısına tüşkenini tapqan bir dosyeli ilova (2024–2070 senelerinde 212 tutulma).

**Canlı:** https://chiuta.github.io/ECLIPSA/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Yerli astronomik hesaplama (Küneş, Ay, yükselici derece, MC, evler) ve er bir ev içün alametli metinler. **Astrologiyanıñ ilmiy tasdığı yoqtır**: añlatmalar tefekkür/eglence içündir, kehanet degil ve tıbbiy, malî yaki hukukiy teklif degil.

## İmkânlar

- Beyan etilgen ev sistemleri: bütün alametler (ög-ayırılğan), eşit evler, Placidus. Doğuv saatisiz: küneş haritası (bütün alametler).
- Taqribiy saat (aralıq, geceyarısını keçken de): mümkün olğan bütün evlerni köstere.
- Tutulmalar cedveli NASA kataloğınen tekşerilgen (tarihler ve türler: 106 küneş + 106 ay, hepsi oña uyğun); özbaşına tutulma qoşmaq mümkün.
- SVG çember, neticeni kopiyalamaq/endirmek, RO/EN.
- "Evleriñizdeki kelecek tutulmalar": hesaplamadan soñ, bugünki tarihten soñraki 12 tutulmanıñ (kirgizilgen NASA cedvelinden) ve er biriniñ tüşken natal eviniñ cedveli (açılıp yığılğan); doğuv malümatları ve ev sistemi oquşlı (taqribiy saat içün aralıqnıñ ortası qullanıla, izaat ile; saatsiz — küneş haritası).
- Saat qoşağı teklifi brauzerniñ IANA bazasından (tarihiy yaz saati); saha tarihni, saatni yaki şeerni sayığanıñızda ozü toldırıla ve tüzetilüvge açıq qala (qolnen yazılğan qıymet artıq üstüne yazılmay); "Teklif et…" töğmesi ğer vaqıt onı yañıdan hesaplay.

## Yañı imkânlar (1.1.0)

Neticeniñ astında açılıp yığılğan "2027 senesi 2 avgust tamam Küneş tutulması — sizniñ yeriñizde" paneli (Eclipsa-2027deki oña kiçik nusha), `FFF.ephem` ile yerli hesaplanğan:

- **Yerli şartlar:** C1, C2, maksimum, C3, C4 temasları (UTC ve, saat qoşağı belli olsa, yerli saat), büyüklik, qaplanuv, tamamlıqnıñ ve qısmiy fazanıñ devamlılığı, Küneşniñ yüksekligi/azimutı, tamamlıq şeridine nisbeten vaziyet. Yer: ilovanıñ şeer cedvelinde izleme (Romaniya ve dünya şeerleri), `lat, lon` koordinatları, "Formadaki yerni qullan" töğmesi (enli/boyu toldırılğan) yaki GPS.
- **Açıq eki adımlı razılıqlı GPS** (sayfada tasdıqlama, soñra bir istek); hiç bir şey saqlanmay ve yollanmay.
- Soñraki temasqa **keri sayuv** ve "Prova" töğmesi (taqlit saat, C2/maksimumdan 30 san. evvel başlay).
- **`.ics` ihracı** (C1–C4 hadisesi ve tamamlıq içün C2–C3; istege köre sesli eşaretler).
- **Emin közetüv içün kontrol cedveli** (ilerleyiş ile; saqlanmay).
- **Şeridniñ sade haritası:** Natural Earth ihata sızığınıñ azaltılğan nusxasınen SVG (deñiz qıyılarını ve sıñırlarnı) (≈ 14 KB, umumiy mal), `FFF.ephem` ile hesaplanğan tamamlıq şeridi ve merkeziy sızıq, global maksimum noqtası ve sizniñ yeriñiz. Bu interaktiv xarita degil ve plitka fonı yoqtır; ihata sızığı iri (azaltılğan) ve anıq yerni tapmaq içün yaramay.
- Yüzde 8 til bar (RO, EN, FR, IT, ES, PT, DE, HU), til saylavcısından saylana. Uzun añlatma metinleri RO/EN tilinde qala (qalğan tillerde İngilizce kösterile). fr/it/es/pt/de/hu tercimeleri **avtomatik ve ana til sahipleri tarafından tekşerilmegen**.

## Qullanıcı rehberi

1. Doğuv tarihini ve (istege köre) saatini toldırıñız; şeerni yaki koordinatlarnı saylañız.
2. "Saat qoşağını teklif et" töğmesine basıñız (qolnen tüzetmek mümkün).
3. Ev sistemini ve tutulmanı saylañız.
4. "Hesapla" töğmesine basıñız.

## Mahremiylik ve ağ

- Hiç bir saqlav, cookie yaki hesap qullanılmay; haricî host yoq (CSP `connect-src 'none'`). Malümatlar cihazdan çıqmay.
- İcazetler: başlanğanda hiç biri yoq; yer yalıñız açıq istek ile, sayfada tasdıqlağandan soñ.

- 1.1.0: **geolokatsiya** yalıñız "Yerimni qullan (GPS)" töğmesine basıp sayfada tasdıqlağanıñızda qullanıla. `.ics` ihracı `Blob` vastasınen yerli endirile. Yañı ağ istekleri yoq. `fff-kit` (`core`, `label`, `bundle`, `ephem`) şeffaflıq töğmesini qoşa; ilova hiç bir şey saqlamay (başlanğanda 0 açar).
## Çeklemeler ve ihtarlar

- Aniqlıq, 1900–2050 seneleri arasında 500 tarihte JPL DE421ge qarşı **ölçülgen** (körünken ekliptik boylam): Küneş ortaça 0.4′, azamiy 1.1′ (≈0.02°); Ay ortaça 4.7′, 95-nci persentil 11.4′, azamiy 19.6′ (≈0.33°). Yükselici derece ve evler (600 tarih ve yer, enlik ≤ 65°, körünken yıldız vaqıtı ve aqiqiy eğiklik, IAU 2006/2000A ile müstaqil geometrik tarifke qarşı): yükselici derece ortaça 0.20′, p95 0.41′, azamiy 2.05′ (≈0.03°); MC azamiy 0.31′; Placidus uçları ortaça 0.18′, azamiy 0.81′; 600/600 halda oquşlı ev (Placidus, eşit, bütün alametler). Tutulma vaqıtları daqiqağa qadar yuvarlaqlanğan (±2 daq., amelde tesiri yoq).
- Placidus ~66° enlikten yuqarıda tarif etilmegen (ilova ret ete); 89.5°den yuqarıda yükselici derece yoq.
- Saat qoşağı: ~1970den evvel ve saat deñiştirilgen künde qolnen tekşeriñiz; doğuv tarihi ≥ 1900.
- Astrologiyanıñ ilmiy esası yoqtır.

- **Yañı imkânlar, aqiqiy çeklemeler.** Eclipsa-2027 ile oquşlı: temaslar deñiz seviyesi içün hesaplanğan (DE421 mercii ile oyğunlıq: maksimumda ≈ 1 san., 10 yerde temaslarda ≤ 3 san.; 2027 senesinde ΔT ≈ ±1 san. belgisiz), rel'efsiz ve Ay limbınıñ profilisiz; şerit qıyısında tamamlıq devamlılığı pek hassas. Keri sayuv cihaz saatını qullana. Bu emniyet vasıtası degil ve tıbbiy teklif bermey; ISO 12312-2 süzgüçleri mecburiy qala.
- Mevcut astrologik hesaplama (evler, 2024–2070 NASA tutulmaları) `FFF.ephem` ile deñiştirilmedi ve tüzetilmedi; yañı panel ondan müstaqil. Şeer cedvelinde Afrikadaki tamamlıq yolunda yerler yoq (Luksor, Kadis): koordinatlarnı qullanıñız.
## Astrologiya motorınıñ ölçülgen aniqlığı (2026-10-27)

Evvelki "0.01–0.1° derecesinde aniqlıq" ifadesi ölçüv ile tasdıqlanmağan edi ve deñiştirildi. Usul: ilovanıñ öz `sunLongitude` ve `moonLongitude` fonksiyaları (azaltılğan Meeus / Astronomical Almanac formulaları) başsız Chromiumde 1900–2050 arasında 500 psevdotesadüfiy tarihte işletildi ve JPL DE421den (`jplephem` + `de421` paketi; yarıq vaqıtı, aberatsiya, IAU 2006/2000A presessiya-nutatsiya; ΔT Skyfielddan) hesaplanğan tarihniñ körünken geosentrik ekliptik boylamınen mukayese etildi. Netice (mutlaq hata, yay daqiqaları): **Küneş** ortaça 0.44′, 95-nci persentil 0.86′, azamiy 1.06′ (≈0.02°); **Ay** ortaça 4.7′, 95-nci persentil 11.4′, azamiy 19.6′ (≈0.33°). **Yükselici derece, MC ve evler (2026-10-27 tarihinde qoşuldı, 2.0.2):** ilovanıñ öz `obliquity`, `gmst`, `ascMC`, `placidusCusps`, `equalHouse` ve `wholeSignHouse` fonksiyaları 600 psevdotesadüfiy tarihte (1900–2050, sabit tohum) ve yerde (boylam −180…180°, enlik −65…65°) işletildi ve müstaqil mercii ile mukayese etildi: ERFAdan körünken yıldız vaqıtı ve aqiqiy eğiklik (IAU 2006/2000A; ΔT Skyfielddan) ve er noqtanıñ *geometrik tarifi* sayılar ile çözülgen (yükselici derece = şarq ufuqtaki ekliptika noqtası; Placidus uçları = saat burçı yarım yayınıñ 1/3 yaki 2/3 olğan ekliptika noqtaları), ilova qullanğan yabıq formula degil. Netice (yay daqiqaları): yükselici derece ortaça 0.20′, 95-nci persentil 0.41′, azamiy 2.05′ (≈0.03°; 45° enlikten aşağıda azamiy 0.47′, 45–60°de 0.94′, 60–65°de 2.05′); MC azamiy 0.31′; Placidus uçları ortaça 0.18′, azamiy 0.81′; tesadüfiy maqsat boylamları içün ev nomeri 600/600 halda Placidus, eşit evler ve bütün alametler içün oquşlı edi (başqa ev yalıñız boylam uçtan bir qaç yay daqiqası yaqın olğanda çıqa). Qalğan hata nutatsiya derecesinde (ilova ortaça yıldız vaqıtını ve ortaça eğikligini qullana). Tekrarlanabilir: `tests/precizie-ascendent.test.mjs` ilovanı saqlanğan `tests/data/asc-ref.json` mercii ile yañıdan işlete; `tools/` içinde generator bar (Python: `pyerfa`, `skyfield`, `numpy`). Bu burçlarnıñ standart tarifinen oyğunlıqnı ölçey, belli bir astrologik programmağa degil, ve ev sıñırları saylanğan sistemge bağlı. NASA JPL Horizons qullanılğan muitten ulaşılmadı, bunıñ içün DE421 (Horizons artındaki efemerida) qullanıldı. Tutulma vaqıtları (DE421ge qarşı ≈3 san.) ilovada evvelden belgilengen kibi.

## Tarih / Deñişiklikler jurnalı

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: tuşuv maqsatları ve eñ kiçik metin ölçüsi.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: 600 000 iterasiyalı PBKDF2, clickjackingke qarşı qorçalav.

### 1.3.2 — 2026-10-22
- 24 px radio töğmeler ve bayraqçıqlar; kiçik metin 12 px'ge kötürildi.

### 1.2.0 — 2026-10-19
- Yañı: "↗ TerRa" — küneş tutulmaları içün maksimum anında Ayıñ globusta kölegesi ile TerRa (2D xarita) baylanışı; doğuv yerini ihtiva etmey. "Tutulma sizniñ yeriñizde — 2027" panelinde: oquşlı baylanış, yerli maksimumda, saylanğan yer (~1 km'ge qadar yuvarlaqlanğan) "Menim yerim" olaraq.

### 1.1.0 — 2026-10-14
- Yañı: "2027 senesi 2 avgust tutulması sizniñ yeriñizde" paneli (yerli şartlar, keri sayuv + prova, `.ics` ihracı, kontrol cedveli, şeridniñ sade SVG xaritası, eki adımlı razılıqlı GPS); yañı imkânlar içün RO/EN/HU/DE til ciklı; `FFF.ephem` ve `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (91 tekşerüv). 1280×800de evvel/soñ mukayese: başlanğıç sayfa körünür deñişmedi (eşikten yuqarı farqlı 0 piksel; panel ög-ayırılğan olaraq yabıq), onıñ içün ekran körünişi deñişmedi.

- 1.0.0 — 2026-10-12: versiya ve soñki yañartuv tarihi ilovada kösterile
- 7-nci raund: saat qoşağı artıq teklif töğmesine basılğanğa qadar boş qalmay: tarih/saat/şeer deñişkende (IANA bazasından) ozü toldırıla, qolnen yazılmağan müddetçe.
- "Evleriñizdeki kelecek tutulmalar" cedveli qoşuldı (RO/EN); CSP: `script-src` SHA-256 hash ile, `'unsafe-inline'` olmadan.
- Motornıñ özünitekşerüvi (11.10.2026, yerli hesaplama, haricî efemerida degil): 08.04.2024, 02.10.2024 ve 02.08.2027 tutulmaları içün hesaplanğan Küneş ~19°24′ Qoç, ~10°04′ Terezi, ~9°55′ Arslan noqtalarına tüşe, bu tutulmalar belli olğan alametke ve dereceye oyğun; haricî efemeridağa qarşı tekşerüv çözülmegen qala.
- Forma ve neticeler `<main>` içine alındı (erişilebilirlik işaretçisi); axe-core: 1280 ve 360 pikselde 0 ihlâl.
- Cedveldeki ög-ayırılğan tutulma dinamik saylana (ağımdaki tarihke nisbeten eñ soñki keçken tutulma); 212 NASA tutulması cedveli deñiştirilmedi.
- Çözülmegen: etalon netice (2024 senesi 2 oktyabr tutulması içün V ev) müstaqil tekşerilip olmadı, çünki çalışma muitinde haricî efemerida yoq.

## Sınavlar

`node tests/fff-r8.test.mjs` (`/opt/node-tools`dan Playwright, yerli Chromium, ağ bloklanğan; `tests/_lib.mjs` ğumumiy yardımcılarnı ihtiva ete). Mercii qıymetleri `tests/ref-c3a.json` içinde: 10 mercii yer içün yerli şartlar (C1–C4 temasları, devamlılıq, qaplanuv, Küneş yüksekligi; JPL DE421, `fff-kit/test/ref`den), tañ/batuv/keçüv vaqıtları (Küneş, Ay; 5 yer × 4 tarih), 56 faza anı ve 54 alt/az vaziyeti, **pyephem 4.2.1** ile müstaqil hesaplanğan (sanlarnı çıqarmaq içün yalıñız oflayn qullanıldı; ilovanıñ parçası degil). Er sınavnıñ eşigi kodta yazılğan; erişilebilirlik sınavı (axe-core, `bypassCSP`) açıq diyalog/panellerde de, 1280×800 ve 360×740de işley.

## Yerli / oflayn işletüv

`index.html` dosyesini endiriñiz ve brauzerde açıñız.

## Lisenziya

MIT — LICENSE dosyesine baqıñız. Üçünci taraflar: yañı paneldeki qıtalarnıñ ihata sızığı Natural Earth'ten (umumiy mal), azaltılğan; `FFF.ephem` ve `fff-kit` müellifniñ kodudır.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Qısqa mazmun

Küneş/ay tutulmasınıñ qaysı natal evge (bütün alametler, eşit yaki Placidus) tüşkenini tapqan oflayn bir dosyeli ilova, 2024–2070 senelerindeki 212 tutulma içün (NASA kataloglarınen tekşerilgen). Yerli hesaplama, saqlav ve ağ yoq. Astrologiyanıñ ilmiy tasdığı yoqtır; añlatmalar simvolikdir.
