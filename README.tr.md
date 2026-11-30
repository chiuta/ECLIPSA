# ECLIPSA — güneş veya ay tutulmasındaki eviniz

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Doğum verilerinize dayanarak bir tutulmanın hangi natal astrolojik eve düştüğünü bulan tek dosyalık bir uygulama (2024–2070 arasındaki 212 tutulma).

**Canlı:** https://chiuta.github.io/ECLIPSA/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Yerel astronomik hesaplama (Güneş, Ay, yükselen, MC, evler) ve her ev için simgesel metinler. **Astrolojinin bilimsel bir doğrulaması yoktur**: yorumlar düşünme/eğlence amaçlıdır; tahmin değildir, tıbbi, mali veya hukuki tavsiye de değildir.

## Özellikler

- Desteklenen ev sistemleri: tam burç (varsayılan), eşit evler, Placidus. Doğum saati olmadan: güneş haritası (tam burç).
- Yaklaşık saat (gece yarısını aşan aralık dahil): olası tüm evleri gösterir.
- Tutulma listesi NASA kataloğuyla denetlenmiştir (tarihler ve türler: 106 güneş + 106 ay, hepsi uyuşuyor); özel bir tutulma girmek mümkündür.
- SVG çark, sonucu kopyalama/indirme, RO/EN.
- "Evlerinizdeki yaklaşan tutulmalar": hesaplamadan sonra, bugünün tarihinden sonraki (dahil edilen NASA listesinden) sonraki 12 tutulmayı ve her birinin düştüğü natal evi gösteren, aynı doğum verileri ve aynı ev sistemiyle hazırlanmış, açılıp kapanan bir tablo (yaklaşık saatte aralığın orta noktası kullanılır, bir notla; saat yoksa güneş haritası).
- Tarayıcının IANA veritabanından saat dilimi önerisi (tarihsel yaz saati uygulaması); alan, tarihi, saati veya şehri seçtiğinizde kendiliğinden dolar ve düzenlenebilir kalır (elle yazılan değerin üzerine bir daha yazılmaz); "Öner…" düğmesi onu istediğiniz zaman yeniden hesaplar.

## Yeni özellikler (1.1.0)

Sonuçların altında, açılıp kapanan bir panel: "2 Ağustos 2027 tam tutulması — bulunduğunuz yerde" (Eclipsa-2027'dekinin küçük bir sürümü), `FFF.ephem` ile yerel olarak hesaplanır:

- **Yerel koşullar:** C1, C2, maksimum, C3, C4 temasları (saat dilimi biliniyorsa UTC ve yerel saat), büyüklük, örtülme, tamlık ve kısmi evrenin süresi, Güneş'in yüksekliği/azimutu, tamlık şeridine göre konum. Konum: uygulamanın şehir listesinde arama (Romanya ve dünya şehirleri), `lat, lon` koordinatları, "Formdaki yeri kullan" düğmesi (zaten doldurulmuş enlem/boylam) veya GPS.
- **Açık iki adımlı onayla GPS** (sayfada onay, ardından tek bir istek); hiçbir şey kaydedilmez veya gönderilmez.
- Bir sonraki temasa **geri sayım** ve bir "Prova" düğmesi (simüle edilmiş saat, C2/maksimumdan 30 sn önce başlar).
- **`.ics` dışa aktarımı** (C1–C4 için bir etkinlik ve tamlık için C2–C3; isteğe bağlı alarmlar).
- **Güvenli gözlem için kontrol listesi** (ilerlemeyle; kaydedilmez).
- **Şeridin basit haritası:** sadeleştirilmiş Natural Earth ana hattıyla (kıyılar ve sınırlar) bir SVG (≈ 14 KB, kamu malı), `FFF.ephem` ile hesaplanan tamlık şeridi ve merkez çizgisi, küresel maksimum noktası ve sizin konumunuz. Etkileşimli bir harita değildir ve döşeme (tile) arka planı yoktur; ana hat kabadır (sadeleştirilmiştir) ve kesin bir yeri bulmak için uygun değildir.
- Arayüz 8 dildedir (RO, EN, FR, IT, ES, PT, DE, HU) ve dil seçicisinden seçilir. Uzun yorum metinleri RO/EN olarak kalır (diğer dillerde İngilizce gösterilir). fr/it/es/pt/de/hu çevirileri **otomatiktir ve anadili konuşanlarca doğrulanmamıştır**.

## Kullanım kılavuzu

1. Doğum tarihini ve (isteğe bağlı olarak) saatini girin; şehri veya koordinatları seçin.
2. "Saat dilimi öner"e basın (elle düzeltebilirsiniz).
3. Ev sistemini ve tutulmayı seçin.
4. "Hesapla"ya basın.

## Gizlilik ve ağ

- Depolama, çerez veya hesap kullanmaz; harici ana makine yoktur (CSP `connect-src 'none'`). Veriler cihazdan asla çıkmaz.
- İzinler: başlangıçta hiçbiri; konum yalnızca açık istek üzerine, sayfada onaydan sonra.

- 1.1.0: **konum bilgisi** yalnızca "Konumumu kullan (GPS)" düğmesine basıp sayfada onaylarsanız kullanılır. `.ics` dışa aktarımı bir `Blob` aracılığıyla yerel olarak indirilir. Yeni ağ isteği yoktur. `fff-kit` (`core`, `label`, `bundle`, `ephem`) şeffaflık düğmesini ekler; uygulama depolamaya hiçbir şey yazmaz (başlangıçta 0 anahtar).
## Sınırlar ve uyarılar

- Hassasiyet, 1900–2050 arasındaki 500 tarihte JPL DE421'e (görünür ekliptik boylam) karşı **ölçülmüştür**: Güneş ortalama 0,4′, en çok 1,1′ (≈0,02°); Ay ortalama 4,7′, 95. yüzdelik 11,4′, en çok 19,6′ (≈0,33°). Yükselen ve evler (600 tarih ve yer, enlem ≤ 65°, görünür yıldız zamanı ve gerçek eğiklik ile bağımsız bir geometrik tanıma karşı, IAU 2006/2000A): yükselen ortalama 0,20′, p95 0,41′, en çok 2,05′ (≈0,03°); MC en çok 0,31′; Placidus uçları ortalama 0,18′, en çok 0,81′; 600/600 durumda aynı ev (Placidus, eşit, tam burç). Tutulma zamanları dakikaya yuvarlanmıştır (±2 dk, pratik etkisi yok).
- Placidus yaklaşık 66° enlemin üzerinde tanımlı değildir (uygulama reddeder); 89,5° üzerinde yükselen yoktur.
- Saat dilimi: yaklaşık 1970 öncesi ve saat değişikliği günü elle kontrol edin; doğum tarihi ≥ 1900.
- Astrolojinin bilimsel bir temeli yoktur.

- **Yeni özellikler, gerçek sınırlar.** Eclipsa-2027'dekiyle aynıdır: temaslar deniz seviyesi için hesaplanır (DE421 referansıyla uyum: maksimumda ≈ 1 sn, 10 yerdeki temaslarda ≤ 3 sn; ΔT ≈ ±1 sn 2027'de belirsizdir), arazi ve Ay kenarının profili olmadan; şeridin kenarında tamlık süresi çok duyarlıdır. Geri sayım cihazın saatini kullanır. Bir güvenlik aracı değildir ve tıbbi tavsiye vermez; ISO 12312-2 filtreleri zorunlu olmaya devam eder.
- Mevcut astrolojik hesaplama (evler, NASA tutulmaları 2024–2070) `FFF.ephem` ile **değiştirilmedi** ve üzerinde değişiklik yapılmadı; yeni panel ondan bağımsızdır. Şehir listesi Afrika'daki tamlık yolu üzerindeki yerleri (Luksor, Cádiz) içermez: koordinatları kullanın.
## Astroloji motorunun ölçülen doğruluğu (2026-10-27)

Önceki "0,01–0,1° mertebesinde doğruluk" iddiası bir ölçümle desteklenmiyordu ve değiştirildi. Yöntem: uygulamanın kendi `sunLongitude` ve `moonLongitude` işlevleri (indirgenmiş Meeus / Astronomical Almanac formülleri), 1900 ile 2050 arasında 500 sözde rastgele tarihte (sabit tohum) başsız Chromium'da çalıştırıldı ve JPL DE421'den (`jplephem` + `de421` paketi; ışık zamanı, sapınç, IAU 2006/2000A tutulum-nütasyon; ΔT Skyfield'den) hesaplanan tarihe ait görünür jeosantrik ekliptik boylamla karşılaştırıldı. Sonuç (mutlak hata, yay dakikası): **Güneş** ortalama 0,44′, 95. yüzdelik 0,86′, en çok 1,06′ (≈0,02°); **Ay** ortalama 4,7′, 95. yüzdelik 11,4′, en çok 19,6′ (≈0,33°). **Yükselen, MC ve evler (2026-10-27'de eklendi, 2.0.2):** uygulamanın kendi `obliquity`, `gmst`, `ascMC`, `placidusCusps`, `equalHouse` ve `wholeSignHouse` işlevleri 600 sözde rastgele tarih (1900–2050, sabit tohum) ve yerde (boylam −180…180°, enlem −65…65°) çalıştırıldı ve bağımsız bir referansla karşılaştırıldı: ERFA'dan görünür yıldız zamanı ve gerçek eğiklik (IAU 2006/2000A; ΔT Skyfield'den) ve her noktanın sayısal olarak çözülen *geometrik tanımı* (yükselen = doğu ufkundaki ekliptik noktası; Placidus uçları = saat açısı yarım yaylarının 1/3'ü veya 2/3'ü olan ekliptik noktaları); uygulamanın kullandığı kapalı formül değil. Sonuç (yay dakikası): yükselen ortalama 0,20′, 95. yüzdelik 0,41′, en çok 2,05′ (≈0,03°; 45° enlemin altında en çok 0,47′, 45–60°'de 0,94′, 60–65°'de 2,05′); MC en çok 0,31′; Placidus uçları ortalama 0,18′, en çok 0,81′; rastgele hedef boylamlar için ev numarası Placidus, eşit evler ve tam burçlarda 600/600 durumda aynıydı (farklı bir ev yalnızca bir boylam bir ucun birkaç yay dakikası yakınındayken ortaya çıkar). Kalan fark nütasyon mertebesindedir (uygulama ortalama yıldız zamanı ve ortalama eğiklik kullanır). Yeniden üretilebilir: `tests/precizie-ascendent.test.mjs` uygulamayı saklı `tests/data/asc-ref.json` referansına karşı yeniden çalıştırır; `tools/` içinde üreteç vardır (Python: `pyerfa`, `skyfield`, `numpy`). Bu, açıların standart tanımıyla uyumu ölçer; herhangi bir astroloji yazılımıyla değil ve ev sınırları seçilen sisteme bağlıdır. NASA JPL Horizons, kullanılan ortamdan erişilemedi; bu yüzden DE421'in kendisi (Horizons'un arkasındaki efemeris) kullanıldı. Tutulma zamanlaması rakamları (DE421'e karşı ≈3 sn) uygulamada zaten belgelenmiş olanlardır.

## Geçmiş / Değişiklik günlüğü

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gasbına (clickjacking) karşı koruma.

### 1.3.2 — 2026-10-22
- 24 px'lik radyo düğmeleri ve onay kutuları; küçük metin 12 px'e yükseltildi.

### 1.2.0 — 2026-10-19
- Yeni: "↗ TerRa" — güneş tutulmaları için, maksimum anında Ay'ın küre üzerindeki gölgesiyle TerRa'ya (2B harita) bir bağlantı; doğum yerini içermez. "Bulunduğunuz yerdeki tutulma — 2027" panelinde: aynı bağlantı, yerel maksimumda, seçilen yer (~1 km'ye yuvarlanmış) "Konumum" olarak.

### 1.1.0 — 2026-10-14
- Yeni: "2 Ağustos 2027 tutulması bulunduğunuz yerde" paneli (yerel koşullar, geri sayım + prova, `.ics` dışa aktarımı, kontrol listesi, şeridin basit SVG haritası, iki adımlı onayla GPS); yeni özellikler için RO/EN/HU/DE dil döngüsü; `FFF.ephem` ve `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (91 denetim). 1280×800'de öncesi/sonrası karşılaştırması: ilk sayfa gözle görülür biçimde değişmedi (eşiğin üzerinde farkı olan 0 piksel; panel varsayılan olarak kapalıdır), bu yüzden ekran görüntüsü değişmedi.

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- Tur 7: saat dilimi artık öneri düğmesine basılana kadar boş kalmaz: tarih/saat/şehir değiştiğinde, elle yazılmadığı sürece (IANA veritabanından) otomatik olarak doldurulur.
- "Evlerinizdeki yaklaşan tutulmalar" tablosu eklendi (RO/EN); CSP: `script-src` SHA-256 özetiyle, `'unsafe-inline'` olmadan.
- Motor kendi kendini denetimi (11.10.2026, yerel hesaplama, harici bir efemeris değil): 8.04.2024, 2.10.2024 ve 2.08.2027 tutulmaları için hesaplanan Güneş yaklaşık Koç 19°24′, Terazi 10°04′, Aslan 9°55′ konumuna düşer; bu, söz konusu tutulmaların bilinen burç ve dereceleriyle uyumludur; harici bir efemerisle doğrulama çözülmemiş durumdadır.
- Form ve sonuçlar `<main>` içine alındı (erişilebilirlik bölgesi); axe-core: 1280 ve 360 px'te 0 ihlal.
- Listedeki varsayılan tutulma dinamik olarak seçilir (geçerli tarihe göre en son geçmiş tutulma); 212 NASA tutulmasının listesi değiştirilmedi.
- Çözülmemiş: referans sonuç (2 Ekim 2024 tutulması için V. ev) bağımsız olarak yeniden doğrulanamadı, çünkü çalışma ortamında harici efemeris yok.

## Testler

`node tests/fff-r8.test.mjs` (`/opt/node-tools` içinden Playwright, yerel Chromium, ağ engelli; `tests/_lib.mjs` ortak yardımcıları içerir). Referans değerler `tests/ref-c3a.json` içindedir: 10 referans yer için yerel koşullar (C1–C4 temasları, süre, örtülme, Güneş'in yüksekliği; JPL DE421, `fff-kit/test/ref` içinden), doğuş/batış/geçiş zamanları (Güneş, Ay; 5 yer × 4 tarih), 56 evre anı ve 54 alt/az konumu; bunlar **pyephem 4.2.1** ile bağımsız olarak hesaplanmıştır (yalnızca sayıları üretmek için çevrimdışı kullanılır; uygulamanın parçası değildir). Her testin eşiği kodda yazılıdır; erişilebilirlik testi (axe-core, `bypassCSP`) ayrıca açık iletişim kutularında/panellerde, 1280×800 ve 360×740'ta çalışır.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın.

## Lisans

MIT — LICENSE dosyasına bakın. Üçüncü taraflar: yeni paneldeki kıtaların ana hattı Natural Earth'ten (kamu malı) gelir, sadeleştirilmiştir; `FFF.ephem` ve `fff-kit` yazarın kodudur.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

2024–2070 arasındaki 212 tutulma için (NASA kataloglarına karşı denetlenmiş) bir güneş/ay tutulmasının hangi natal eve (tam burç, eşit veya Placidus) düştüğünü bulan çevrimdışı, tek dosyalık uygulama. Yerel hesaplama, depolama veya ağ yok. Astrolojinin bilimsel bir doğrulaması yoktur; yorumlar simgeseldir.
