# CASHUP — Crosswalk tassonomia economica 33 divisioni ↔ mappa monetizzazione 26 aree
**Data:** 24 dicembre 2026  
**Branch:** `integration/cashup-main-sync-2026-12-24`

## Scopo e regola
Sono stati confrontati `ecosystem/cost-funding-matrix.json` (33 divisioni economiche), `ecosystem/module-economic-traceability.json` (84 moduli) e `ecosystem/division-monetization-map.json` (26 aree di monetizzazione).
**Non sono tre versioni dello stesso elenco.** Le 33 divisioni sono il registro economico canonico; le 26 aree sono una tassonomia commerciale più aggregata. Non rinominare o cancellare una divisione per far coincidere i conteggi. Non duplicare automaticamente modelli di ricavo.
  
## Risultato
- Divisioni economiche: 33
- Aree di monetizzazione esistenti: 26
- Mapping espliciti in traceability: 84 moduli → 33 divisioni
- 33 divisioni cross-referenziate qui sotto; 6 non hanno una categoria diretta nella mappa da 26.
- Le 26 aree esistenti sono tutte raggiunte da almeno una relazione nella matrice crosswalk? Sì.
  
## Crosswalk completo
| ID divisione | Divisione economica canonica | Aree monetizzazione esistenti | Stato |
|---|---|---|---|
| division-01 | Core platform, accounts & identity | — | no_direct_category_in_26_map |
| division-02 | Steps, movement & health integrations | — | no_direct_category_in_26_map |
| division-03 | Rewards, wallet & loyalty | — | no_direct_category_in_26_map |
| division-04 | Games — main catalogue | arcade-games | partial_or_shared_coverage |
| division-05 | Mini-games — separate catalogue | arcade-games | partial_or_shared_coverage |
| division-06 | Arcade, tournaments & Competition Network | arcade-games, live, sports | partial_or_shared_coverage |
| division-07 | Market, Seller, Deals & Auctions | market, seller, deals | partial_or_shared_coverage |
| division-08 | Luxury & collectibles | luxury | partial_or_shared_coverage |
| division-09 | Live, events & experiences | live | partial_or_shared_coverage |
| division-10 | Social, Community & messaging | social, community-services | partial_or_shared_coverage |
| division-11 | Creator, Media & publishing | creator, media | partial_or_shared_coverage |
| division-12 | AI, Brain, Labs, Studio, Translate & Agents | ai | partial_or_shared_coverage |
| division-13 | Motor, Auto & Motorsports | motor, auto | partial_or_shared_coverage |
| division-14 | Fishing & Outdoor | fishing | partial_or_shared_coverage |
| division-15 | Kids & Family | kids | partial_or_shared_coverage |
| division-16 | Sports & Performance | sports | partial_or_shared_coverage |
| division-17 | Simulation & education | sim, education | partial_or_shared_coverage |
| division-18 | Travel & Local services | travel, community-services | partial_or_shared_coverage |
| division-19 | Food & restaurants | food | partial_or_shared_coverage |
| division-20 | Home, living & energy | home, market | partial_or_shared_coverage |
| division-21 | Jobs & opportunities | jobs | partial_or_shared_coverage |
| division-22 | Finance & payments | finance | partial_or_shared_coverage |
| division-23 | Education & skills | education | partial_or_shared_coverage |
| division-24 | Fragrance & daily-use products | market, community-services | partial_or_shared_coverage |
| division-25 | Machines & Mobility World | machines-mobility | partial_or_shared_coverage |
| division-26 | Electronics & Technology | electronics-technology | partial_or_shared_coverage |
| division-27 | Electric Motors & Powertrain | electric-mobility | partial_or_shared_coverage |
| division-28 | Advertising & publisher network | — | no_direct_category_in_26_map |
| division-29 | Affiliate & partner commerce | market, seller, deals | partial_or_shared_coverage |
| division-30 | Internationalization & localization | — | no_direct_category_in_26_map |
| division-31 | Trust, safety, legal & operations | — | no_direct_category_in_26_map |
| division-32 | Universal customization & creator workshop | creator | partial_or_shared_coverage |
| division-33 | Maps, discovery & recommendations | community-services, market, travel | partial_or_shared_coverage |
  
## Divisioni senza area diretta nella tassonomia 26
- **division-01 — Core platform, accounts & identity:** nessuna categoria diretta. Serve una decisione di struttura/monetizzazione; non viene inventata qui.
- **division-02 — Steps, movement & health integrations:** nessuna categoria diretta. Serve una decisione di struttura/monetizzazione; non viene inventata qui.
- **division-03 — Rewards, wallet & loyalty:** nessuna categoria diretta. Serve una decisione di struttura/monetizzazione; non viene inventata qui.
- **division-28 — Advertising & publisher network:** nessuna categoria diretta. Serve una decisione di struttura/monetizzazione; non viene inventata qui.
- **division-30 — Internationalization & localization:** nessuna categoria diretta. Serve una decisione di struttura/monetizzazione; non viene inventata qui.
- **division-31 — Trust, safety, legal & operations:** nessuna categoria diretta. Serve una decisione di struttura/monetizzazione; non viene inventata qui.
  
## Aree della mappa 26 non raggiunte
Nessuna.
  
## Prossime verifiche necessarie
1. Convalidare le relazioni condivise con lo scope di ogni divisione.
2. Decidere se creare sette o più aree distinte per Core, Steps, Rewards, Advertising, Affiliate, Localization, Trust/Safety, Customization e Maps/Discovery, oppure se mantenerle come funzioni trasversali. Il numero non è fissato: i nove ambiti elencati non implicano nove nuove divisioni.
3. Per ogni area aggiunta, scrivere ricavi, funding, costi, gate, rischi, owner e prova di domanda; stato iniziale `proposed_not_approved`.
4. Non modificare la matrice economica o i mapping dei moduli senza test di integrità e conservazione degli ID.
5. Convalidare le 84 relazioni module→divisione, verificando che ogni module_id sia unico e che tutti gli economic_division_id esistano.
  
## Limiti
Questo crosswalk è un artefatto di riconciliazione tecnica, non una nuova decisione economica del fondatore e non autorizza spese, servizi, contratti o attività regolamentate.
