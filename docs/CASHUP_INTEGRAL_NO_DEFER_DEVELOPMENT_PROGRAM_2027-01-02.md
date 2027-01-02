# CASHUP — Programma di sviluppo integrale senza rinvii volontari
**Data:** 2027-01-02  
**ID richiesta:** CASHUP-20270102-ECOSYSTEM-NO-DEFER-001  
**Origine:** richiesta esplicita del fondatore in conversazione del 2 gennaio 2027.

## Direttiva acquisita
Il fondatore richiede di portare nello sviluppo corrente l'intero ecosistema CASHUP: tutte le integrazioni, gli aggiornamenti, le idee già raccolte, le attività sospese o rimandate e le espansioni già previste; richiede inoltre che ogni nuova idea venga acquisita e valutata immediatamente, senza creare una politica di rinvio automatico a una fase futura. Lo scope complessivo non deve essere ridotto.

## Interpretazione operativa vincolante
- **Nessun rinvio per comodità o per riduzione dello scope.** Ogni elemento noto deve avere un work item, un responsabile logico, dipendenze, criteri di accettazione e stato verificabile.
- **Sviluppo parallelo per filoni indipendenti.** Le attività possono avanzare simultaneamente quando non condividono dipendenze o risorse esclusive; integrazione e release restano ordinate dai gate tecnici.
- **Non equivale a completamento istantaneo.** La richiesta non trasforma concept, cataloghi, template, agent profiles o test sintetici in prodotti funzionanti.
- **Nessuna capacità fittizia.** Agenti configurati, job accodati, worker runtime attivi e risultati verificati restano contatori distinti. Non si dichiara attivo un worker non distribuito.
- **Nessuna autorizzazione economica implicita.** Restano vietati costi, abbonamenti, provider a pagamento, assunzioni, contratti, contatti vincolanti, payout, deploy/merge di produzione, migrazioni live o autonomia finanziaria senza le approvazioni specifiche previste.
- **Nessuna licenza presunta.** Marchi, veicoli, musica, immagini, dati, mappe e contenuti di terzi richiedono diritti o fonti compatibili prima del rilascio.
- **Nessuna scorciatoia su sicurezza, privacy, minori, accessibilità e conformità.** I gate non sono rinvii discrezionali: sono condizioni necessarie per un rilascio sicuro.
- **Append-only.** Le decisioni storiche restano conservate; questo programma registra la nuova direttiva senza sovrascrivere fonti precedenti.

## Portafoglio integrale da sviluppare in parallelo

| Stream | Ambito incluso | Criterio di chiusura |
|---|---|---|
| A — Foundation & release | Web/PWA, Android, iOS, Huawei e compatibilità dispositivi; build, installazione, aggiornamento, crash, performance, release pipeline | build riproducibili, test dispositivi reali, store compliance e release evidence |
| B — Core, identity & CONNECT | account, profili, onboarding, MFA, sessioni, sincronizzazione, social graph, messaging, notifiche, impostazioni | flussi end-to-end, isolamento utenti, recovery e test sicurezza |
| C — STEPS & rewards | contapassi affidabile, sensori, antifrode, consenso, accessibilità, missioni, squadre, arena, punti, livelli, premi | test fisici comparativi, falsi positivi controllati, ledger coerente e premi verificabili |
| D — Wallet, CASHUP PAY & finance | ledger, checkout, pagamenti, rimborsi, payout, seller settlement, riconciliazione, provider adapter | provider scelti/contrattualizzati con approvazione, sandbox test, controlli contabili e compliance; nessun trasferimento live non autorizzato |
| E — GAMES & ARCADE | catalogo principale oltre 25M come obiettivo di scala, 20.000 mini-giochi separati; produzione interna, gameplay completo, QA, tornei, progressione, matchmaking, anti-cheat | ogni titolo rilasciato è completo, giocabile, testato e con diritti verificati; concept non contati come release |
| F — Commerce | MARKET, SELLER, DEALS/DEAL VIP, LUXURY, AUCTIONS, ordini, resi, cataloghi, fulfilment partner | flussi buyer/seller completi, inventario/ordini reali, sicurezza e condizioni commerciali |
| G — LIVE & experiences | streaming/eventi, live commerce, aste live, ticketing, creator events | streaming stabile, moderazione, diritti, pagamenti e sicurezza verificati |
| H — Advertising & affiliate | AdMob/Unity o alternative, rewarded ads, offerwall, missioni sponsorizzate, listings, affiliazioni e cataloghi opportunità | tracking, consenso, attribuzione, fraud controls, contratti e ricavi verificabili |
| I — Global partner & revenue | sponsorship, partner industriali e commerciali, licensing, royalties, reseller, white-label, API, enterprise, setup/training | prospect deduplicati e qualificati; outreach non vincolante autorizzato; contratti solo con approvazione specifica |
| J — CASHUP SOFTWARE & IP | prodotti software proprietari, licensing, SaaS, API, marketplace estensioni, servizi professionali | IP ownership, packaging, documentazione, test, pricing validato e delivery |
| K — BRAIN, AI & AGENTS | planner, agent registry, supervisori, code durevoli, AI review, tool integrations, sicurezza, osservabilità | test carico/concorrenza, staging, secret/registry, canary, human sign-off e rollout controllato |
| L — Creator, Media, Music & Studio | contenuti, pubblicazione, editing, music identification, AI immagini/video/PDF/Office, creator tools | pipeline funzionanti, diritti, moderazione, privacy, limiti provider e costi misurati |
| M — Vertical products | AutoCare AI, ReputaAI Hospitality, LocalPost AI, CASHUP PROFUMI, Everyday, Motor/Motorsport, Fishing, Kids, Sports, SIM, Travel, Food, Home, Jobs, Education, Machines & Mobility, Electronics, Electric Motors | specifica, backend, UX, integrazioni reali, test e release gate per ciascun prodotto |
| N — Maps, discovery & recommendations | mappe, ricerca locale, geolocalizzazione, raccomandazioni, percorsi, directory | fonti/permessi, accuratezza, privacy e test di copertura |
| O — Internationalization & distribution | lingue, valute, timezone, mercati internazionali inclusi Asia e Medio Oriente, store e distribuzione | localizzazione professionale, pricing/tasse/regole locali e release per mercato |
| P — Trust, legal & operations | privacy, GDPR, minori, sicurezza, antifrode, moderazione, account deletion, backup/restore, supporto, fiscalità e governance | review indipendenti, test di sicurezza, processi operativi e conformità documentati |
| Q — Analytics, growth & accessibility | analytics, retention, funnel, A/B test, performance, accessibilità, inclusione e UX | eventi corretti, metriche affidabili, audit accessibilità e test con utenti/dispositivi |

## Registro dei work item e regola anti-backlog opaco
1. Riconciliare i work item con i registri canonici già presenti: 33 divisioni economiche, 84 moduli, specifiche, workspace, cataloghi giochi, opportunità, audit tecnici e programma di completamento.
2. Non duplicare gli ID esistenti: collegare ciascun elemento al suo modulo/divisione/prodotto e alle fonti.
3. Ogni item deve riportare: stato reale, dipendenze, owner logico, priorità, rischio, costi e approvazione, criteri di accettazione, test, evidenza e commit/PR.
4. Le nuove idee ricevute vengono registrate subito come idea/proposta/requisito/decisione secondo il protocollo; la valutazione parte nello stesso ciclo di lavoro. Nessuna idea viene automaticamente cancellata o dimenticata.
5. Le attività bloccate restano visibili con causa concreta e azione di sblocco; non vengono etichettate come completate né spostate silenziosamente a un generico “dopo”.
6. Il lavoro parallelo procede per tranche verificabili. Ogni tranche produce codice/test/documentazione, non soltanto un conteggio di agenti o un piano.

## Sequenza di esecuzione immediata
1. Rendere coerente e verificabile il registro integrale degli item rispetto ai 33 stream sopra.
2. Chiudere i difetti tecnici indipendenti già identificati nella tranche BRAIN: conflitto idempotency key/payload, lease reaper, concorrenza multi-sessione, fairness e stress test.
3. In parallelo, audit mirati dei blocchi Steps, commerce/finance, giochi, app native, prodotti AI, integrazioni commerciali e localizzazione; aprire tranche tecniche separate per evitare conflitti.
4. Integrare ogni tranche nel branch di lavoro con CI mirata e aggiornamento append-only.
5. Promuovere a staging e produzione soltanto dopo i gate, le approvazioni e le verifiche richieste.

## Stato iniziale di questa direttiva
- Direttiva acquisita e registrata: **sì**.
- Inventario completo di tutti i work item riconciliato in questa modifica: **no, da eseguire**.
- Tutti i 33 stream sviluppati: **no, non dichiarato**.
- Integrazioni/provider/worker attivati live: **nessuno per effetto di questa direttiva**.
- Spese o contratti autorizzati: **no**.
- Evidenza iniziale: repository e registri master consultati sul branch di lavoro; la verifica tecnica puntuale di ciascun work item è richiesta prima di dichiararne lo stato.

## Riferimenti
- `docs/CASHUP_RECOVERY_INDEX.md`
- `docs/CASHUP_RECOVERY_MASTER_LEDGER_2026-12-24.md`
- `docs/CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md`
- `docs/CASHUP_FULL_ECOSYSTEM_COMPLETION_PROGRAM_2026-12-24.md`
- `docs/CASHUP_CHANGE_CAPTURE_PROTOCOL.md`
- `docs/CASHUP_CHANGELOG_APPEND_ONLY.md`
