# Publikační mechanismus – testovací etapa
Stav: 30. 11. 2026. **Nezveřejňuje nic na ostrém webu.**

- Fronta: `redakcni-zasoba/2027/publikacni-fronta.json`. Všechny tři lednové položky mají stav hold a approval=null.
- Generátor `tools/plan-release.mjs`: termín s časovým posunem, čtyři explicitní schvalovací brány (vlastník, zdroje, vizuál, bezpečnost), platnost kontroly, reference na QA a důkazy, SHA-256 přesného znění návrhu. Při chybě zastaví celý výstup. Připravuje HTML článku, kartu a ItemList magazínu a sitemap; neprovádí síťové operace ani push.
- `tools/check-release.mjs`: používá SHA-256 a aktuální checkout main; otestuje HOLD, časový termín, změnu obsahu, propadlou kontrolu, chybějící vizuální schválení a duplicitní záznam. Vytváří syntetický výstup pouze v dočasné složce. Syntetická reference QA je výhradně testovací, není schválením skutečného článku.
- `.github/workflows/release-preview.yml`: kontrola v oddělené větvi s read-only oprávněními. Nemá deploy ani zápis do main.

## Ověřeno
Přímá zkouška čisté transformační funkce nad aktuálními soubory main a návrhy: 8 kontrol PASS (HOLD, před termínem, modelové 3 výstupy, odkaz v magazínu, sitemap, odstranění noindex, zamítnutí změny obsahu, propadlé schválení). Použit syntetický ověřovací digest, nikoli produkční schválení. Běh plného testu se skutečným SHA-256 v GitHub Actions zatím nepotvrzen. Reálné screenshoty článků po opravě ubuntu-24.04 zatím nebylo možné získat.

## Před aktivací produkce
- Prohlédnout screenshoty a vyřešit případné problémy. Doplnit a ověřit důkazní a odbornou kontrolu článků a schválení vlastníkem.
- Ověřit konkrétní zelený běh release-preview. Nikdy nezaměňovat syntetický termín/test za schválení.
- Otestovat více po sobě jdoucích vydání, pořadí článků, obnovu po chybě, souběh a ochranu proti opakovanému vydání. Nynější generátor existující URL odmítá, nikoli automaticky obnovuje. Je to záměrná pojistka v prototypu.
- Pro produkční automatizaci je nutné zvolit podporovaný způsob skutečného deploye. GitHub uvádí, že commit vytvořený s GITHUB_TOKEN nespouští GitHub Pages build: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site . Zvažujeme vlastní Pages workflow s přímým deployem, ale změnu nastavení produkčního webu provedeme až po ověření a schválení. Při migraci zachovat veškeré veřejné soubory a vlastní doménu.
- Naplánované workflow běží z výchozí větve; GitHub může běh opozdit nebo deaktivovat při 60 dnech nečinnosti veřejného repozitáře: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows .
- Pozor: pracovní větev veřejného repozitáře není soukromá; drafty nejsou nasazeny na flambro.cz, ale lze je najít na GitHubu. Pro důvěrné návrhy je nutné samostatné soukromé úložiště.
