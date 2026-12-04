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

## Implementace publikační automatizace – 30. 11. 2026

### Provozní řešení
- `.github/workflows/flambro-publish.yml` kontroluje frontu denně v 09:30 v časové zóně Europe/Prague. Umožňuje také ruční spuštění v režimu preview (bez zápisu) nebo publish. Při změně fronty či kódu na main se kontrola spustí rovněž.
- `.github/flambro/queue.json`: společná fronta devíti článků leden–březen. Návrhy zůstávají na větvích drafts/leden-2027, drafts/unor-2027 a drafts/brezen-2027. V okamžiku instalace mají všechny stav hold, žádný není schválený.
- `tools/publish-queue.mjs` načte schválenou verzi pouze jako data z přesného commitu pracovní větve, ověří hash a skutečný úspěšný běh odpovídajícího vizuálního QA přes API GitHubu. `tools/plan-release.mjs` připraví veřejnou stránku, magazín a sitemap. U již vydaných článků ověřuje publikační záznamy.
- Změny veřejných souborů a záznamů `.github/flambro/receipts.json` se uloží společným commitem na main. Žádné force push. Souběžná změna main způsobí bezpečné selhání a pozdější opakování.
- Zachováno stávající GitHub Pages nastavení: legacy, main, /, flambro.cz. Po zápisu automatického commitu workflow výslovně vyžádá Pages build přes REST API a ověří, že byl sestaven konkrétní commit. Nevyžaduje další tajný klíč ani přepnutí Pages. Běžné ruční změny webu se nasazují dosavadním způsobem.
- Pokud žádný článek není splatný a schválený, nevzniká obsahový commit. Pokud chybí potvrzený Pages build posledního commitu, lze požadavek opakovat.

### Jak článek uvolnit do fronty
V queue.json změnit hold na approved **pouze po doloženém redakčním schválení** a vyplnit approval:
- ownerApproved, sourceReview, visualReview, safetyReview: true pouze pokud reálně splněno.
- reviewedAt, validUntil: přesný ISO čas kontroly a její platnosti; u proměnlivých údajů kontrolu zopakovat před termínem. Záměrně není přednastaveno univerzální datum platnosti.
- draftCommit: přesný 40místný Git commit návrhu, který patří do příslušné pracovní větve.
- sha256: SHA-256 UTF-8 obsahu souboru v tomto commitu; získat například `git show COMMIT:CESTA | sha256sum`.
- qaRunUrl: URL skutečného úspěšného workflow FLAMBRO draft visual QA pro stejnou větev a stejný commit; kód kontroluje API. Důkaz o ručním prohlédnutí screenshotů patří do evidence.
- evidenceRef: odkaz nebo identifikace protokolu zdrojové a bezpečnostní revize a schválení vlastníkem.

Nikdy nepoužívat syntetické testovací schválení jako skutečné. Když kontrola propadne nebo je změněn soubor, publikace se bezpečně zastaví. Pro bezpečné přeskočení problematického článku jej vrátit na hold a zaznamenat důvod. Redakční kalendář je pracovní přehled; skutečné datum a schválení řídí queue.json. Při záměrné opravě již publikovaného HTML je nutné společně prověřit a aktualizovat jeho publikační hash; jinak ochrana integrity zastaví další běh.

### Ověřeno
- Skutečný test oprávnění k vyžádání Pages buildu při zachování main a domény flambro.cz: https://github.com/radegasttomyscz/flambro/actions/runs/46501665035 (úspěch, API vrátilo queued).
- CI simulace všech devíti termínů s reálným SHA-256, ochranou HOLD, expirace, duplicit, porušení integrity a opakovaným během: https://github.com/radegasttomyscz/flambro/actions/runs/46502126627 (úspěch; žádný zápis produkčního obsahu).
- Skutečné vydání nového článku dosud neproběhlo. Úspěšný test simulace není potvrzením odborného schválení.

### Omezení a obsluha
Cron se může opozdit; u veřejného repozitáře může GitHub po 60 dnech nečinnosti plánovaný workflow deaktivovat. Kontrolovat Actions a zveřejněné URL; při potřebě lze použít ruční spuštění. Návrhy v pracovních větvích veřejného repozitáře nejsou tajné, pouze nejsou nasazeny na flambro.cz. Zůstává nutnost lidské redakční kontroly a ověření aktuálnosti zdrojů; automatizace sama neověří pravdivost textu.

Dokumentace GitHub:
- https://docs.github.com/en/rest/pages/pages#request-a-github-pages-build
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows

## Preventivní výběr nízkorizikových témat — 1. 12. 2026

Zásada zadavatele: nepsat na hraně legislativy ani bezpečnosti; pokud přínos článku stojí na sporné či obtížně doložitelné radě, téma změnit nebo nahradit. Návštěvnost, SEO, affiliate příjem ani již investovaný čas nemají přednost před bezpečností a doložitelností. Tato zásada doplňuje předchozí pravidla, nenahrazuje faktografickou a lidskou kontrolu.

- Vybírat především neutrální praktická témata: organizace domácího grilování, výběr vybavení podle potřeb a dokumentace, péče o vychladlé zařízení podle návodu, nápady na servírování a zahradní inspirace.
- Nevytvářet návody na nedostatečnou tepelnou úpravu, studené uzení nebo konzervaci, improvizované zásahy do plynu či elektřiny, experimentální hašení, obcházení zákazů, zdravotní či léčebné sliby, ani produktové či výživové srovnání bez dostatečných podkladů.
- Běžná bezpečnostní upozornění nevynechávat jen proto, že jsou bezpečnostní: musí vycházet z přímo ověřených relevantních zdrojů a návodu konkrétního výrobce. Nepřebírat rozporné zahraniční limity do role univerzálního českého doporučení.
- Pokud je hlavní myšlenka článku obtížně obhajitelná, nepomůže disclaimer, neurčitá formulace ani jediný odkaz na zdroj. Nahradit hlavní myšlenku nebo celý článek. Nejasný článek nesmí být schválen jen proto, že je v kalendáři.
- Ani téma s nižším rizikem není automaticky bezpečné či právně bezvadné. Zachovat kontrolu jednotlivých tvrzení, autorských práv, reklamy, lidské odpovědnosti a aktuálnosti. Odděleně řešit povinnosti provozovatele webu a případného prodeje výrobků.
- Pokud není možné bezpečnou úpravu doložit, přeskočit termín. Žádné automatické vydání za každou cenu.

### Prioritní změny témat před schválením
Následující návrhy zůstávají HOLD; původní texty se zachovávají v pracovních větvích pro evidenci. Jde o konzervativní redakční rozhodnutí, nikoli závěr, že původní téma porušuje zákon.

| Původní téma | Bezpečnější směr |
|---|---|
| Steak: propečení | Výběr řezu a příprava pomůcek; bez návodu na krvavé či nedostatečně tepelně upravené maso. |
| Tabulka minimálních teplot masa | Výběr, použití a čtení potravinářského teploměru v domácí praxi; bez kombinování rozdílných národních tabulek, obsahově odlišit od březnového nákupního průvodce. |
| Kouř, hořící tuk a plameny | Prevence znečištění a příprava vychladlého grilu podle návodu; bez vlastních návodů k hašení, zachovat ověřená základní varování. |
| Grilování na zahradě a terase | Checklist výběru stanoviště podle návodu a místních podmínek; bez paušálních právních závěrů o balkonech. |
| Low & Slow | Plánování delšího grilování, časová organizace a vybavení; bez vlastních časově-teplotních režimů. |
| Dřevo k uzení | Orientace v označení a kompatibilitě udicího příslušenství; bez postupů konzervace a studeného uzení. |
| Zazimování grilu | Kontrola vychladlého zařízení, evidence příslušenství, ochrana podle návodu; bez vlastních instrukcí ke skladování plynových lahví. |

Změny titulů, textů a termínů se musí promítnout do publikační fronty a projít novou kontrolou přesné verze. K 1. 12. 2026 nebyly náhradní texty tímto zápisem vytvořeny a žádný z 36 článků nebyl schválen.

### Provedené preventivní přepracování – 1. 12. 2026

Sedm označených návrhů bylo skutečně nahrazeno novým obsahem v příslušných měsíčních větvích. Fronta a redakční kalendář používají nové titulky a popisy; původní slugs a termíny jsou zachovány pro kompatibilitu. Původní verze zůstávají v historii veřejného GitHubu, nikoli v aktuálním návrhu. Všechny položky zůstávají HOLD.

- Steak: nákup, etiketa, příprava pomůcek; bez stupňů propečení, číselných teplot a časových režimů.
- Teploměr: práce se sondou, odečty a hygiena; odstraněna srovnávací tabulka.
- Tuk: kontrola a údržba vychladlého grilu; odstraněny vlastní instrukce k řešení plamenů, zachováno základní upozornění a tísňové kontakty HZS.
- Stanoviště: praktický půdorys, prostor a podmínky výrobce; žádný paušální právní výklad.
- Delší grilování: organizace, ověřený recept, dohled a alternativa; bez vlastních režimů Low & Slow.
- Udicí příslušenství: označení a kompatibilita, nikoli návod k uzení nebo konzervaci.
- Zimní přestávka: péče o vychladlé zařízení, kryt, evidence; bez instrukcí ke skladování plynových lahví.

Při revizi byly přímo otevřeny podklady HZS ČR, Health Canada, CDC a výrobce Weber k uvedeným dílům, údržbě a skladování. U výrobků jde výlučně o příklad čtení katalogových údajů, nikoli nezávislé testy. Statická kontrola ověřila kotvy, titulky, noindex a patičku. Zbývá finální individuální kontrola všech tvrzení, aktuálnosti, právních a odborných otázek a skutečné lidské schválení. Změny žádný článek samy neschvalují.

## Nejvyšší redakční priorita — potvrzeno zadavatelem 1. 12. 2026

**Bezpečnost a důvěryhodnost Flambra mají přednost před návštěvností i výdělkem.** Raději nižší návštěvnost, vynechaný termín nebo menší počet článků než riziko pokuty, újmy či právních problémů. Toto pravidlo má přednost před SEO, publikačním kalendářem i monetizací. Pokud nelze tvrzení přímo doložit, odstranit je; pokud je sporné samotné téma, nahradit je. HOLD není možné zrušit pouhým technickým testem nebo kvůli termínu.


## Závěrečný audit 1. 12. 2026 — dodatečné pojistky
- Globální přepínač `publicationEnabled` je výslovně false. Ani položka approved se nepublikuje při vypnutém přepínači; jeho zapnutí vyžaduje samostatné vědomé rozhodnutí vlastníka. Všech 36 položek stále HOLD a approval null.
- Schválený commit musí být aktuální špičkou pracovní větve, společný article-system.css se musí shodovat s produkcí. Jakákoli nová verze vyžaduje opakování QA a schválení.
- QA musí být konkrétní úspěšný workflow pro danou měsíční větev, pull_request v tomto repozitáři, shodné SHA, úspěšný test i uložení artefaktů. Požaduje se QA provedená nejvýše 7 dnů před vydáním, před finálním schválením. Platnost redakčního schválení nejvýše 7 dnů; jde o přísnou interní politiku, nikoli legislativní lhůtu. Při prodlevě znovu prověřit a schválit.
- Kontroluje se jedinečnost termínů a skutečný čas v Europe/Prague včetně letního času. HOLD nesmí obsahovat staré approval. Interní věty o čekající revizi se nesmí dostat do veřejného článku.
- Žádný test nesmí sám nastavit skutečné schvalovací příznaky. Testy používají syntetická data pouze v paměti. Stav konkrétních běhů viz evidence auditu.


## Aktualizace 1. 12. 2026 – výslovný souhlas s nízkorizikovým automatickým režimem
Globální přepínač true. Vlastník nechce jednotlivé schvalování; po nové AI revizi je devět přesně vymezených nákupních a organizačních článků v režimu auto-reviewed, bez příznaků lidského schválení. Zbývajících 27 HOLD. Režim se nevztahuje na rizikové návody. Viz docs/AUTO-REDAKCNI-REVIZE-2027.md. Schválený přesný Git blob, aktuální větev, CSS, dostupnost zdrojů a izolovaná browser QA při vydání jsou povinné. Dřívější režim approved a požadavky pro něj se nemění. Žádná publikace před termínem, žádná záruka vydání ani právní bezvadnosti.


## Aktualizace 4. 12. 2026 – celoroční režim
Všech 27 HOLD návrhů nahrazeno nízkorizikovými organizačními a nákupními průvodci; 9 předchozích blobů beze změny. Fronta 36 auto-reviewed, 0 lidských approval. Přesné verze a podklady viz docs/AUTO-REDAKCNI-REVIZE-2027.md. Přepínač true, termíny beze změny. Vydání je podmíněné kontrolami a není garantováno. Nevytvářet falešná odborná ani právní schválení. Při změně obsahu nebo nejistotě HOLD.
