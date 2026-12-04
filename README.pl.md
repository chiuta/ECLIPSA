# ECLIPSA — twój dom podczas zaćmienia Słońca lub Księżyca

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Aplikacja w jednym pliku, która na podstawie twoich danych urodzenia ustala, w którym natalnym domu astrologicznym wypada zaćmienie (212 zaćmień w latach 2024–2070).

**Na żywo:** https://chiuta.github.io/ECLIPSA/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Lokalne obliczenia astronomiczne (Słońce, Księżyc, ascendent, MC, domy) oraz symboliczne teksty dla każdego domu. **Astrologia nie ma naukowego potwierdzenia**: interpretacje to refleksja/rozrywka, a nie przepowiednie ani porada medyczna, finansowa czy prawna.

## Funkcje

- Deklarowane systemy domów: znaki całe (domyślnie), domy równe, Placidus. Bez godziny urodzenia: horoskop słoneczny (znaki całe).
- Czas przybliżony (przedział, także przez północ): pokazuje wszystkie możliwe domy.
- Lista zaćmień jest sprawdzona z katalogiem NASA (daty i typy: 106 słonecznych + 106 księżycowych, wszystkie zgodne); możliwe jest własne zaćmienie.
- Koło SVG, kopiowanie/pobieranie wyniku, RO/EN.
- „Nadchodzące zaćmienia w twoich domach": po obliczeniu zwijana tabela z kolejnymi 12 zaćmieniami (po dzisiejszej dacie, z dołączonej listy NASA) i domem natalnym, w którym wypada każde z nich, z tymi samymi danymi urodzenia i tym samym systemem domów (dla czasu przybliżonego używany jest środek przedziału, z adnotacją; bez godziny horoskop słoneczny).
- Propozycja strefy czasowej z bazy IANA przeglądarki (historyczny czas letni); pole wypełnia się samo, gdy wybierzesz datę, godzinę lub miasto, i pozostaje edytowalne (wartość wpisana ręcznie nie jest już nadpisywana); przycisk „Zasugeruj…" przelicza ją w dowolnej chwili.

## Nowe funkcje (1.1.0)

Zwijany panel „Całkowite zaćmienie Słońca 2 sierpnia 2027 — w twoim miejscu", pod wynikami (pomniejszona wersja panelu z Eclipsa-2027), liczony lokalnie za pomocą `FFF.ephem`:

- **Okoliczności lokalne:** kontakty C1, C2, maksimum, C3, C4 (UTC i czas lokalny, gdy strefa czasowa jest znana), wielkość, stopień zakrycia, czas trwania całkowitości i fazy częściowej, wysokość/azymut Słońca, położenie względem pasa całkowitości. Miejsce: wyszukiwanie na liście miast aplikacji (Rumunia i miasta z całego świata), współrzędne `lat, lon`, przycisk „Użyj miejsca z formularza" (już wypełniona szerokość/długość geograficzna) lub GPS.
- **GPS z wyraźną zgodą w dwóch krokach** (potwierdzenie na stronie, potem jedno żądanie); nic nie jest zapisywane ani wysyłane.
- **Odliczanie** do następnego kontaktu i przycisk „Próba" (symulowany zegar, startuje 30 s przed C2/maksimum).
- **Eksport `.ics`** (zdarzenie C1–C4 oraz, dla całkowitości, C2–C3; opcjonalne alarmy).
- **Lista kontrolna bezpiecznej obserwacji** (z postępem; nie jest zapisywana).
- **Prosta mapa pasa:** SVG z uproszczonym (z zredukowaną liczbą punktów) obrysem Natural Earth (wybrzeża i granice) (≈ 14 KB, domena publiczna), pas całkowitości i linia centralna obliczone za pomocą `FFF.ephem`, punkt maksimum globalnego i twoje miejsce. To nie jest mapa interaktywna i nie ma tła z kafelków; obrys jest zgrubny (z zredukowaną liczbą punktów) i nie nadaje się do znalezienia dokładnego miejsca.
- Interfejs ma 8 języków (RO, EN, FR, IT, ES, PT, DE, HU), wybieranych w selektorze języka. Długie teksty interpretacji pozostają w RO/EN (w pozostałych językach wyświetlany jest angielski). Tłumaczenia fr/it/es/pt/de/hu są **automatyczne i niezweryfikowane przez native speakerów**.

## Instrukcja użytkownika

1. Wpisz datę i (opcjonalnie) godzinę urodzenia; wybierz miasto lub współrzędne.
2. Naciśnij „Zasugeruj strefę czasową" (możesz ją poprawić ręcznie).
3. Wybierz system domów i zaćmienie.
4. Naciśnij „Oblicz".

## Prywatność i sieć

- Nie używa pamięci, ciasteczek ani kont; brak zewnętrznego hosta (CSP `connect-src 'none'`). Dane nigdy nie opuszczają urządzenia.
- Uprawnienia: żadne przy uruchomieniu; lokalizacja tylko na wyraźne żądanie, po potwierdzeniu na stronie.

- 1.1.0: **geolokalizacja** jest używana tylko wtedy, gdy naciśniesz „Użyj mojej lokalizacji (GPS)" i potwierdzisz na stronie. Eksport `.ics` jest pobierany lokalnie przez `Blob`. Nie ma nowych żądań sieciowych. `fff-kit` (`core`, `label`, `bundle`, `ephem`) dodaje przycisk przejrzystości; aplikacja nic nie zapisuje w pamięci (0 kluczy przy uruchomieniu).
## Ograniczenia i ostrzeżenia

- Dokładność, **zmierzona** na 500 datach z lat 1900–2050 względem JPL DE421 (pozorna długość ekliptyczna): Słońce średnio 0,4′, maks. 1,1′ (≈0,02°); Księżyc średnio 4,7′, 95. percentyl 11,4′, maks. 19,6′ (≈0,33°). Ascendent i domy (600 dat i miejsc, szerokość geograficzna ≤ 65°, względem niezależnej definicji geometrycznej z pozornym czasem gwiazdowym i rzeczywistym nachyleniem ekliptyki, IAU 2006/2000A): ascendent średnio 0,20′, p95 0,41′, maks. 2,05′ (≈0,03°); MC maks. 0,31′; wierzchołki Placidusa średnio 0,18′, maks. 0,81′; ten sam dom w 600/600 przypadków (Placidus, równe, znaki całe). Czasy zaćmień są zaokrąglone do minuty (±2 min, bez praktycznego wpływu).
- Placidus nie jest zdefiniowany powyżej ~66° szerokości geograficznej (aplikacja odmawia); powyżej 89,5° nie ma ascendentu.
- Strefa czasowa: sprawdź ręcznie przed ~1970 i w dniu zmiany czasu; data urodzenia ≥ 1900.
- Astrologia nie ma podstaw naukowych.

- **Nowe funkcje, rzeczywiste ograniczenia.** Te same co w Eclipsa-2027: kontakty są liczone dla poziomu morza (zgodność z odniesieniem DE421: ≈ 1 s w maksimum, ≤ 3 s przy kontaktach w 10 miejscach; ΔT ≈ ±1 s niepewne w 2027), bez ukształtowania terenu i bez profilu brzegu Księżyca; czas trwania całkowitości na skraju pasa jest bardzo czuły. Odliczanie korzysta z zegara urządzenia. To nie jest narzędzie bezpieczeństwa i nie udziela porad medycznych; filtry ISO 12312-2 pozostają obowiązkowe.
- Dotychczasowe obliczenia astrologiczne (domy, zaćmienia NASA 2024–2070) **nie** zostały zastąpione przez `FFF.ephem` ani zmodyfikowane; nowy panel jest od nich niezależny. Lista miast nie zawiera miejsc na ścieżce całkowitości w Afryce (Luksor, Kadyks): użyj współrzędnych.
## Zmierzona dokładność silnika astrologicznego (2026-10-27)

Wcześniejsze twierdzenie „dokładność rzędu 0,01–0,1°" nie było poparte pomiarem i zostało zastąpione. Metoda: własne funkcje aplikacji `sunLongitude` i `moonLongitude` (uproszczone wzory Meeusa / Astronomical Almanac) uruchomiono w headless Chromium na 500 pseudolosowych datach z lat 1900–2050 (stałe ziarno) i porównano z pozorną geocentryczną długością ekliptyczną na datę, obliczoną z JPL DE421 (`jplephem` + pakiet `de421`; czas światła, aberracja, precesja-nutacja IAU 2006/2000A; ΔT ze Skyfield). Wynik (błąd bezwzględny, minuty łuku): **Słońce** średnio 0,44′, 95. percentyl 0,86′, maks. 1,06′ (≈0,02°); **Księżyc** średnio 4,7′, 95. percentyl 11,4′, maks. 19,6′ (≈0,33°). **Ascendent, MC i domy (dodane 2026-10-27, 2.0.2):** własne funkcje aplikacji `obliquity`, `gmst`, `ascMC`, `placidusCusps`, `equalHouse` i `wholeSignHouse` uruchomiono na 600 pseudolosowych datach (1900–2050, stałe ziarno) i miejscach (długość geograficzna −180…180°, szerokość −65…65°) i porównano z niezależnym odniesieniem: pozorny czas gwiazdowy i rzeczywiste nachylenie ekliptyki z ERFA (IAU 2006/2000A; ΔT ze Skyfield) oraz *definicja geometryczna* każdego punktu rozwiązana numerycznie (ascendent = punkt ekliptyki na wschodnim horyzoncie; wierzchołki Placidusa = punkty ekliptyki, których kąt godzinny wynosi 1/3 lub 2/3 ich półłuku), a nie wzór zamknięty używany przez aplikację. Wynik (minuty łuku): ascendent średnio 0,20′, 95. percentyl 0,41′, maks. 2,05′ (≈0,03°; maks. 0,47′ poniżej 45° szerokości, 0,94′ przy 45–60°, 2,05′ przy 60–65°); MC maks. 0,31′; wierzchołki Placidusa średnio 0,18′, maks. 0,81′; dla losowych długości docelowych numer domu był taki sam w 600/600 przypadków dla Placidusa, domów równych i znaków całych (inny dom pojawia się tylko wtedy, gdy długość leży w odległości kilku minut łuku od wierzchołka). Reszta jest rzędu nutacji (aplikacja używa średniego czasu gwiazdowego i średniego nachylenia ekliptyki). Powtarzalne: `tests/precizie-ascendent.test.mjs` ponownie uruchamia aplikację względem zapisanego odniesienia `tests/data/asc-ref.json`; `tools/` zawiera generator (Python: `pyerfa`, `skyfield`, `numpy`). Mierzy to zgodność ze standardową definicją kątów, a nie z żadnym konkretnym oprogramowaniem astrologicznym, a granice domów zależą od wybranego systemu. NASA JPL Horizons nie był dostępny ze środowiska użytego do pomiaru, dlatego użyto samego DE421 (efemerydy, na której opiera się Horizons). Dane o czasie zaćmień (≈3 s względem DE421) są tymi, które już udokumentowano w aplikacji.

## Historia / Dziennik zmian

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.3.2 — 2026-10-22
- Przyciski opcji i pola wyboru o wielkości 24 px; mały tekst zwiększony do 12 px.

### 1.2.0 — 2026-10-19
- Nowość: „↗ TerRa" — dla zaćmień Słońca link do TerRa (mapa 2D) w momencie maksimum, z cieniem Księżyca na globie; nie zawiera miejsca urodzenia. W panelu „Zaćmienie w twoim miejscu — 2027": ten sam link, w lokalnym maksimum, z wybranym miejscem (zaokrąglonym do ~1 km) jako „Moja lokalizacja".

### 1.1.0 — 2026-10-14
- Nowość: panel „Zaćmienie 2 sierpnia 2027 w twoim miejscu" (okoliczności lokalne, odliczanie + próba, eksport `.ics`, lista kontrolna, prosta mapa SVG pasa, GPS ze zgodą w dwóch krokach); cykl języków RO/EN/HU/DE dla nowych funkcji; `FFF.ephem` i `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (91 sprawdzeń). Porównanie przed/po przy 1280×800: strona początkowa wizualnie bez zmian (0 pikseli z różnicą powyżej progu; panel jest domyślnie zamknięty), więc zrzut ekranu się nie zmienił.

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- Runda 7: strefa czasowa nie pozostaje już pusta, dopóki nie zostanie naciśnięty przycisk sugestii: wypełnia się automatycznie (z bazy IANA) po zmianie daty/godziny/miasta, o ile nie została wpisana ręcznie.
- Dodano tabelę „Nadchodzące zaćmienia w twoich domach" (RO/EN); CSP: `script-src` przez skrót SHA-256, bez `'unsafe-inline'`.
- Autotest silnika (11.10.2026, obliczenia lokalne, nie zewnętrzna efemeryda): Słońce obliczone dla zaćmień z 8.04.2024, 2.10.2024 i 2.08.2027 wypada na ~19°24′ Barana, ~10°04′ Wagi, ~9°55′ Lwa, zgodnie ze znakiem i stopniem, w których te zaćmienia są znane; weryfikacja względem zewnętrznej efemerydy pozostaje nierozwiązana.
- Formularz i wyniki są ujęte w `<main>` (punkt orientacyjny dostępności); axe-core: 0 naruszeń przy 1280 i 360 px.
- Domyślne zaćmienie na liście jest wybierane dynamicznie (ostatnie minione zaćmienie względem bieżącej daty); lista 212 zaćmień NASA nie została zmodyfikowana.
- Nierozwiązane: wyniku odniesienia (dom V dla zaćmienia z 2 października 2024) nie udało się ponownie niezależnie zweryfikować, ponieważ środowisko robocze nie ma zewnętrznej efemerydy.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokalny Chromium, sieć zablokowana; `tests/_lib.mjs` zawiera wspólne funkcje pomocnicze). Wartości odniesienia są w `tests/ref-c3a.json`: okoliczności lokalne dla 10 miejsc odniesienia (kontakty C1–C4, czas trwania, stopień zakrycia, wysokość Słońca; JPL DE421, z `fff-kit/test/ref`), czasy wschodu/zachodu/górowania (Słońce, Księżyc; 5 miejsc × 4 daty), 56 momentów faz i 54 pozycje alt/az, obliczone niezależnie za pomocą **pyephem 4.2.1** (używanego tylko offline do wygenerowania liczb; nie jest częścią aplikacji). Każdy test ma swój próg zapisany w kodzie; test dostępności (axe-core, `bypassCSP`) działa także w otwartych oknach dialogowych/panelach, przy 1280×800 i 360×740.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce.

## Licencja

MIT — zob. plik LICENSE. Strony trzecie: obrys kontynentów w nowym panelu pochodzi z Natural Earth (domena publiczna), uproszczony; `FFF.ephem` i `fff-kit` są kodem autora.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Aplikacja offline w jednym pliku, która ustala, w którym domu natalnym (znaki całe, równy lub Placidus) wypada zaćmienie Słońca/Księżyca, dla 212 zaćmień w latach 2024–2070 (sprawdzonych z katalogami NASA). Obliczenia lokalne, bez pamięci i sieci. Astrologia nie ma naukowego potwierdzenia; interpretacje są symboliczne.
