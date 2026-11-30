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

## Závazné pravidlo věcné správnosti a doložitelnosti — schváleno zadavatelem 30. 11. 2026

**V článcích Flambro se nesmí publikovat žádné nedoložené, domnělé, zavádějící nebo pochybné faktické tvrzení. Pokud jej nelze spolehlivě ověřit, vypustit ho — nikoliv změkčit formulací „údajně“ nebo ho nechat bez zdroje.** Platí pro text, tabulky, titulky, schema.org, infografiky, produktová doporučení a sociální upoutávky.

### Povinný postup před schválením
1. Identifikovat všechna ověřitelná faktická tvrzení, zejména přesná čísla, časy, teploty, technické parametry, legislativu, zdravotní či požární bezpečnost, účinky přípravků, tvrzení o značkách a výhodnosti produktů.
2. Pro důležitá tvrzení zajistit přímo dohledatelný důvěryhodný podklad (autor/instituce, název, URL či identifikace dokumentu, datum kontroly, konkrétní údaj). Přednost mají aktuální primární zdroje, předpisy, normy a oficiální návody. Ověřit, že zdroj konkrétní formulaci opravdu podporuje a platí pro ČR/EU, pokud se týká českého čtenáře.
3. Rozlišit obecná fakta, doporučení výrobce, vlastní odzkoušené poznatky a odhady. Nevydávat převzaté informace za vlastní testy. Fotografie a ilustrace neprezentovat jako důkaz skutečného měření, pokud jím nejsou.
4. U bezpečnosti grilu, požárů, potravin, zdraví, právních povinností a označení produktů použít zvlášť přísné posouzení. Rozdíly mezi jurisdikcemi či podmínkami výslovně vymezit. Při rozporu zdrojů nevybírat libovolné tvrzení; ověřit, rozpor uvést, nebo údaj vynechat.
5. Při nedostatku spolehlivých zdrojů problematickou pasáž odstranit nebo celý článek pozdržet. Žádné automatické doplnění „pravděpodobných“ čísel nebo referencí pomocí AI.
6. Před publikací a také před automatickým zveřejněním po delší prodlevě znovu prověřit časově proměnlivé údaje. V případě nejasností automatizaci zablokovat.
7. Ke každému článku uchovat interní evidenci podkladů s datem kontroly a redakčním schválením; čtenáři zpřístupnit podstatné zdroje a vysvětlit metodiku. Po upozornění na chybu mít postup opravy či stažení.

### Podmínka vydání
**Stav `approved` lze přiřadit pouze po kontrole doložitelnosti všech podstatných tvrzení. Není-li kontrola dokončena, automatické zveřejnění je zakázáno.** Ověřené zdroje a redakční kontrola mohou snížit riziko, ale neposkytují právní záruku. U složitých právních, produktových a bezpečnostních otázek je vhodné kvalifikované odborné posouzení.
