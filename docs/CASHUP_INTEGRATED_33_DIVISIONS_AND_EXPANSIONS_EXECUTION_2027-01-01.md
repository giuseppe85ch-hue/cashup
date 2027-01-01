# CASHUP — Inventario integrato delle 33 divisioni e delle espansioni
Data: 1 gennaio 2027
Branch di lavoro: `security/dependency-hardening-2027-01-01-v3`
Stato: baseline di inventario e piano di esecuzione; NON certifica completamento, release o prontezza commerciale.

## 1. Scopo e regola di perimetro
Questo documento rende operativo il principio di ecosistema cumulativo: le 33 divisioni economiche restano tutte nel perimetro e le espansioni di prodotto, app, servizi, cataloghi, moduli, mercati e opportunità si aggiungono senza sostituire o comprimere le aree già approvate. La priorità ordina il lavoro, non elimina lo scope.

Fonti canoniche lette sul branch:
- `ecosystem/cost-funding-matrix.json` (33 divisioni; snapshot dichiarato 2026-12-29).
- `ecosystem/modules.json` (89 moduli).
- `ecosystem/module-economic-traceability.json` (89 mapping, uno per modulo).
- `ecosystem/division-monetization-map.json` (26 superfici commerciali; non è il registro delle divisioni).
- `docs/CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md`.
- `docs/CASHUP_DEEP_ECOSYSTEM_DOSSIER_2026-12-24.md`.
- `docs/CASHUP_FULL_ECOSYSTEM_COMPLETION_PROGRAM_2026-12-24.md`.
- `docs/CASHUP_RECOVERY_INDEX.md`, `docs/CASHUP_RECOVERY_MASTER_LEDGER_2026-12-24.md`, `docs/CASHUP_CHANGELOG_APPEND_ONLY.md`.

## 2. Le 33 divisioni: inventario integrale
Gli stati riportati sono quelli del registro economico, non giudizi di completamento. Tutte le 33 divisioni risultano collegate ad almeno un modulo nel crosswalk attuale.

| ID | Divisione | Stato registrato |
|---|---|---|
| division-01 | Core platform, accounts & identity | partial-existing-foundation |
| division-02 | Steps, movement & health integrations | prototype-and-unverified |
| division-03 | Rewards, wallet & loyalty | design-and-branch-foundation |
| division-04 | Games — main catalogue | concepts-and-prototypes-not-production-catalogue |
| division-05 | Mini-games — separate catalogue | concept-backlog-no-verified-playable-mini-games |
| division-06 | Arcade, tournaments & Competition Network | policy-and-prototypes |
| division-07 | Market, Seller, Deals & Auctions | branch-foundation-not-live |
| division-08 | Luxury & collectibles | design-and-local-desks |
| division-09 | Live, events & experiences | design-and-local-workflows |
| division-10 | Social, Community & messaging | partial-foundation-and-prototypes |
| division-11 | Creator, Media & publishing | local-prototypes-and-design |
| division-12 | AI, Brain, Labs, Studio, Translate & Agents | architecture-and-local-prototypes; 550-agent initial design only |
| division-13 | Motor, Auto & Motorsports | design-and-branch-catalogues |
| division-14 | Fishing & Outdoor | design-and-local-desk |
| division-15 | Kids & Family | design-and-local-prototype |
| division-16 | Sports & Performance | design-and-local-desk |
| division-17 | Simulation & education | design-and-taxonomy |
| division-18 | Travel & Local services | local-desk-and-design |
| division-19 | Food & restaurants | design-and-local-workflows |
| division-20 | Home, living & energy | design-and-opportunity-backlog |
| division-21 | Jobs & opportunities | local-desk-and-design |
| division-22 | Finance & payments | design-and-payment-contracts-only |
| division-23 | Education & skills | design-and-content-backlog |
| division-24 | Fragrance & daily-use products | research-and-opportunity-backlog |
| division-25 | Machines & Mobility World | 326-concept-backlog-not-implemented |
| division-26 | Electronics & Technology | 64-concept-backlog-not-implemented |
| division-27 | Electric Motors & Powertrain | 120-concept-backlog-not-implemented |
| division-28 | Advertising & publisher network | local-prototypes-and-prospect-backlog |
| division-29 | Affiliate & partner commerce | prospect-register-and-local-tools |
| division-30 | Internationalization & localization | partial-foundation-and-readiness-design |
| division-31 | Trust, safety, legal & operations | branch-workspaces-and-policies |
| division-32 | Universal customization & creator workshop | policy-and-concept |
| division-33 | Maps, discovery & recommendations | design-and-partial-integration |

## 3. Espansioni già rappresentate nel registro moduli
Conteggi verificati leggendo e analizzando i JSON del branch:
- 89 moduli registrati.
- 1 `active`, 10 `beta`, 78 `planned`.
- 22 categorie di modulo: movement, games, core, finance, rewards, commerce, community, media, services, mobility, hobbies, sports, family, learning, ai, global, productivity, creator, events, technology, business, travel.
- 89 mapping modulo→divisione; 33/33 divisioni coperte.
- Il crosswalk è una classificazione di responsabilità economica, non prova che i moduli siano implementati o operativi.

### Registro completo dei moduli
| ID | Modulo | Stato |
|---|---|---|
| `steps` | CASHUP Steps | beta |
| `games` | CASHUP Games | beta |
| `account` | Account & Profile | active |
| `wallet` | Wallet | planned |
| `rewards` | Rewards | planned |
| `market` | Market | planned |
| `luxury` | Luxury | planned |
| `deals-auctions` | Deals & Auctions | planned |
| `seller` | Seller & Business | planned |
| `social` | Social & Community | planned |
| `creator` | Creator Studio | planned |
| `live` | Live | planned |
| `media` | Media | planned |
| `travel` | Travel | planned |
| `food` | Food | planned |
| `home` | Home | planned |
| `motor` | Auto & Motor | planned |
| `fishing` | Fishing | planned |
| `sports` | Sports | planned |
| `kids-family` | Kids & Family | planned |
| `jobs-learning` | Jobs & Learning | planned |
| `brain-ai` | CASHUP BRAIN & AI | planned |
| `global-translate` | Global & Translate | planned |
| `events` | Events & Challenges | planned |
| `everyday` | CASHUP Everyday | planned |
| `fragrance` | CASHUP Fragrance | planned |
| `beauty-care` | CASHUP Beauty & Care | planned |
| `fashion` | CASHUP Fashion | planned |
| `watches-jewelry` | CASHUP Watches & Jewelry | planned |
| `electronics` | CASHUP Electronics | planned |
| `books-knowledge` | CASHUP Books & Knowledge | planned |
| `music-audio` | CASHUP Music & Audio | planned |
| `video-cinema` | CASHUP Video & Cinema | planned |
| `office-studio` | CASHUP Office & Document Studio | planned |
| `image-studio` | CASHUP Image Studio | planned |
| `video-studio` | CASHUP Video Studio | planned |
| `music-studio` | CASHUP Music Studio | planned |
| `health-wellness` | CASHUP Health & Wellness | planned |
| `fitness-training` | CASHUP Fitness & Training | planned |
| `pets` | CASHUP Pets | planned |
| `local-services` | CASHUP Local Services | planned |
| `resale-circular` | CASHUP Resale & Circular | planned |
| `tickets-experiences` | CASHUP Tickets & Experiences | planned |
| `mobility-transport` | CASHUP Mobility & Transport | planned |
| `property-real-estate` | CASHUP Property | planned |
| `garden-outdoor` | CASHUP Garden & Outdoor | planned |
| `smart-home` | CASHUP Smart Home | planned |
| `home-energy` | CASHUP Home Energy | planned |
| `education-courses` | CASHUP Education | planned |
| `languages` | CASHUP Languages | planned |
| `business-suite` | CASHUP Business Suite | planned |
| `business-procurement` | CASHUP Business Procurement | planned |
| `payments-network` | CASHUP Payments Network | planned |
| `finance-tools` | CASHUP Finance Tools | planned |
| `esim-connectivity` | CASHUP eSIM & Connectivity | planned |
| `motor-sport` | CASHUP Motorsport | planned |
| `nautical` | CASHUP Nautical | planned |
| `equestrian` | CASHUP Equestrian | planned |
| `outdoor-adventure` | CASHUP Outdoor & Adventure | planned |
| `family-parenting` | CASHUP Family & Parenting | planned |
| `restaurant-discovery` | CASHUP Restaurants | planned |
| `food-delivery` | CASHUP Food Delivery | planned |
| `warranty-repair` | CASHUP Warranty & Repair | planned |
| `product-passport` | CASHUP Product Passport | planned |
| `accessibility-commerce` | CASHUP Accessibility Commerce | planned |
| `creator-commerce` | CASHUP Creator Commerce | planned |
| `digital-goods` | CASHUP Digital Goods | planned |
| `advertising-network` | CASHUP Advertising Network | planned |
| `partner-network` | CASHUP Partner Network | planned |
| `business-intelligence` | CASHUP Business Intelligence | planned |
| `ai-agents-market` | CASHUP AI & Agent Tools | planned |
| `developer-platform` | CASHUP Developer Platform | planned |
| `security-privacy-center` | CASHUP Security & Privacy Center | planned |
| `support-center` | CASHUP Support Center | planned |
| `maps-discovery` | CASHUP Maps & Discovery | planned |
| `rewards-business` | CASHUP Business Rewards | planned |
| `security-continuity-desk` | CASHUP Security & Continuity Desk | beta |
| `international-compliance-readiness` | CASHUP International Compliance Desk | beta |
| `notice-appeals-desk` | CASHUP Notice & Appeals Desk | beta |
| `anti-fraud-reward-protection` | CASHUP Anti-Fraud & Reward Protection | beta |
| `monetization-control-center` | CASHUP Monetization Control Center | beta |
| `revenue-settlement-reconciliation` | CASHUP Revenue & Settlement Reconciliation | beta |
| `pricing-unit-economics` | CASHUP Pricing & Unit Economics | beta |
| `financial-commerce-reconciliation` | CASHUP Financial & Commerce Reconciliation | beta |
| `mini-games-catalogue` | CASHUP Mini-Games | planned |
| `competition-network` | CASHUP Competition Network | planned |
| `machines-mobility-world` | CASHUP Machines & Mobility World | planned |
| `electric-motors-powertrain` | CASHUP Electric Motors & Powertrain | planned |
| `universal-customization-workshop` | CASHUP Universal Customization Workshop | planned |

## 4. Espansioni trasversali da preservare
Questi gruppi attraversano più divisioni e non vanno appiattiti in un'unica app:
- **Ecosistema Core:** account, profili, sessioni, impostazioni, notifiche, ricerca, preferiti, cronologia, localizzazione facoltativa, lingue, valute, accessibilità, assistenza e audit.
- **Engagement e community:** Steps, punti, livelli, missioni, streak, referral, amici, gruppi, clan, chat, feed, eventi, classifiche, Hall of Fame, tornei e moderazione.
- **Commerce:** Market, Seller/Business, Deals/Deal VIP, Luxury, aste, live commerce, resale/circular, digital goods, creator commerce, ticketing, cataloghi, ordini, fulfillment del merchant, tracking, resi, rimborsi e riconciliazione.
- **Media e produttività:** Creator Studio, Media, Books & Knowledge, Music & Audio, Video & Cinema, Office & Document Studio, Image Studio, Video Studio, Music Studio, PDF/Word/spreadsheet/presentation workflows e publishing.
- **AI:** BRAIN, Labs, Studio, Translate, Agents, agent marketplace, developer platform; i 550 profili iniziali restano progettati e inattivi fino a permessi, sicurezza, costi e approvazioni.
- **Verticali e vita quotidiana:** Travel, eSIM/connectivity, Food/Restaurants/Delivery, Home, Energy, Property, Jobs, Education, Languages, Pets, Family, Health/Wellness, Fitness, Beauty/Care, Fashion, Watches/Jewelry, Electronics, Books, Garden/Outdoor, Local Services, Warranty/Repair.
- **Mobilità e specialismi:** AutoCare, Motor, Motorsport, Fishing, Nautical, Equestrian, Outdoor/Adventure, Machines & Mobility World, Electric Motors & Powertrain; conservare simulazione, restauri, gare e campionati senza usare marchi/asset protetti senza diritti.
- **Business e monetizzazione:** Advertising/Publisher Network, Affiliate/Partner Network, Business Suite, Procurement, Business Intelligence, Rewards Business, pricing/unit economics, settlement/reconciliation, software/licensing/API/white-label/reseller.
- **Governance:** Trust/Safety/Legal/Ops, Security & Privacy Center, Continuity Desk, International Compliance Desk, Notice & Appeals, Anti-Fraud, Monetization Control, Maps/Discovery/Recommendations, Universal Customization Workshop.
- **Cataloghi e IP proprietaria:** giochi principali e mini-giochi separati; target quantitativi correnti conservati nel registro decisioni giochi e non riscritti qui. Un concept o una variante non conta come gioco completo.

## 5. Sequenza integrata di completamento
Le tranche sono parallele quando le dipendenze lo consentono; non rappresentano una riduzione di ambito.

### Tranche 0 — Integrità e controllo (bloccante per tutte)
- Congelare la baseline dei branch/PR e verificare CI sullo stesso head.
- Mantenere changelog append-only e provenienza per ogni requisito.
- Inventariare costi reali, dipendenze, licenze, segreti e superfici esposte.
- Definire criteri di done uniformi: codice, test, sicurezza, privacy, accessibilità, costi, QA, runbook e approvazione release.

### Tranche 1 — Fondazioni comuni
- Account/sessioni, profili, preferenze, lingua/valuta, notifiche, supporto e accessibilità.
- API/domain contracts, logging, audit, feature flags, observability, backup/restore e incident response.
- Trust & Safety, moderazione, segnalazioni, blocchi, age-appropriate design e privacy.
- Maps/search/discovery e componenti UI condivisi.

### Tranche 2 — Engagement e giochi
- Steps fisicamente validato prima di punti/rewards.
- Game save/progress server-authoritative, anti-cheat, cataloghi, discovery, cloud save, QA per titolo.
- Main games, mini-games, arcade, competition network, tornei, team e fairness.
- Nessun premio monetario o cashback prima di fondi partner e ledger riconciliato.

### Tranche 3 — Commerce e rete partner
- Cataloghi e seller onboarding, listing moderation, checkout provider-neutral, ordini, resi, refund e settlement.
- Deals, Luxury, Auctions, Live, ticketing, resale, creator commerce e digital goods.
- Affiliate/advertising tracking trasparente, attribuzione, consenso e verifica delle condizioni provider.
- Partner portal, API, feed, white-label e strumenti B2B.

### Tranche 4 — Prodotti verticali ed espansioni
- Travel/eSIM/local services; Food/restaurant; Home/energy/property; Jobs/education/languages.
- Auto/mobility/motorsport/fishing/nautical/equestrian/outdoor; electronics/technology/powertrain.
- Health/wellness/fitness/pets/family/beauty/fashion/fragrance/everyday.
- Creator/media/music/video/office/image/video/music studio.
- Ogni verticale con requisiti, journey, dati, API, costi, rischi, modello ricavi e test specifici.

### Tranche 5 — AI, licensing e internazionalizzazione
- BRAIN/Agents con autorizzazioni minime, sandbox, budget €0 automatico, human approval, kill switch e audit.
- Software/IP inventory, licensing/subscriptions/API/enterprise/white-label/reseller, senza cessione IP implicita.
- Localizzazione contenuti, valute, fusi, pagamenti, tasse, privacy, store e compliance paese per paese.
- Preparazione mercati globali solo dopo readiness tecnica e legale.

### Tranche 6 — Release e operatività
- Build riproducibili Web/PWA, Android, iOS e verifica OEM/Huawei.
- QA reale su dispositivi, browser, reti e accessibilità.
- Security review, privacy/legal review, supporto, monitoring, backup, rollback e incident response.
- Pilot per prodotto solo con gate approvati; nessuna attivazione live automatica.

## 6. Gate economici e di governance
- Nessuna spesa, upgrade, abbonamento, assunzione, licenza a pagamento o consumo a pagamento senza approvazione specifica.
- Nessun contratto, firma, ordine, esclusiva, minimo garantito o impegno commerciale senza approvazione specifica.
- Nessun merge in main, deploy produzione, migrazione Supabase live, pagamento, payout, cashback, reward o provider activation senza autorizzazione specifica.
- Premi/cashback solo se finanziati da partner con fondi verificati; mai anticipati da CASHUP.
- BRAIN e agenti inattivi per default; nessuna autonomia finanziaria.
- Nessun pay-to-win nelle competizioni monetarie.
- Ricavi, commissioni, utenti, partnership e performance non sono dichiarabili senza evidenze verificabili.

## 7. Stato e limiti di questa baseline
- Verificato: 33 divisioni; 89 moduli; 89 mapping; 33/33 divisioni mappate; 1 active, 10 beta, 78 planned.
- Non verificato: completamento operativo delle divisioni, piena funzionalità dei moduli, QA globale, readiness store, conformità internazionale, revenue o partnership attive.
- Le 26 voci del monetization map sono superfici commerciali e non sostituiscono le 33 divisioni.
- I registri opportunity contengono backlog e record da deduplicare/validare; il conteggio record non equivale a opportunità commerciali uniche.
- Nessuna azione live, spesa, merge o deploy è stata eseguita da questo inventario.

## 8. Prossimo lavoro tecnico richiesto
1. Generare una matrice modulo×divisione×file×test×dipendenze×stato usando i registri effettivi, non descrizioni copiate.
2. Confrontare tutti gli 89 moduli con route, UI, API/domain contracts, migrations, tests e CI; produrre gap puntuali.
3. Per ciascuna divisione, verificare gli artefatti specifici e gli stati di implementazione, non solo il mapping.
4. Avviare fix di codice piccoli e testabili sui blocchi comuni, senza attivare servizi esterni o modifiche live.
5. Aggiornare questo documento con prove e append-only changelog dopo ogni tranche.
