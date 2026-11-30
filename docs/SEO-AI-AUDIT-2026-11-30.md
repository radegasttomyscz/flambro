# FLAMBRO — technický SEO a AI SEO audit
Datum: 30. 11. 2026
Stav: kontrola zdrojových souborů + vybraná veřejná URL. Nejedná se o ověřený audit indexace, výkonu ani právní revizi.

## Rozsah
- `/`, `/magazin/`, `/grilovani-na-drevenem-uhli/`
- `sitemap.xml`, `robots.txt`, propojení mezi stránkami, metadata a JSON-LD.
- Použity soubory na hlavní větvi GitHub repozitáře `radegasttomyscz/flambro` a veřejně dostupná doporučení Google Search Central.

## Zjištěno a opraveno
1. Homepage obsahovala starý, jednostranný LocalBusiness JSON-LD popis činnosti. Nahrazeno grafem `Organization` + `WebSite` + `WebPage` odpovídajícímu skutečně prezentované kombinaci magazínu a výroby truhlíků. Nevymýšlíme adresu ani provozovnu.
2. Odstraněna zastaralá `meta keywords` na homepage a tvrzení o přesných rozměrech OG náhledového obrázku, která nebyla prokázána.
3. Magazín: doplněn `BreadcrumbList` a propojení `CollectionPage` s identitou webu; základní OG obrázek a Twitter summary.
4. Existující článek: doplněna `Article` data `datePublished=2026-11-30` (datum uvedené veřejně v článku), redakční autorství `Organization`, `WebPage` a `BreadcrumbList`; základní sociální náhled. Neuváděno falešné datum aktualizace ani neexistující osobní autor.
5. Ověřen syntakticky validní JSON všech JSON-LD bloků po aktualizaci, přítomnost jedné H1 na každé HTML stránce, canonical/title/description, základní vnitřní kotvy.
6. Sitemap obsahuje pouze 3 zveřejněné URL; `robots.txt` ji uvádí a přístup botům neblokuje.

## Otevřené body — nehlásit jako hotové
### Vysoká priorita
- **Google Search Console:** ověřit vlastnictví domény, stav načtení `sitemap.xml`, indexaci všech tří URL, případné důvody vyloučení a skutečné dotazy. Bez GSC není možné tvrdit, že Google URL indexoval.
- **HTTP dostupnost a přesměrování:** externí automatizované načtení `/magazin/`, článku a sitemap skončilo chybou ve vyhledávacím nástroji; samostatný HTTP klient v prostředí nevyřešil DNS. Nutno ověřit v běžném prohlížeči status 200, HTTPS, variantu s/bez www a trailing slash. Toto **není důkaz**, že stránky veřejně nefungují.
- **Vizuální/performance test:** mobilní zobrazení, přístupnost, kontrast, velikosti obrázků, Core Web Vitals přes PageSpeed Insights/CrUX. Bez naměřených dat nepřiřazovat skóre.

### Střední priorita
- Nahradit generický obrázek `logo.webp` pro sociální náhledy vlastními pravdivými titulními obrázky článků. Uvést skutečnou velikost až po kontrole.
- Zkontrolovat produktová tvrzení homepage („odolnější a trvanlivější než běžné dřevěné bedýnky“) — jde o srovnání, které může vyžadovat doložení; pokud nelze doložit, odstranit či neutrálně přeformulovat. **Nezpracováno automaticky**, aby se nepoškodil produktový obsah bez redakční kontroly.
- U článků zavést pečlivou evidenci autora/editorů a datum aktualizace jen pokud je doložené, reálné a čtenářsky viditelné.
- Rozšířit interní prolinkování a tematické rozcestníky až s nově zveřejněnými články, aby nevznikaly slepé nebo falešné odkazy.
- Při publikaci dalších článků aktualizovat `ItemList` magazínu a sitemap zároveň, nikoliv ručně později.

## AI SEO
Google Search Central uvádí, že pro AI Overviews / AI Mode nejsou zvláštní technické požadavky navíc. Základ: indexovatelné URL, užitečný spolehlivý obsah, textově dostupné důležité informace, vnitřní odkazy, kvalitní relevantní ilustrace a strukturovaná data shodná s viditelným obsahem. Žádné „speciální llms.txt“ jako povinný nástroj ani záruka citací. Dodržovat přísnou politiku zdrojů v `docs/automaticke-publikovani-2027.md`.

Odkazy:
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/essentials

## Lednové články
Tři návrhy jsou v separátní větvi `drafts/leden-2027`, nikoliv v `main`. Nemají být veřejně publikované ani automaticky schválené. Před nasazením: kontrola pravdivosti všech tvrzení proti originálním zdrojům, jazyková korektura, preview na mobilu, validita schémat a finální osobní souhlas s publikací. Současný audit není schválením redakčních návrhů.

## Provozní doporučení
Nejdřív ověřit dostupnost a indexaci současných 3 URL, poté schválit a otestovat první lednový článek, a až pak zavést automatické nasazení s kontrolou stavu `approved`. U časově proměnlivých údajů kontrolovat aktuálnost těsně před zveřejněním.
