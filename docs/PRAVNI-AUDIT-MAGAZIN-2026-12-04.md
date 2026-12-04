# Opakovaný právní audit FLAMBRO — magazín bez prodeje, 4. 12. 2026

Navazuje na PR #20 a právní audit z téhož dne. Zadavatel rozhodl o odstranění truhlíků. Výchozí main: 252b7ecaed2f34bca660d9097cb37c6c0c720e0d. Rozsah: všechny čtyři veřejné HTML stránky, navigace, SEO metadata, soukromí, galerie, statické soubory a publikační transformace; opětovná kontrola právních zdrojů. Nejde o advokátní stanovisko ani potvrzení všech interních procesů.

## Provedené změny
- Odstranění celé sekce, odkazů na ni, prodejní historie v popisu projektu, nepoužívaného CSS galerie/produktů/lightboxu, složky bedynky (včetně fotografií a jejího JSON) a kořenového photos.json. Starší git historie a pracovní větve nejsou smazány; veřejný repozitář není soukromý archiv.
- Flambro prezentováno jako informační magazín bez nových objednávek. Ponechána identifikace provozovatele, e-mail, informace o zpracování údajů a kontakt pro dřívější nákupy včetně ADR. Zásah neruší smlouvy ani povinnosti vůči zákazníkům.
- Budoucí publikace odstraňuje starý odkaz na nabídku z výsledného HTML a kontroluje nepřítomnost prodejních cest. Přesné pracovní verze článků a společné CSS neměněny; 9 auto-reviewed, 27 HOLD, globální přepínač true.
- Konfigurace Jekyll vylučuje docs, tools a README.md z veřejného buildu; v GitHubu zůstávají veřejné. Nepředstavuje ochranu důvěrnosti.
- Automatický test čtyř stránek ve třech šířkách ověřuje i interní cesty a kotvy, absenci produktových souborů, externích požadavků, cookies a úložišť. Regresní test 36 simulací a devíti skutečných evergreen výstupů.

## Aktualizovaný právní registr
| Oblast | Po ukončení prodeje | Co zbývá |
|---|---|---|
| Nové smlouvy na dálku, předsmluvní informace, doprava, platba, odstoupení | Odstraněna webová nabídka; pro tento model nového prodeje se nevyžadují | Nepřijímat objednávky jiným kanálem pod projektem; při obnovení kompletní nové posouzení |
| GPSR | Žádné nové nabídky výrobků; odpadá řešení nového uvedení na trh v rámci tohoto projektu | Povinnosti u již uvedených výrobků, dokumentace a případná nápravná opatření trvají podle okolností; GPSR čl. 9 |
| Starší smlouvy a reklamace | Kontaktní cesta a ADR zachovány | Skutečný stav dřívějších smluv a dokumentace nelze ověřit; plnit existující závazky, zachovat evidenci |
| Hosting | Odstraněno riziko aktivní e-commerce nabídky na Pages | Před reklamou, affiliate nebo jinou komerční činností znovu posoudit GitHub Pages limits; nelze garantovat soulad všech budoucích modelů |
| GDPR / § 435 OZ | Stránka ochrany soukromí, identifikace, kontakt zachovány | Ověření aktuálního oficiálního registru, správce, retence e-mailů, zpracovatelů a zabezpečení účtů. ARES REST nedostupný při tomto auditu; žádná změna dosud uvedených podnikatelských údajů. |
| Cookies | Bez marketingových a analytických skriptů v kontrolovaném kódu; odstraněny externí fonty | Lokální test není audit produkčního CDN; při zavedení sledování posoudit souhlas před spuštěním |
| Obsah, AI, autorská práva | Veřejný článek přiznává AI a uvádí zdroje, nové články kontrolovány podle stávajících bran | Nevytvářet fiktivní testy nebo odborné schválení; doložit práva k logu a ostatním materiálům, ověřovat bezpečnostní tvrzení a aktuálnost; 27 HOLD |
| Komerční odkazy | Odkaz na vlastní projekt zůstává transparentně popsán; technické rel=sponsored | Při jakékoli provizi či placené spolupráci viditelně přiznat skutečný vztah, znovu posoudit hosting |

## Zdroje ověřené 4. 12. 2026
- ČOI: https://coi.gov.cz/pro-podnikatele/informace-pro-prodejce-zbozi-a-sluzeb/reklamace-zbozi-a-sluzeb/ ; https://coi.gov.cz/informace-o-adr/
- GPSR konsolidované znění: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02023R0988-20260529
- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits ; technická data https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- ÚOOÚ: https://uoou.gov.cz/verejnost/qa-otazky-a-odpovedi/cookies ; GDPR čl. 13 https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX%3A32016R0679
- AI Act čl. 50 https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50?full=1

Veřejný webový nástroj při kontrole před změnou vrátil starší znění homepage ještě s nabídkou, přestože předchozí Pages deployment podle Actions uspěl. Nelze rozhodnout, zda šlo o cache nebo problém distribuce. Vyžadovat potvrzení nového Pages buildu a pokud možno nezávislou HTTP kontrolu. Nelze garantovat nepřítomnost starého obsahu v cache, indexech, git historii a pracovních větvích. Před nasazením ověřit PR testy; po nasazení zkontrolovat skutečné URL.
