# FLAMBRO — vizuální a redakční standard článků (v1)

Cíl: kompaktní, klidný a srozumitelný magazín v původní identitě FLAMBRO. Žádné generické karty pro každý odstavec.

## Design
- Barvy: `#111010` (uhlí), `#1E1C1B` (plochy), `#F2EBE0` (text), `#C4B49F` (sekundární), `#D44E1A` a `#E8701A` (oheň/akcent).
- Typografie: Bebas Neue pro titulky, labely, navigaci; Crimson Pro pro souvislý odborný text.
- Šířka odborného textu nejvýše cca 760 px. Dostatečná mezera mezi sekcemi. Oranžovou používat střídmě.
- Vizuály musí mít vysvětlovací funkci. Přednost mají originální schémata a vlastní fotografie; ilustrační obrázky nikdy neoznačovat za skutečný test.
- Přístupnost: popisek pro diagramy, čitelnost na mobilu, sémantické nadpisy a kontrast.

## Opakovatelná šablona
- Samostatný H1 a stručný úvod, zdroje a datum.
- Drobečková navigace Úvod → Magazín → článek.
- Rychlé shrnutí v prvním bloku `.quick-answer`.
- Levý obsah `.article-toc` na desktopu, přirozeně nad článkem na mobilu.
- Obsahový blok `.article-body`; H2 se správnými id a souvisejícími odkazy z obsahu.
- Speciální komponenty: `.article-note`, `.article-table`, `.diagram` a textový popisek `figcaption`.
- Na konci otevřené zdroje, poznámka k metodice a odkaz zpět na `/magazin/`.

## Jak vytvářet nové články
1. Zkopírovat strukturu `grilovani-na-drevenem-uhli/index.html` a zachovat odkaz na `/assets/article-system.css`.
2. Přepsat H1, title, description, canonical, Open Graph metadata a sémantická data Article; neuvádět nepravdivá fakta ani neexistujícího autora.
3. Připravit vlastní shrnutí, sekce a důkazní či zdrojové podklady; dokumentovat případná měření.
4. Novou ilustraci vytvořit jen tehdy, když skutečně učí. Nedávat logo plamene všude jako výplň.
5. Přidat článek do `/magazin/index.html` a `/sitemap.xml` až po publikaci.
6. Ověřit HTML, odkazy, mobilní layout, ovládání klávesnicí, print a kontrast.

## Kde je styling
- `/assets/article-system.css` obsahuje sdílený vizuální systém pro články.
- První článek má navíc původní základní CSS inline. Při větším rozšiřování ho lze převést do jednotného základu, ale není důvod přestavovat celý web nyní.

## Redakční poctivost
Neuvádět zkušenosti, testy nebo autorství, které neexistují. U bezpečnosti grilování a potravin ověřovat informace z důvěryhodných zdrojů. Fakta, doporučení a názory jasně oddělovat.
