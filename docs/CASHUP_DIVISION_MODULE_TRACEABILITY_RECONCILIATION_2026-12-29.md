# CASHUP — riconciliazione aggiornata moduli ↔ divisioni — 2026-12-29

## Snapshot verificato sul branch di lavoro

Sono stati letti direttamente i tre registri canonici:
- `ecosystem/modules.json`
- `ecosystem/module-economic-traceability.json`
- `ecosystem/cost-funding-matrix.json`

Risultato del confronto:
- **89 moduli** nel registro moduli, e 89 elementi effettivi nell'array.
- **89 mapping** nel registro di tracciabilità.
- **89 ID modulo unici**, senza duplicati.
- **33 divisioni economiche** nel cost/funding matrix.
- **33 divisioni coperte**, nessuna divisione priva di modulo.
- Stati dei moduli: **1 active, 10 beta, 78 planned**.

## Divisioni che nel precedente audit risultavano senza modulo

La verifica corrente trova ora un collegamento esplicito per tutte e sei:
- division-05 Mini-games — separate catalogue → `mini-games-catalogue`
- division-06 Arcade, tournaments & Competition Network → `competition-network`
- division-23 Education & skills → `education-courses`
- division-25 Machines & Mobility World → `machines-mobility-world`
- division-27 Electric Motors & Powertrain → `electric-motors-powertrain`
- division-32 Universal customization & creator workshop → `universal-customization-workshop`

Questi mapping sono classificazioni nel registro: **non** dimostrano che i moduli siano prodotti completi, implementati o commercialmente attivi. I sei moduli sopra risultano nel registro con stato `planned`.

## Distribuzione completa per divisione

| Divisione | Moduli |
|---|---:|
| 01 Core platform, accounts & identity | 1 |
| 02 Steps, movement & health integrations | 1 |
| 03 Rewards, wallet & loyalty | 3 |
| 04 Games — main catalogue | 1 |
| 05 Mini-games — separate catalogue | 1 |
| 06 Arcade, tournaments & Competition Network | 1 |
| 07 Market, Seller, Deals & Auctions | 6 |
| 08 Luxury & collectibles | 2 |
| 09 Live, events & experiences | 3 |
| 10 Social, Community & messaging | 1 |
| 11 Creator, Media & publishing | 9 |
| 12 AI, Brain, Labs, Studio, Translate & Agents | 3 |
| 13 Motor, Auto & Motorsports | 3 |
| 14 Fishing & Outdoor | 3 |
| 15 Kids & Family | 2 |
| 16 Sports & Performance | 3 |
| 17 Simulation & education | 1 |
| 18 Travel & Local services | 6 |
| 19 Food & restaurants | 3 |
| 20 Home, living & energy | 6 |
| 21 Jobs & opportunities | 1 |
| 22 Finance & payments | 5 |
| 23 Education & skills | 1 |
| 24 Fragrance & daily-use products | 3 |
| 25 Machines & Mobility World | 1 |
| 26 Electronics & Technology | 3 |
| 27 Electric Motors & Powertrain | 1 |
| 28 Advertising & publisher network | 2 |
| 29 Affiliate & partner commerce | 2 |
| 30 Internationalization & localization | 1 |
| 31 Trust, safety, legal & operations | 8 |
| 32 Universal customization & creator workshop | 1 |
| 33 Maps, discovery & recommendations | 1 |
| **Totale** | **89** |

## Discrepanza storica

Il precedente `CASHUP_ECOSYSTEM_READINESS_AUDIT_2026-12-29.md` descriveva uno snapshot da 84 moduli e segnalava sei divisioni senza mapping. Quel testo resta una fotografia storica, ma non rappresenta più il contenuto corrente dei registri: i sei collegamenti ora esistono e il registro contiene 89 moduli. Non si riscrive il dato storico; questa riconciliazione datata ne registra il superamento.

## Gate ancora aperti

- 78 moduli sono `planned`; la copertura di registro non equivale a readiness tecnica.
- 10 moduli `beta` richiedono verifiche specifiche.
- I costi effettivi dei servizi e i costi per divisione non sono dimostrati dal solo registro.
- Nessuna attivazione, spesa, contratto, pubblicazione o riduzione di scope viene autorizzata da questo audit.

## Riproducibilità

La riconciliazione è ripetibile confrontando gli array `modules`, `mappings` e `divisions` dei tre JSON sopra indicati. Il test CI pertinente è `npm run test:module-economic-traceability`; il controllo `npm run test:division-module-coverage` verifica la copertura divisionale.
