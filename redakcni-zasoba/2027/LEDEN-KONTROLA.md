# Kontrola lednových článků FLAMBRO 2027

**Stav k 30. listopadu 2026: REDAKČNĚ REVIDOVÁNO / NEDOSTATEČNÉ PRO SCHVÁLENÍ K PUBLIKACI**

Tři články jsou připravené jako HTML návrhy v `redakcni-zasoba/2027/`. Není aktivována žádná automatická publikace ani schválení. Datum 7., 17. a 27. ledna je pracovní plán, nikoli závazek vydání.

## 1) Přímé vs. nepřímé grilování
- Podklady: Weber „Charcoal Grilling Methods“ a „Fire Configurations“, HZS ČR bezpečnost grilování.
- Přímo doloženo: uhlí pod jídlem při přímé metodě; mimo jídlo při nepřímé; 50/50 kombinace; u nepřímé metody práce s poklopem.
- Originální grafika: schéma pohledu shora, označené jako ilustrace. Není zobrazením přesného množství paliva.
- Ověřeno otevřením původních zdrojů 30. 11. 2026: přímý i nepřímý žár, uspořádání paliva a kombinovaná metoda. Doplněna krizová formulace při nezvládnutelném požáru. Před vydáním porovnat s relevantními návody konkrétních grilů; zdroje znovu otevřít v době vydání.

## 2) Dřevěné uhlí vs. brikety
- Podklady: Weber FAQ o palivu a Weber průvodce grilem na uhlí; HZS ČR.
- Důležitá omezení: chování paliv je popsáno jako obecný rámec / podle výrobce. Nevyvozovat, že údaje pro brikety Weber platí pro všechny značky.
- Záměrně vynecháno: univerzální doba hoření, teplota, poměr spotřeby, výrok o zdravotní závadnosti konkrétních paliv, neověřené ekologické výhody.
- Opraveno: tabulka i doporučení nyní výslovně odkazují na údaje Weberu k jeho výrobkům. **Není to nezávislé srovnání všech značek.** Před vydáním zhodnotit, zda není vhodné získat nezávislý odborný podklad; bez něj nepřidávat univerzální hodnocení či doporučení konkrétních výrobků.

## 3) Podpalovací komín krok za krokem
- Podklady: Weber – „How to use a charcoal chimney starter“, HZS Libereckého kraje, HZS Jihomoravského kraje k oxidu uhelnatému.
- Hlavní přidaná hodnota: detailní návod ke komínu, nikoli opakování celého postupu grilování.
- Doloženo: použití grilovacího palivového roštu pro zapalování podle návodu, přívod vzduchu, kontrola stavu uhlí místo fixního časovače, použití ochranných rukavic, riziko horkého komína, nevhodnost vysoce hořlavých kapalin a samozápalného uhlí v komínu (uvedeno v návodu Weberu).
- Opraveno: stav připravenosti paliva je nyní popsán přesněji podle Weberu; upozornění na nebezpečí oxidu uhelnatého doplněno o český zdroj HZS. U jiných výrobců komínů se mohou bezpečnostní pokyny lišit. Žádné univerzální časy a množství.

## Přísná kontrola před schválením
1. **Provedeno 30. 11. 2026:** otevřeny všechny původně citované stránky Weberu a HZS a zkontrolovány hlavní faktické a bezpečnostní formulace; nepodložené zevšeobecňování upraveno. **Před vydáním opakovat** kontrolu aktuálnosti a dostupnosti URL.
2. **Částečně provedeno:** základ bezpečnosti doložen HZS ČR, riziko CO doplněno zdrojem HZS JMK. Zbývá kontrola konkrétního návodu výrobce před publikací a případná nezávislá odborná oponentura.
3. **Provedeno v rozsahu textové revize:** zpřesněny formulace a třetí článek vymezen na komín, nikoli celý proces grilování. Závěrečný čtenářský průchod je stále vhodný.
4. Vizuálně otestovat na desktopu a mobilu, nejlépe v náhledu bez nasazení.
5. **Základní kontrola provedena:** všechny tři návrhy mají právě jedno H1, unikátní ID, funkční interní kotvy, title, description, canonical, noindex a návrhové datum; ostré URL zatím neexistují. Skutečné vykreslení a dostupnost interních či externích odkazů ověřit před vydáním.
6. Pouze po explicitním schválení změnit stav na `approved`, odstranit draftové `noindex` v publikované verzi, doplnit stránku do magazínu a sitemap.
7. Automatické zveřejnění a GitHub Actions zatím nejsou nastavené.

## Rozhodnutí redakční kontroly

| Článek | Zdrojová a textová kontrola | Schválen k vydání |
|---|---|---|
| Přímé vs. nepřímé grilování | Provedena, bezpečnostní formulace zpřesněna | **NE** – chybí vizuální QA, revize konkrétních návodů a finální schválení |
| Dřevěné uhlí vs. brikety | Provedena, marketingová tvrzení výrobce jasně označena | **NE** – chybí nezávislé posouzení srovnání nebo vědomé schválení jeho omezení, vizuální QA |
| Podpalovací komín | Provedena, doplněn zdroj HZS pro oxid uhelnatý | **NE** – chybí kontrola modelově specifických pokynů a vizuální QA |

Žádný článek nyní nesmí přejít do stavu `approved` ani být zařazen do automatického publikování. Schvalování vždy vyžaduje samostatný krok vlastníka projektu. Nejedná se o certifikaci bezpečnosti ani právní kontrolu.

## Citované zdroje ověřené při rešerši
- https://contact-emea.weber.com/hc/en-us/articles/360000623338-Charcoal-Grilling-Methods
- https://www.weber.com/TH/en/grill-skills/mastering-charcoal/charcoal/fire-configurations/weber-34138.html
- https://contact-emea.weber.com/hc/en-us/articles/360000622838-What-s-the-difference-between-Lump-Charcoal-and-Briquettes
- https://www.weber.com/GB/en/blog/charcoal-barbecuing/how-to-use-a-charcoal-barbecue/weber-256466.html
- https://www.weber.com/GB/en/blog/how-to-use-a-charcoal-chimney-starter/weber-30557.html
- https://hzscr.gov.cz/liberecky-kraj/grilovani-ma-sva-pravidla-aneb-jak-grilovat-bezpecne

- https://www.krizport.cz/rady/chytre-blondynky-radi/nebezpecne-latky

## Důkladný druhý průchod — 30. 11. 2026

### Přehled zdrojů podle významu
- **Přímé/nepřímé grilování:** Weber Charcoal Grilling Methods — výslovně popisuje přímé grilování s uhlím pod jídlem, nepřímou metodu s uhlím po stranách a kombinaci 50/50. Weber Fire Configurations popisuje další sestavy grilu. HZS ČR — odstupy, dohled, požár a volání 150/112. Proto jsou obě techniky popsány jako možné konfigurace **u vhodných grilů**, nikoliv bezpodmínečné pravidlo pro všechny modely.
- **Uhlí/brikety:** Weber FAQ uvádí své konkrétní produkty a jejich zamýšlené použití; nejde o srovnání všech značek. Pro karbonizaci dřeva doplněna primární odborná publikace FAO `https://www.fao.org/4/X5555E/x5555e03.htm`; pro způsob výroby briket FAO `https://www.fao.org/4/x5328e/x5328e0c.htm`. Tvrzení o složení briket Weber má nyní přímý produktový zdroj `https://www.weber.com/GB/en/accessories/fuel/briquettes--and--lumpwood/17591.html`. **Nevydávat obchodní marketing výrobce za nezávislý laboratorní test.**
- **Podpalovací komín:** Weber How to use a charcoal chimney starter obsahuje kroky, bezpečný povrch, přívod vzduchu, vrstvu světlého popela, dohoření podpalovače, rukavice a zákaz rizikových kapalin i samozápalného uhlí. HZS ČR řeší bezpečné umístění a popel. Krizport HZS JMK `https://www.krizport.cz/rady/chytre-blondynky-radi/nebezpecne-latky` výslovně uvádí, že zahradní gril je zdrojem rizika oxidu uhelnatého a nesmí se používat v uzavřených prostorech.

### Technická kontrola návrhů
- **PASS (statický kód):** všechny tři mají jednu H1, unikátní HTML ID, platné cíle místních kotev, canonical, description, noindex a veřejné odkazy na ověřitelné zdroje. Počet odkazů na konkrétní zdroje: 3 / 6 / 3; žádná citace nepřekračuje počet položek seznamu.
- **PŘIPRAVENO / VÝSLEDEK NENÍ DOSTUPNÝ:** Playwright automatická kontrola desktop 1440 px, mobil 390 px a malý mobil 320 px a devět celostránkových screenshotů. Kód `tools/qa-lednove-clanky.py`; automatizace `.github/workflows/qa-lednove-clanky.yml` na pracovní větvi. Test **nepublikuje články**. Nevyvozovat, že screenshoty byly vytvořeny nebo že testy prošly, dokud není ověřený konkrétní běh GitHub Actions a vizuálně zkontrolovány snímky.

### Rozhodnutí
**Nadále HOLD (nepublikovat).** Ověření zdrojů a statického HTML je dokončeno, ale výsledek reálného testu vykreslení nebylo možné z tohoto pracovního prostředí převzít. Navíc schází nezávislé odborné potvrzení konkrétních bezpečnostních pokynů a finální schválení vlastníkem. Dokud tyto brány nejsou splněny, nepřesouvat žádný článek do `main` ani na stav `approved`.
