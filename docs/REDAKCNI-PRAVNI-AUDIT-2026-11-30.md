# FLAMBRO — redakční, bezpečnostní a právní screening 2027
Datum: 30. 11. 2026. Jurisdikce: ČR/EU. Stav: **HOLD všech 36 článků.** Jde o předběžnou rešerši a technické kontroly, nikoli právní stanovisko advokáta, certifikaci bezpečnosti ani potvrzení všech tvrzení. Články jsou určeny pro domácí grilování, nikoli pro provoz stravovací služby.

## Skutečně provedené kontroly
- 36 HTML návrhů: kontrola jednoho H1, kanonické adresy, noindex,nofollow, interních kotev, zdrojového seznamu, absence externě vkládaných obrázků a odkazu na vlastní projekt s bezpečným otevřením v nové kartě. Bez zjištěných strukturálních chyb. Při prvním průchodu 146 zdrojových odkazů v součtu, nikoli unikátních ani všech jednotlivě potvrzených; poté přidán zdroj k drůbeži.
- Regresní test 36 simulovaných vydání, HOLD, schvalovací podmínky, expirace, SHA-256, canonical, footer, magazín, sitemap, opakování a detekce poškození. PASS, žádné zápisy. [Běh](https://github.com/radegasttomyscz/flambro/actions/runs/46510763927).
- [Vizuální běh](https://github.com/radegasttomyscz/flambro/actions/runs/46510764066): 12/12 měsíčních úloh, 108/108 kontrol (1440, 390, 320 px); bez zjištěného přetečení stránky a testovaných prvků či JS chyb. Snímky uloženy do artefaktů. Jde o strojové kontroly, nikoli lidskou prohlídku všech snímků. Duben, říjen a listopad byly následně textově upraveny; ověřit finální commit v novém běhu. Souhrnný běh nenahrazuje samostatnou QA konkrétního schvalovaného commitu, kterou vyžaduje publikační skript.
- Úpravy: u ryb náhrada nedostupného zdroje Weber, u uzení a dlouhé přípravy náhrada nedostupného odkazu USDA FSIS ověřeným Alabama Cooperative Extension System; u zazimování zpřesněno skladování propanových lahví podle Weber. HZS je uváděn jako zdroj doporučení, ne jako automatický zákonný zákaz. Kuře: neoplachovat syrovou drůbež a oddělovat náčiní; steak, ryby a tabulka teplot: jasně vymezená americká doporučení a opatrnější obecné doporučení WHO Europe.
- Již vydaný článek grilovani-na-drevenem-uhli/index.html opraven na main (c56f13824faa185b2f1562abde8e9258f33c1b88): zdroj tabulky, vymezení druhů mletého masa, evropský kontext, kompatibilita zařízení, informace o AI. Změna v repozitáři není sama potvrzením úspěšného nasazení.
- Průchod textů vyhledáváním rizikových formulací (záruka, absolutní tvrzení, léčba, zákonnost, testování) a cílená kontrola vybraných tvrzení. Nejde o úplnou faktografickou ani plagiátorskou prověrku všech vět.

## Právní rámec a pravidla vydání
| Oblast | Riziko a pravidlo FLAMBRO | Podklad |
|---|---|---|
| Klamání spotřebitele | Nepoužívat nedoložené výkonnostní údaje, tvrzení o ceně, výsledky testů, bezpečnostní záruky, nepravdivé recenze. Rozlišovat názor, doporučení výrobce a nezávislé měření. | [634/1992 Sb., § 4–5a a příloha 1](https://www.zakonyprolidi.cz/cs/1992-634) |
| Reklama | Placenou spolupráci, affiliate provizi, darovaný výrobek nebo jiný obchodní vztah zřetelně přiznat v místě sdělení. Technický rel=sponsored není sám viditelným označením. Odkaz na Sytě a lehce výslovně říká, že jde o náš projekt; při změně obchodního vztahu přehodnotit označení. Uchovat doklady ke skutkovým reklamním tvrzením. | [40/1995 Sb.](https://www.zakonyprolidi.cz/cs/1995-40), [634/1992 Sb.](https://www.zakonyprolidi.cz/cs/1992-634) |
| Zdravotní a výživová tvrzení | V reklamních sděleních o potravinách pouze povolená tvrzení při splnění podmínek; neuvádět léčbu, detox, hubnutí ani zaručený zdravotní přínos. Obecnou redakční bezpečnost potravin nezaměňovat za reklamu na potravinu. | [ES 1924/2006](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32006R1924), [EU 1169/2011 čl. 7](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32011R1169) |
| Autorská práva | Odkaz na zdroj není licencí. Formulovat vlastní texty, citovat pouze přiměřeně a s uvedením autora/názvu/zdroje; u obrázků, fontů a převzatých schémat doložit oprávnění. Nepoužívat produktové fotografie bez licence. Vizuální QA neověřuje autorskoprávní původ. | [121/2000 Sb., § 31](https://www.zakonyprolidi.cz/cs/2000-121) |
| AI transparentnost | Čl. 50 odst. 4 AI Act od 2. 8. 2026: u AI vytvořeného textu informujícího o věcech veřejného zájmu je relevantní povinnost označení a výjimka při lidské kontrole a redakční odpovědnosti. Nelze bez dalšího říci, že každý článek o grilu spadá do působnosti. Preventivně označit všechny AI články, žádná vymyšlená jména odborníků ani fiktivní kontrola. | [Evropská komise – čl. 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50?full=1), [pokyny Komise](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations) |
| Bezpečnost potravin | Spotřebitelská doporučení, nikoli univerzální české právní limity. Oddělit syrové/hotové, kontrolovat teplotu sondou, důkladné propečení, chlazení. WHO Europe obecně doporučuje nejméně 70 °C ke snížení rizika; vyšší specifická doporučení mají přednost. Americké 63/71/74 °C a podmínku odpočinku uvádět přesně podle kategorie a původu. Bez tvrzení o nulovém riziku. | [WHO Europe](https://www.who.int/europe/news-room/fact-sheets/item/public-health-advice-on-food-safety-during-summer/), [EFSA](https://www.efsa.europa.eu/cs/safe2eat/proper-food-handling), [FoodSafety.gov](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures), [Health Canada](https://www.canada.ca/en/health-canada/services/meat-poultry-fish-seafood-safety/poultry-safety.html) |
| Domácí vs komerční příprava | Nařízení o hygieně potravin v čl. 1 odst. 2 písm. b) vyjímá domácí přípravu pro soukromou spotřebu. Rady nelze automaticky přenést na placené akce, restaurace či stánky. | [ES 852/2004](https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX:32004R0852) |
| Požár, CO, plyn a elektřina | Venkovní provoz spalovacích grilů, dohled, žádné improvizované opravy, respektovat pokyny konkrétního výrobce a místní omezení. Nehasit tuk vodou. Doporučení HZS není obecný zákaz všech balkonů. Lesní zákon omezuje otevřený oheň v lese a do 50 m od okraje; zkontrolovat konkrétní místo a výjimky. | [HZS ČR](https://hzscr.gov.cz/liberecky-kraj/grilovani-ma-sva-pravidla-aneb-jak-grilovat-bezpecne), [289/1995 Sb. § 20](https://www.zakonyprolidi.cz/cs/1995-289), [133/1985 Sb.](https://www.zakonyprolidi.cz/cs/1985-133) |
| Odpovědnost za škodu | Obecná prevenční povinnost a podle okolností odpovědnost za škodu. Disclaimer nenahrazuje bezpečný, správný text; zjištěnou nebezpečnou chybu bezodkladně řešit. | [89/2012 Sb., zejména § 2900, 2950 podle okolností](https://www.zakonyprolidi.cz/cs/2012-89) |

## Individuální rizikový registr článků
Všechny položky zůstávají HOLD; toto je seznam priorit kontrol, nikoli potvrzení právní bezvadnosti. Vysoké riziko znamená možné zdravotní či požární následky, střední zejména výrobkové a reklamní údaje.
| Termín | Slug | Priorita | Co doložit před uvolněním |
|---|---|---|---|
| 07.01. | prime-vs-neprime-grilovani | vysoká | Rozmístění paliva, kompatibilita, měření teplot, bezpečná manipulace. |
| 17.01. | drevene-uhli-vs-brikety | střední | Složení, vlastnosti a výkon pouze dle konkrétního paliva, žádné paušální srovnání. |
| 27.01. | jak-rozpalit-gril-podpalovaci-komin | vysoká | Návod, místo, palivo, rukavice a přesun žhavého uhlí. |
| 07.02. | jak-regulovat-teplotu-v-grilu-na-uhli | vysoká | Průduchy podle modelu, žádná univerzální poloha, dohled. |
| 17.02. | gril-na-uhli-plyn-nebo-elektrinu | střední | Srovnání podle podmínek, ne bez testu cena, bezpečnost či výkon. |
| 27.02. | jak-vybrat-prvni-zahradni-gril | střední | Specifikace, bezpečnostní pokyny, žádný fiktivní test nebo cena. |
| 07.03. | jak-vycistit-gril-po-zime | vysoká | Plyn, únik, závady, odpojení; nepředepisovat servisní zásahy laikovi. |
| 17.03. | jak-vybrat-grilovaci-teplomer | střední | Měřicí rozsah, přesnost a poloha sondy dle výrobce. |
| 27.03. | co-potrebuji-ke-grilovani | střední | Kompatibilita náčiní, ochranné pomůcky, žádné záruky. |
| 07.04. | jak-grilovat-kureci-maso | vysoká | Sonda, 74 °C podle US zdroje, hygiena, marináda, neoplachovat. |
| 17.04. | jak-grilovat-steak | vysoká | Celistvé vs nakřehčené maso, odpočinek, WHO vs USA, rizikové skupiny. |
| 27.04. | proc-se-maso-lepi-na-grilovaci-rost | střední | Příčiny jako možné, ne zaručené; olej a žár dle návodu. |
| 07.05. | teploty-masa-pri-grilovani | vysoká | Každá položka tabulky, původ, odpočinek, bezpečnostní omezení. |
| 17.05. | jak-grilovat-zeleninu | střední | Hygiena, nepřipalovat, žádná zdravotní tvrzení o potravinách. |
| 27.05. | proc-gril-kouri-a-vznikaji-plameny | vysoká | Požár tuku, nezvládnutelný požár, CO, návod. |
| 07.06. | kolik-jidla-na-grilovaci-party | vysoká | Modelový výpočet nikoli norma, chlazení, horké počasí. |
| 17.06. | jak-grilovat-burgery | vysoká | Mleté vs celistvé, příslušná vnitřní teplota, hygiena. |
| 27.06. | jak-bezpecne-grilovat-na-zahrade-a-terase | vysoká | HZS, místní omezení, podmínky domu, nepravdivý univerzální zákaz vyloučit. |
| 07.07. | jak-grilovat-ryby | vysoká | Přesný řez, chlazení, US hodnota vs WHO, sonda. |
| 17.07. | jak-udrzet-stabilni-teplotu-pri-dlouhem-grilovani | vysoká | Teplota prostředí i pokrmu, dohled, přikládání. |
| 27.07. | rost-grilu-litina-nerez-smalt | střední | Materiál a údržba dle výrobce, ne univerzální životnost. |
| 07.08. | low-and-slow-jak-zacit | vysoká | Časově-teplotní metodika, rozdíl prostředí a středu, plné rozmrazení. |
| 17.08. | uzeni-na-grilu-jake-drevo | vysoká | Jen určené dřevo, žádná konzervace studeným kouřem, teplé uzení a teploty. |
| 27.08. | jak-naplanovat-grilovani-pro-vice-lidi | vysoká | Domácí akce, chlazení, dohled, příprava v dávkách. |
| 07.09. | jak-vycistit-grilovaci-rost | vysoká | Materiál roštu, odpojení, vychladnutí, bezpečná čisticí pomůcka. |
| 17.09. | nejcastejsi-chyby-pri-grilovani | vysoká | Konkrétní model, hygiena, náprava nesmí zvýšit riziko. |
| 27.09. | jak-pestovat-bylinky-ke-grilovani | střední | Podmínky pěstování dle druhu, bez léčebných slibů. |
| 07.10. | jak-zazimovat-gril | vysoká | Uskladnění konkrétní lahve, odpojení a požární podmínky. |
| 17.10. | grilovani-v-zime | vysoká | CO, vítr, povrch, žádné přesunutí spalovacího grilu dovnitř. |
| 27.10. | jak-prodlouzit-zivotnost-grilu | střední | Životnost bez číselných slibů, servis dle výrobce. |
| 07.11. | jak-vybrat-gril-jako-darek | střední | Vhodné stanoviště, žádný skrytý komerční vztah, nezávislost srovnání. |
| 17.11. | grilovaci-prislusenstvi-jako-darek | střední | Kompatibilita a určení výrobku, zveřejnit případnou provizi. |
| 27.11. | kotlovy-gril-jak-funguje | vysoká | Konkrétní konstrukce, poklop, průduchy, palivo. |
| 07.12. | jak-pripravit-grilovani-v-chladnem-pocasi | vysoká | Vítr, kluzký povrch, skladování pokrmů, CO. |
| 17.12. | jak-vybrat-prenosny-gril | vysoká | Místo, otevřený oheň, pravidla kempu, palivo a návod. |
| 27.12. | jak-naplanovat-grilovaci-vybaveni-na-dalsi-sezonu | střední | Skutečné potřeby, kompatibilita, žádné neověřené úspory. |

## Závazná redakční brána
Před schválením: pro každé faktické tvrzení konkrétní pasáž důvěryhodného zdroje a datum kontroly, u bezpečnostních údajů odborná kontrola, u právních tvrzení aktuální znění a působnost; nepodložené odstranit. Ověřit práva k materiálům, skutečné obchodní vztahy a přiznání AI. Lidský editor musí článek skutečně pročíst a převzít odpovědnost; podle tématu konzultovat odborníka či advokáta. Ručně projít vykreslení a zkontrolovat konkrétní commit. Uložit evidenci v evidenceRef, SHA-256 textu, draftCommit, platnost, qaRunUrl, ownerApproved, sourceReview, visualReview, safetyReview, legalReview, humanEditorialReview. Žádné skutečné schvalovací příznaky nebyly nastaveny. Testovací příznaky jsou výlučně syntetické, bez zápisu. V případě nejasností nepublikovat. Legislativu, odkazy a doporučení znovu prověřit v termínu vydání 2027.

## Další rizika mimo obsah
- Na hlavní stránce je blok prodávajícího s názvem projektu, městem, IČO a e-mailem. Z něj nelze ověřit úplné identifikační a předsmluvní údaje. Pokud se prodávají vlastní truhlíky spotřebitelům na dálku, prověřit právní identitu, sídlo/adresu, reklamační informace, odstoupení, informace o výrobci, identifikaci výrobku a případná bezpečnostní upozornění podle konkrétního prodejního modelu a GPSR. [EU 2023/988 čl. 19](https://eur-lex.europa.eu/eli/reg/2023/988/oj?locale=cs). Bez ověření skutečného prodejního procesu nelze konstatovat porušení.
- HTML používá vzdálené Google Fonts. Prověřit přenos osobních údajů, licenci fontů, zvážit lokální fonty, doplnit pravdivé informace o ochraně osobních údajů. Samotné vzdálené fonty nejsou důkaz netechnických cookies. [ÚOOÚ](https://uoou.gov.cz/verejnost/qa-otazky-a-odpovedi/cookies). Před analytikou/marketingovým měřením prověřit souhlasy a informační povinnosti.
- Návrhy jsou v pracovních větvích veřejného repozitáře. Nejsou nasazené na flambro.cz, ale GitHub je může veřejně zobrazit; noindex není ochrana důvěrnosti. Pokud je nutná neveřejnost, řešit oddělené privátní úložiště.

## Závěrečný technický záznam
- Opakovaný vizuální běh po všech výše uvedených obsahových úpravách: [46511487963](https://github.com/radegasttomyscz/flambro/actions/runs/46511487963), 12/12 měsíčních úloh, 108/108 kontrol PASS. Přesné kontrolované commity:
- visual (kveten): 9286beafa8459cfc8b0501a9f4e5d99339223dbc (9/9)
- visual (cerven): fbfcfe939db2497a2403bbe57fe968ddc7e61c57 (9/9)
- visual (srpen): bb6e610a393fd70034b677709f98c47ef43f01ff (9/9)
- visual (rijen): 0e2eccf84c473df96f421103a4d76caa3fd2609c (9/9)
- visual (brezen): 263cca463d3c7fb5b9a70c6273c2386f50ec3de5 (9/9)
- visual (unor): b4fa556ac0db551f9ecc469f2297e933fc6bd1a8 (9/9)
- visual (leden): 5939040fc902a6d159b674090f1e7c84d880b4ea (9/9)
- visual (duben): 098c4745f6e39c3e609f9b7cda2ac1cc3c72f9c3 (9/9)
- visual (cervenec): 032f123e85a2ae8bf7801cd75f17e02508751e4a (9/9)
- visual (zari): 420d2432fefab030c35034f1290d8ee33033b574 (9/9)
- visual (listopad): 85e3ad9d205244caa193e121c7a13fd8b1dde24c (9/9)
- visual (prosinec): 79af0201fd6abab06bf81dd25d2552ce217fcec4 (9/9)
- Opakovaná [simulace 46511488012](https://github.com/radegasttomyscz/flambro/actions/runs/46511488012): PASS 36, žádné zápisy.
- PR #5 sloučen do main, commit 6f8b6ca8ebcdb9d4e19cb4eba1e8d2bae0c9ba4c. Ověřená produkční fronta: 36 HOLD, 0 schválených, prázdné receipts. Žádné skutečné vydání plánovaného článku. Lidské, odborné a individuální zdrojové kontroly zůstávají povinné; snímky nebyly kompletně ručně prohlédnuty.
