# CASHUP — execution checkpoint ecosistema completo — 2026-12-29

## Mandato
Proseguire il completamento dell'intero ecosistema senza ridurre il perimetro. Questo checkpoint traduce il programma master `CASHUP_FULL_ECOSYSTEM_COMPLETION_PROGRAM_2026-12-24.md` in workstream verificabili. Non sostituisce le specifiche canoniche e non trasforma gli stati planned/beta in implementazioni.

## Fonti canoniche lette su branch PR #47
- `docs/CASHUP_RECOVERY_MASTER_LEDGER_2026-12-24.md`
- `docs/CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md`
- `docs/CASHUP_FULL_ECOSYSTEM_COMPLETION_PROGRAM_2026-12-24.md`
- `docs/CASHUP_RECOVERY_INDEX.md`
- `ecosystem/modules.json`
- `ecosystem/cost-funding-matrix.json`
- `ecosystem/module-economic-traceability.json`
- `ecosystem/division-monetization-map.json`
- `package.json`

## Inventario di riferimento
- 84 moduli registrati; il registro è uno scaffold e non certifica la loro operatività.
- 33 divisioni economiche e tracciabilità documentale 84→33.
- 26 voci nel mapping di monetizzazione: non equivalgono a 33 divisioni completamente riconciliate.
- Il repository contiene già una suite estesa di test per ecosistema, commerce, seller, deals, pagamenti, monetizzazione, opportunità, AI, verticali, globalizzazione e trust. La presenza di uno script non dimostra che sia eseguito da CI né che il prodotto sia completo.
- Regole finanziarie correnti: nessuna nuova spesa autorizzata; servizi esistenti da misurare e non presumere gratuiti.
- I registri canonici conservano i target giochi aggiornati (>25.000.000 giochi principali completi distinti, senza tetto; 20.000 mini separati). Concept e varianti non contano come giochi completi.

## Workstream attivi e criteri di uscita

### W0 — Governance e integrità repository
- Riconciliare PR #32, #46 e #47, basi e dipendenze senza merge/cherry-pick ciechi.
- Un solo checkpoint per ogni head, con CI e file diff verificati.
- Uscita: matrice branch/PR/head/CI aggiornata; nessuna modifica a main senza autorizzazione.

### W1 — Core experience e design system
- Verificare URL/commit realmente caricati dalla WebView e comportamento cache.
- Inventariare route e schermate esistenti per account, profilo, Steps, wallet, rewards, market e hub.
- Eliminare la cascata duplicata solo dopo mappa dipendenze; introdurre token e componenti coerenti, accessibili e responsive.
- Uscita: screenshot Android comparativi reali, navigazione testata, nessun asset marchio non approvato assunto come definitivo.

### W2 — Identity, privacy, security e account lifecycle
- Verificare Auth, MFA, profili, RLS/FORCE RLS, grants, funzioni, account deletion, retention, export e consent.
- Riconciliare la cronologia migrazioni live prima di qualsiasi proposta DDL.
- Uscita: test owner/non-owner, regressioni PostgreSQL isolate, threat model e gate privacy; nessuna modifica live non approvata.

### W3 — Steps, wallet, rewards e antifrode
- Separare raw sensor, accepted steps, points, promotional credits e denaro.
- Steps: acquisire tracce temporali sincronizzate e validare classificazione su device; nessun premio fino a test fisici superati.
- Wallet: ledger immutabile/idempotente, riconciliazione, reversal, audit e separazione fondi.
- Rewards: solo finanziamento partner verificato e contabilizzato; no cash-out non autorizzato.
- Uscita: test hardware + antifrode + ledger + sandbox; zero denaro reale senza approvazioni.

### W4 — Commerce, market, seller, deals, luxury e auctions
- Consolidare cataloghi, merchant onboarding, listing, cart/quote, ordini, fulfillment del venditore, resi, refund e dispute.
- Riconciliare i contratti condivisi e i test già presenti; definire ownership e responsabilità merchant.
- Uscita: flussi end-to-end simulati, ruoli e permessi verificati, no checkout reale finché provider/legal non approvati.

### W5 — Monetization, advertising, affiliate e partner operations
- Distinguere prospect, contatto, candidatura, approvazione, integrazione, campagna attiva, commissione maturata, incassata e riconciliata.
- Allineare 33 divisioni, 26 superfici commerciali e 84 moduli senza collegamenti arbitrari.
- Uscita: crosswalk verificato, tracking/consenso/disclosure testati, ricavi solo su incassi verificati.

### W6 — CASHUP Games, Arcade e Motorsport
- Conservare cataloghi e target senza conteggiare concept come giochi completi.
- Separare prototipi, giochi completi, release QA, multiplayer locale e online server-authoritative.
- Uscita: per titolo build, runtime, device QA, accessibilità, salvataggi, sicurezza e licenza verificati.

### W7 — BRAIN, AI tools, creator, media e productivity
- 550 agent profiles restano inattivi; nessuna chiamata a provider o spesa automatica.
- Inventariare strumenti documenti, immagini, video, audio, traduzione e ReputaAI/AutoCare AI distinguendo template, automazione deterministica e AI reale.
- Uscita: permessi, privacy, costi, human approval, test injection e provider approval.

### W8 — Verticali, globalizzazione e accessibilità
- Conservare tutte le aree: travel, food, home, jobs, sport, fishing, kids, fragrance, fashion, electronics, mobility, nautical, equestrian, everyday e ulteriori verticali.
- Mappare requisiti paese/lingua/valuta/fuso, minori, accessibilità e obblighi locali.
- Uscita: schede di prodotto, dipendenze, criteri QA e readiness per mercato.

### W9 — Operations, support, analytics e continuity
- Incident response, supporto, audit log, backup/restore, osservabilità, metriche privacy-conscious, escalation e recovery.
- Uscita: procedure provate in ambiente isolato e indicatori basati su dati reali.

## Ordine di esecuzione immediato
1. W0: fissare lo stato delle PR e la base di lavoro effettiva.
2. W1: identificare URL remoto e route/schermate effettive prima di altri interventi visuali.
3. W3: progettare telemetria diagnostica locale minimizzata e test di tracce sensori; mantenere i premi bloccati.
4. W2: continuare la riconciliazione sicurezza/migrazioni senza toccare il database live.
5. W4/W5: usare contratti e test esistenti per completare i flussi commerce e la tracciabilità economica.
6. Portare avanti in parallelo W6–W9 per moduli indipendenti, senza promuovere scaffold a prodotto operativo.

## Limiti e autorizzazioni
- Nessuna spesa, upgrade Supabase, contratto, contatto commerciale, provider, merge, deploy, migrazione live, attivazione pagamenti/premi o pubblicazione senza approvazione specifica.
- L'intero ecosistema rimane nel perimetro. La sequenza di lavoro è una priorità operativa, non una riduzione dello scope.
- Stato iniziale di questo checkpoint: pianificazione operativa basata su fonti; non dichiara completato alcun workstream.
