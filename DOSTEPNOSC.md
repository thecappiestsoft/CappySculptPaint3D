# Dostępność: CappySculptPaint3D

Cel: WCAG 2.2, poziom AA. Wzorzec: cappy-a11y v1.
Ostatni przegląd: 2026-12-27 (axe-core w Chrome, skrypt przechodzący ekran startowy klawiszem Tab, szerokość 320 px czyli powiększenie 400%).

Czytnik ekranu (NVDA) i test ręczny: jeszcze nie wykonane.

Błędy WCAG w axe przed i po poprawkach: 834 → 2. Liczone łącznie na 32 ekranach, po polsku i angielsku, przy 1280 i 320 px. Test automatyczny wykrywa tylko część problemów.

## Spełnione

- [x] Jest link „Przejdź do treści” (2.4.1), główny obszar strony, nagłówek główny (1.3.1)
- [x] Język strony zmienia się razem z PL/EN (3.1.1)
- [x] Klawisz Tab na ekranie startowym przechodzi przez 48 elementów i wraca na początek. Każdy ma nazwę (2.1.1, 2.1.2, 4.1.2)
- [x] Sprawdzone okno ma nazwę, przejmuje fokus, zamyka się klawiszem Esc, oddaje fokus przyciskowi (2.4.3, 4.1.2)
- [x] Wskaźnik z klawiatury: na obszarze rysowania Enter go włącza, strzałki prowadzą, spacja przytrzymuje, więc da się rysować i przeciągać bez myszy (2.1.1, 2.5.7)
- [x] Pędzle, suwaki i listy mają nazwy, warstwy i węzły działają z klawiatury
- [x] Próbki kolorów i przyciski warstw mają co najmniej 24 px (2.5.8)
- [x] Klawiatura na dalszych ekranach: skrypt przeszedł klawiszem Tab 4 ekrany. Nigdzie się nie zaciął, a każdy element ma nazwę (2.1.1, 2.1.2, 4.1.2)
- [x] Okna: Esc zamyka sprawdzone okno (2.1.2)

## Do zrobienia

- [ ] Test z NVDA i ręczny test klawiaturą.

## Znane ograniczenia

- Rzeźbienie polega na swobodnym ruchu ręki. Wskaźnik z klawiatury pozwala to zrobić, ale wolniej.
- Model 3D nie ma opisu słowami.
- Test axe wskazuje przycisk „Wypal mapy” tylko wtedy, gdy zasłania go otwarte menu. Sam przycisk ma 93 × 30 px.

## Zgłaszanie problemów

Problemy z dostępnością: zakładka Issues w tym repozytorium albo kontakt przez cappysoft.pl.
