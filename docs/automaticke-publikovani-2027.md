# FLAMBRO: příprava a automatické publikování článků (návrh procesu)

## Stav k 30. 11. 2026
- Magazín je statický web publikovaný přes GitHub; `main` obsahuje veřejné HTML stránky.
- Připraven `docs/redakcni-kalendar-2027.csv` se 36 pracovními termíny, nikoli hotovými články.
- **Automatické publikování není zatím aktivováno.** Neexistují schválené články ve frontě a mechanismus nebyl end-to-end ověřen.

## Jednotlivé stavy
1. `plan` — pouze téma; není článek.
2. `research` — rešerše a podklady.
3. `draft` — pracovní text a grafika.
4. `review` — odborná, redakční, SEO a vizuální kontrola.
5. `approved` — schválený stabilní obsah; má datum, slug a připravené soubory.
6. `published` — veřejně dostupná stránka + její karta na /magazin/ + sitemap.

## Povinná redakční kontrola
- Věcná správnost, zdroje, fotografie a práva jejich použití.
- Žádné vymyšlené zkušenosti, testy, autory ani měření.
- Kontrola pokynů pro bezpečnost potravin, grilování a práce s palivem.
- Správná titulní stránka, odkazy, canonical, description, strukturovaná data, alt text a responzivní vzhled.
- U článků o cenách, konkrétních produktech a proměnlivých bezpečnostních doporučeních ověřit aktuálnost těsně před zveřejněním.

## Návrh technické realizace pro statický web
Doporučený model: schválené dokumenty a assety držet mimo veřejně nasazovanou část webu. Naplánovaný GitHub Actions workflow pravidelně kontroluje termíny a publikuje jen schválené položky. Po zveřejnění aktualizuje /magazin/ a sitemap. Workflow musí být idempotentní (žádné duplicitní zveřejnění), logovat úspěch a při chybě zastavit publikaci.
Před zapnutím automatizace provést test s neprodukčním článkem. Nevolit strategii, při které jsou budoucí HTML stránky už v publikační větvi, protože by byly přístupné před termínem.
Alternativa: přejít na GitHub Pages Actions build, který skládá pouze články se stavem approved a datem publikace <= aktuální čas. To už vyžaduje změnu nasazovacího procesu a důkladnější testování.

## Provozní rizika
- GitHub Actions cron není přesná časová garance a může se opozdit.
- V neaktivních veřejných repozitářích se naplánované workflow může po 60 dnech nečinnosti vypnout.
- Při selhání publikace je nutné mít možnost ručního spuštění a jednoduchý kontrolní postup.
- Každý měsíc ověřit, že články byly dostupné a správně indexovatelné.
- Tři kvalitní články měsíčně při 1–3 hodinách týdně vyžadují značnou redakční přípravu. Odkládat termín je lepší než zveřejnit nekvalitní text.

## Navrhovaný postup zavedení
1. Dokončit a schválit první dva lednové články; třetí prověřit kvůli možné tematické duplicitě s existujícím průvodcem.
2. Zvolit skladování draftů a automatizační variantu.
3. Implementovat a otestovat publikování na testovacím článku.
4. Teprve poté naplánovat první schválené články; ostatní zůstávají ve stavu plan.
