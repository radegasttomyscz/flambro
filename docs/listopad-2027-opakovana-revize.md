# Listopad 2027 – opakovaná revize 1. 12. 2026

Navázání po přerušení předchozí konverzace. Původní listopadové návrhy byly dohledány a znovu přečteny. **Bezpečnost a důvěryhodnost Flambra mají přednost před návštěvností i výdělkem.** Všechny tři položky zůstávají HOLD; žádná není publikována ani schválena.

## Přesná kontrolovaná verze

- Větev: `drafts/listopad-2027`
- Commit: `193288ac24663d4faad44a85b7dcf61b1761ed68`
- Původní detailní [protokol zdrojové kontroly](https://github.com/radegasttomyscz/flambro/blob/193288ac24663d4faad44a85b7dcf61b1761ed68/redakcni-zasoba/2027/LISTOPAD-KONTROLA.md).
- [Automatická browser QA](https://github.com/radegasttomyscz/flambro/actions/runs/46678689327): stav completed, conclusion success, head_sha shodné s uvedeným commitem. Ověřen úspěch kroku spuštění Python QA i uploadu artefaktů. Jde o výsledek automatizovaného testu, ne o nově provedený ruční vizuální audit.

| Termín | Slug | HTML blob |
|---|---|---|
| 7. 11. 2027 | jak-vybrat-gril-jako-darek | cb06abd3dedc36a58912263307375c69bdb901da |
| 17. 11. 2027 | grilovaci-prislusenstvi-jako-darek | eea5bef35ce261f382ec98b7eeb482a47920255d |
| 27. 11. 2027 | kotlovy-gril-jak-funguje | b4f12a0e239dee65fedcffaae6a0f4632a503eb9 |

## Opakované ověření obsahu

### 7. 11. – Jak vybrat gril jako dárek

- [HZS ČR – Grilování má svá pravidla](https://hzscr.gov.cz/liberecky-kraj/grilovani-ma-sva-pravidla-aneb-jak-grilovat-bezpecne): potvrzen návod výrobce, odstup, stabilita a nedoporučení balkonů/lodžií. Článek z doporučení nedělá plošný zákaz.
- [Krizport HZS JHM – Nebezpečné látky](https://www.krizport.cz/rady/chytre-blondynky-radi/nebezpecne-latky): část prevence otravy CO potvrzuje, že zahradní gril nepatří do uzavřeného prostoru.
- [Evropská komise – Safe products for consumers](https://ec.europa.eu/safety-gate/screen/pages/PSaC), část How to buy safe; [Safety Gate](https://ec.europa.eu/safety-gate/screen/home): potvrzena kontrola identifikace výrobce, dokumentace a bezpečnostních upozornění. Nenalezení upozornění není zárukou bezpečnosti.
- [ČOI – Nákup přes internet](https://coi.gov.cz/faq/a-nakup-pres-internet-2/): podmínky, skutečný prodávající a odstoupení/reklamace. Text neslibuje prodloužené vrácení po svátcích, nepaušalizuje lhůty ani konkrétní smlouvy. Dobrovolné vrácení odlišeno od odstoupení.

### 17. 11. – Grilovací příslušenství jako dárek

- [EFSA – Správná manipulace s potravinami](https://www.efsa.europa.eu/cs/safe2eat/proper-food-handling), otázka 4 a vyjádření k teploměrům: potvrzeno použití potravinářského teploměru. Text nepřebírá vizuální ukazatele propečení, číselné teploty ani záruky.
- HZS (výše): potvrzen návod a ochranné rukavice; jejich konkrétní vhodnost závisí na dokumentaci.
- [Health Canada – Food safety tips for barbecuing](https://www.canada.ca/en/health-canada/services/general-food-safety-tips/food-safety-tips-barbecuing.html), Barbeque brush safety: potvrzeno riziko uvolněných kovových štětin, kontrola pomůcky i grilu, vyřazení při uvolňování a alternativy. Převzat pouze obecný mechanický hazard, nikoliv kanadské právní či teplotní limity.
- Evropská komise a Safety Gate (výše): potvrzeno doporučení prověřit dokumentaci a bezpečnostní upozornění. Článek nehodnotí konkrétní výrobky.

### 27. 11. – Kotlový gril na uhlí

- [Weber CZ – Bar-B-Kettle 1502062](https://www.weber.com/CZ/cs/grily-na-d%C5%99ev%C4%9Bn%C3%A9-uhl%C3%AD/1502062.html): znovu potvrzeny uváděné součásti (oba rošty, poklop, průduchy, teploměr, popelník, nohy, kola, police). Text je označen jako katalogový příklad výrobce, ne nezávislý test. Marketingová hodnocení, ceny, záruky a kapacita nebyly převzaty.
- [Weber – Charcoal Grilling Methods](https://contact-emea.weber.com/hc/en-us/articles/360000623338-Charcoal-Grilling-Methods): potvrzena rozlišení přímého, nepřímého a kombinovaného uspořádání. Text nepřebírá detailní práci se žhavým palivem ani časy a teploty.
- HZS a Krizport (výše): potvrzeny zásady stanoviště, dohled do vychladnutí, návod a riziko CO.

## Reklama a technická kontrola

Znovu otevřeny také [ČOI – Nekalé obchodní praktiky](https://coi.gov.cz/faq/nekale-obchodni-praktiky-od-6-1-2023/) a [ČOI – Recenze](https://coi.gov.cz/recenze/). V návrzích nejsou žebříčky výrobků, slevy, fiktivní spotřebitelské zkušenosti ani affiliate produktové odkazy. Patička obsahuje existující odkaz na sesterský projekt. Reálné obchodní vztahy nebylo možné ověřit jen z kódu.

Statická kontrola všech 3 HTML: právě jeden H1, odpovídající canonical, noindex,nofollow, existující cíle všech vnitřních kotev, unikátní ID, přiznané využití AI. Počty uvedených zdrojů 5/5/4. Tituly a termíny odpovídají frontě. Automatické browser QA doloženo výše.

## Rozhodnutí

Při druhém čtení nebyl zjištěn rozpor klíčových kontrolovaných tvrzení s otevřenými podklady, který by vyžadoval bezprostřední zásah. Zachováváme existující HTML a jeho již testované verze; neměníme text jen kvůli revizi. Neměníme termíny, slugs, veřejné stránky, ani pravidla publikace. Doporučené drobné redakční zpřesnění při finální kontrole: v článku o výběru grilu výslovně odlišit ověřování podmínek před nákupem od kontroly stability po sestavení, u zdrojů případně doplnit přímé kotvy k jednotlivým položkám.

**Omezení:** automatizovaný test nenahrazuje ruční prohlídku screenshotů. Tato revize není nezávislý odborný posudek, právní stanovisko, test fyzických výrobků ani lidské schválení. Aktuálnost před listopadem 2027 nelze dnes potvrdit. Podmínky vydání zůstávají nezměněny: ruční vizuální kontrola, aktuálnost, skutečné obchodní vztahy, potřebné odborné a právní posouzení a lidské schválení konkrétní verze. Approval zůstává null.
