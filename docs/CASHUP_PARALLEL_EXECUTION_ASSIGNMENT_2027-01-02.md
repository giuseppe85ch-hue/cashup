# CASHUP — piano operativo parallelo delle 33 divisioni
Data: 2 gennaio 2027
Stato: assegnazione tecnica documentata nel branch; non significa che 990 miliardi di worker siano in esecuzione.

## Regole di esecuzione
- Un workstream per ciascuna divisione economica canonica; le 33 corsie sono indipendenti dove possibile e condividono i gate trasversali.
- I profili sintetici BRAIN sono ruoli/catalogo, non esecutori attivi. Nessun provider AI, worker cloud, costo o automazione è stato attivato.
- Ogni workstream deve produrre: inventario codice/spec, gap list, implementazione incrementale, test automatici, prove CI sul commit esatto, stato residuo e dipendenze.
- Non promuovere concept/prototipo a completo senza test funzionali e, dove necessario, QA su dispositivo/servizio reale.
- Nessun deploy, merge su main, migrazione Supabase live, pagamento, premio, cashback, contatto commerciale, contratto o spesa senza approvazione esplicita.
- Il lavoro si integra solo via branch/PR, con ownership chiara dei file per evitare conflitti.

## Coordinamento e gate trasversali
| Corsia | Responsabilità | Output richiesto |
|---|---|---|
| T0 — Architecture & integration | registry canonico 89 moduli, API/domain contracts, routing, design tokens, shared components, dependency graph | baseline unica, gap e integrazione senza sovrascrivere fonti |
| T1 — Security & privacy | Auth/MFA, RLS/grants, secrets, abuse, minors, GDPR, account deletion, audit | threat model, test negativi/positivi, remediation |
| T2 — Platform & release | web/PWA, Android, iOS, OEM, CI, build, rollback, observability | build riproducibili, matrice piattaforme e release gates |
| T3 — Data & reliability | schema, migrations branch-only, backup/restore, idempotency, events, monitoring | contratti dati e test recovery |
| T4 — Design & accessibility | UX comune, responsive, localization, WCAG, assistive interaction | UI verificabile e test accessibilità |
| T5 — Monetization & unit economics | cost/funding matrix, pricing, margin, CAC, recurring/variable cost | modello misurabile per divisione, senza ricavi ipotetici presentati come reali |
| T6 — QA & acceptance | test matrix, integration/e2e, device QA, release evidence | acceptance report per ogni corsia |

## Assegnazione delle 33 divisioni

| ID | Divisione | Compito assegnato | Criterio minimo di accettazione |
|---|---|---|---|
| 01 | Core platform, accounts & identity | account, profili, sessioni, preferenze, ruoli, MFA e navigazione comune | E2E auth/profile/session, autorizzazioni e recovery testati |
| 02 | Steps, movement & health integrations | contapassi, sensori, validazione movimento, integrazioni salute opzionali | test fisici ripetibili; falsi positivi e sovrastima risolti prima dei premi |
| 03 | Rewards, wallet & loyalty | punti, livelli, ledger punti, wallet, premi, idempotenza e antifrode | riconciliazione invariabile; punti separati dal denaro; nessun payout live |
| 04 | Games — main catalogue | catalogo principale, motore, salvataggi, ricerca, progressione e QA titolo per titolo | conteggio basato su giochi completi e QA, non concept o template |
| 05 | Mini-games — separate catalogue | catalogo mini separato, runtime, sessioni e QA | conteggio separato; ogni titolo giocabile e verificato |
| 06 | Arcade, tournaments & Competition Network | tornei, matchmaking, classifiche, anti-cheat, dispute e regole premi | test fairness/anti-cheat; premi monetari disabilitati senza copertura |
| 07 | Market, Seller, Deals & Auctions | catalogo, seller desk, offerte, aste, ordini, resi e moderazione | flussi sandbox E2E e stati ordine coerenti |
| 08 | Luxury & collectibles | autenticità, venditori verificati, listing premium, dispute | claim di autenticità verificabili e policy frodi/resi |
| 09 | Live, events & experiences | eventi, live, ticketing, sponsor placement e moderazione | test lifecycle evento, diritti, moderazione e refund rules |
| 10 | Social, Community & messaging | amici, gruppi, clan, chat, feed, blocchi e segnalazioni | E2E privacy, moderation, abuse controls e tutela minori |
| 11 | Creator, Media & publishing | creator profiles, publishing, media library, rights management | upload/publishing testati, ownership e licenze esplicite |
| 12 | AI, Brain, Labs, Studio, Translate & Agents | orchestrazione AI governata, strumenti, agent profiles, cost/usage controls | dry-run, queue sicura, provider disabilitati fino ad approvazione |
| 13 | Motor, Auto & Motorsports | AutoCare, motori, racing, restauri, motorsport e telemetria simulata | test funzionali, separazione simulazione/realtà e licenze marchi |
| 14 | Fishing & Outdoor | pesca, outdoor, ambienti, attrezzature, stagioni e competizioni | contenuti verificabili, sicurezza e normative locali |
| 15 | Kids & Family | KIDS, mascotte, profili età, parental controls e contenuti | privacy minori, parental gates, moderazione e advertising conforme |
| 16 | Sports & Performance | discipline sportive, tracking, eventi, statistiche e community | fonti dati tracciate, risultati aggiornati e test disciplina |
| 17 | Simulation & education | simulazioni, professioni, scenari, learning games | gameplay completo, progressione e contenuti verificati |
| 18 | Travel & Local services | travel discovery, itinerari, servizi locali e prenotazioni partner | trasparenza partner, disponibilità e responsabilità di prenotazione |
| 19 | Food & restaurants | ristoranti, food discovery, offerte, ordini/consegna via partner | allergeni, listing, ordini sandbox e policy venditori |
| 20 | Home, living & energy | casa, manutenzione, prodotti, servizi ed energia | cataloghi e flussi servizio verificabili, costi e responsabilità espliciti |
| 21 | Jobs & opportunities | annunci, matching, profili, formazione e antifrode | annunci moderati, anti-scam e privacy candidati |
| 22 | Finance & payments | CASHUP PAY, provider abstraction, ledger, checkout, refunds, settlement | sandbox end-to-end, riconciliazione e gate legali; no money movement live |
| 23 | Education & skills | corsi, competenze, percorsi, attestati e learning | percorso completo, progress tracking e diritti contenuti |
| 24 | Fragrance & daily-use products | CASHUP PROFUMI e cataloghi prodotti quotidiani | schede, merchant/affiliate, compliance prodotti e disclosure |
| 25 | Machines & Mobility World | macchine, mobilità, veicoli speciali e simulazioni | tassonomia, schede, configuratori e test esperienze |
| 26 | Electronics & Technology | elettronica, dispositivi, comparazione e accessori | dati prodotto, disponibilità, affiliate attribution e disclosure |
| 27 | Electric Motors & Powertrain | motori elettrici, batterie, powertrain e comparazione | specifiche tecniche fontate e calcoli riproducibili |
| 28 | Advertising & publisher network | ad inventory, rewarded ads, campagne, publisher e reporting | consenso, disclosure, frequency caps, fraud controls e reporting |
| 29 | Affiliate & partner commerce | partner catalogue, link, attribution, postback e commission ledger | deduplica conversioni, resi, settlement e ricavo solo se riconciliato |
| 30 | Internationalization & localization | lingue, valute, timezone, formati, mercati e local compliance | test locale/valuta end-to-end e fallback |
| 31 | Trust, safety, legal & operations | policy, abuse response, compliance, incidenti, supporto e continuity | controlli, procedure, audit trail e approvazioni |
| 32 | Universal customization & creator workshop | temi, layout, moduli componibili, creator workshop e personalizzazione | componenti configurabili, permessi e regressioni UI |
| 33 | Maps, discovery & recommendations | mappe, ricerca, ranking, discovery e raccomandazioni | qualità risultati, privacy location, explainability e test ranking |

## Ordine di integrazione
1. Fondazione, sicurezza, dati e release gates (T0–T3).
2. Core, Steps, Rewards, BRAIN e QA condivisa (divisioni 01–03, 12).
3. Games, mini-games, tornei e simulazioni (04–06, 17).
4. Commerce, seller, luxury, live, food, travel e prodotti (07–09, 18–20, 24–27).
5. Social, creator, media, education, jobs e family (10–11, 15, 21, 23, 32).
6. Payments, ads, affiliate e internazionalizzazione (22, 28–30).
7. Trust, maps e hardening globale (31, 33), mantenendo i gate attivi in tutte le fasi.

## Definition of Done comune
Una divisione è completata solo quando:
- scope e requisiti sono collegati a fonti canoniche e decisioni founder;
- implementazione reale esiste nel branch, non solo in cataloghi o schermate statiche;
- test unitari, integrazione e E2E pertinenti passano sullo stesso head;
- sicurezza, privacy, accessibilità, localization e costi sono verificati per il suo perimetro;
- dipendenze esterne e licenze sono identificate;
- QA manuale su device/servizi reali è allegata dove richiesta;
- la PR è reviewata e i gate di rilascio sono superati;
- nessuna azione live è considerata autorizzata dal solo completamento del codice.

## Stato iniziale
Questo documento assegna responsabilità e criteri. Non attesta l'esecuzione di 33 team/990B agenti: al momento i profili sintetici non sono worker. La baseline storica documenta 84 moduli (1 active, 10 beta, 73 planned), 33 divisioni economiche e gap significativi tra specifica, prototipi e produzione. Aggiornare lo stato solo con commit, test e prove reali.


## Append-only reconciliation — inventario canonico e task plan (2 gennaio 2027)
- Verificati direttamente i registri del branch: `ecosystem/modules.json` dichiara 89 moduli e contiene 89 record; `ecosystem/module-economic-traceability.json` contiene 89 mapping, senza ID duplicati, moduli mancanti o riferimenti sconosciuti; `ecosystem/cost-funding-matrix.json` contiene 33 divisioni.
- La vecchia dicitura di 84 moduli in una baseline storica è superata per il lavoro corrente: il perimetro di pianificazione usa gli 89 moduli canonici attuali.
- Aggiunto `scripts/brain-division-task-planner.mjs`: genera in dry-run 33 incarichi specialistici, ciascuno con i moduli realmente mappati, criteri di accettazione e chiave idempotente derivata dal digest dei registri; genera inoltre 33 template di supervisione, da accodare soltanto dopo la disponibilità delle prove del relativo incarico specialistico.
- Aggiunto test `scripts/test-brain-division-task-planner.mjs` e registrato in CI. Il planner non scrive nel database, non accoda task, non avvia worker, non chiama provider e non spende.
- Rafforzato il worker division-review affinché rifiuti scope payload non validi e restituisca gli ID dei moduli e i criteri assegnati. Il worker resta un revisore deterministico, non un agente di coding autonomo.
- Questo è un piano eseguibile e verificabile, non prova di 33 task accodati né di agenti/supervisori attivi. Nessuna migration applicata, nessun secret o provider configurato, nessun deploy o cambiamento produzione.
