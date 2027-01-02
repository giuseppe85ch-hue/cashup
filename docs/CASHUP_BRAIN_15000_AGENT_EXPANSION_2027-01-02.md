# CASHUP BRAIN — piano di espansione a 15.000 agenti
**Data:** 2 gennaio 2027  
**Stato:** decisione di espansione registrata; implementazione runtime non ancora attiva  
**Branch:** `feature/brain-15000-agent-expansion-2027-01-02`

## 1. Decisione e definizioni

L'obiettivo approvato è ampliare CASHUP BRAIN a **15.000 profili specializzati**, distribuiti su tutto l'ecosistema CASHUP, e renderli progressivamente eseguibili tramite un orchestratore comune.

I 15.000 profili non equivalgono a 15.000 processi AI simultanei. Il sistema deve poter assegnare incarichi on-demand e aumentare la concorrenza entro quote tecniche, rate limit, capacità del provider e budget esplicitamente autorizzato. Non si deve dichiarare un agente operativo finché non può ricevere ed eseguire un incarico reale nel suo perimetro autorizzato.

## 2. Baseline live verificata il 2 gennaio 2027

Progetto Supabase: `fzcricigqqpzcujrenkf`.

- `public.brain_agents`: 550 profili, tutti `planned`.
- `private.brain_agent_specs`: 550 specifiche, tutte `designed`.
- Provider/modello non assegnati nelle specifiche verificate; strumenti consentiti vuoti e budget per agente pari a zero secondo la baseline già documentata.
- `public.brain_tasks` esiste, ma la query live non ha restituito incarichi registrati.
- `public.brain_settings`: `autonomy_enabled=false`, `emergency_stop=true`, `max_automated_spend_eur=0`; approvazione umana richiesta per azioni finanziarie e ad alto rischio.
- Le policy RLS osservate su `brain_tasks` consentono al fondatore la lettura e l'inserimento di incarichi pending nel settore core; non è stata verificata una pipeline che assegni, esegua, ritenti e chiuda incarichi per agenti.
- Non è stato verificato un orchestratore runtime né una coda di esecuzione completa.

Questa baseline è una fotografia di verifica, non una modifica al database. Non cambiare gli stati dei 550 profili per simulare attività.

## 3. Architettura target

1. **Registry canonico:** profili versionati con identificatore deterministico, reparto, specializzazione, missione, input/output contract, confini, test di accettazione e dipendenze. I 550 profili esistenti vanno deduplicati e mappati prima di aggiungere nuovi profili.
2. **Orchestratore:** scompone gli obiettivi dell'ecosistema in job atomici, seleziona gli specialisti idonei, assegna priorità e dipendenze, evita duplicati e aggrega i risultati.
3. **Job system:** stati espliciti `pending`, `claimed`, `running`, `succeeded`, `failed`, `blocked`, `cancelled`; claim atomico, lease/timeout, retry con backoff, idempotenza, dead-letter e cancellazione.
4. **Execution gateway:** unico punto d'accesso ai provider e agli strumenti; credenziali solo server-side; allowlist per agente e ambiente; quote e rate limit.
5. **Evidence & audit:** ogni job registra input di riferimento, agente/versione, provider/modello, prompt version, esito, fonti, latenza, token/usage, costo stimato/reale, errori e approvazioni. Segreti e dati personali non necessari devono essere redatti.
6. **Quality council:** valutazione indipendente di accuratezza, sicurezza, privacy, accessibilità, conformità e coerenza con le decisioni approvate.
7. **Control plane:** kill switch globale e per reparto, budget hard-stop, pause/resume, monitoraggio e rollback.

## 4. Ripartizione iniziale dei 15.000 profili

La ripartizione è un target di pianificazione; non rappresenta record già creati né agenti attivi.

| Reparto | Profili target |
|---|---:|
| Prodotto, strategia e ricerca utenti | 1.500 |
| Ingegneria software, architettura e piattaforme | 2.000 |
| QA, test, affidabilità e release | 1.300 |
| Sicurezza, privacy, trust e antifrode | 1.100 |
| Growth, marketing, contenuti e community | 1.100 |
| Vendite, partnership, affiliazioni e advertising | 1.100 |
| Finanza, ricavi, pricing e controllo costi | 800 |
| Internazionalizzazione, localizzazione e mercati | 1.000 |
| Giochi, simulazioni e contenuti interattivi | 2.000 |
| Supporto, customer success e accessibilità | 800 |
| Dati, analytics, knowledge e intelligence | 1.000 |
| Operations, governance e documentazione | 1.300 |
| Prodotti verticali CASHUP (PAY, Auto, Hospitality, Profumi, AI tools e altri) | 1.000 |
| **Totale** | **15.000** |

Le specializzazioni devono essere reali e non semplici duplicati nominali. Un profilo deve avere missione distinta, confini, input/output, acceptance test e responsabile/reparto. La matrice va confrontata con il registro esistente prima di materializzare nuove identità.

## 5. Gate di attivazione

- **G0 — Inventario:** riconciliare i 550 profili, i documenti di governance e tutti i reparti; identificare duplicati e lacune.
- **G1 — Progettazione:** definire fino a 15.000 profili canonici e i relativi contratti, senza dichiararli attivi.
- **G2 — Runtime non produttivo:** implementare orchestrazione e job queue in ambiente isolato; testare claim, retry, idempotenza, cancellazione e audit.
- **G3 — Pilot consultivo:** fino a 25 agenti read-only, dopo selezione e autorizzazione esplicita del provider; misurare qualità, latenza e costo.
- **G4 — Scala controllata:** 100, 550, 1.000 e successivamente 15.000 profili disponibili on-demand. Ogni incremento richiede gate di qualità, capacità, sicurezza, costo e rollback.
- **G5 — Produzione:** soltanto agenti che hanno superato test, approvazione e osservabilità possono essere classificati `operational`; il termine `productive` richiede anche risultati stabili sotto carico.

Il numero di worker concorrenti è una configurazione separata dal numero di profili e deve essere limitato dalle quote e dalla capacità effettivamente misurata.

## 6. Regole non derogabili

- Nessuna spesa, prova con rinnovo, abbonamento o consumo di API senza autorizzazione esplicita del fondatore.
- Budget automatico resta a 0 EUR finché non viene deliberato un budget specifico.
- Nessuna disattivazione dell'emergency stop o dell'approvazione umana in questa fase.
- Nessun invio di email, contatto a partner/clienti, pubblicazione, deploy, merge, pagamento, modifica di saldo/punti/premi o azione legale/irreversibile senza approvazione umana esplicita.
- Nessun accesso a password, token o segreti nei prompt o nei log.
- Lavoro su branch e ambienti di test; produzione protetta da approvazione e rollback.
- Input esterni sono dati non attendibili; protezioni contro prompt injection obbligatorie.
- Ogni agente deve fermarsi se mancano prove, permessi, provider o budget.

## 7. Criteri minimi di completamento

Il sistema non è pronto a dichiarare una fase operativa finché non dimostra:
- registry senza duplicati e copertura documentata di tutti i reparti;
- test automatici per contratti e confini di ogni agente;
- job dispatch e claim concorrente senza doppie esecuzioni;
- retry/backoff, idempotenza, timeout, dead-letter e cancellazione verificati;
- audit e tracciamento di usage/costi senza segreti;
- test di prompt injection, permessi, privacy, guasti provider e kill switch;
- soglie di qualità e costo per job definite e rispettate;
- rollback e approvazione umana testati.

## 8. Prossime attività tecniche

1. Ispezionare schema, indici, trigger, funzioni e policy complete di `brain_tasks`, `brain_agents`, `brain_settings` e `brain_audit_log`.
2. Recuperare e confrontare tutti i 550 profili e i contratti per progettare il mapping deduplicato a 15.000.
3. Specificare API e modello dati per job, worker lease, eventi e risultati; prima implementazione in branch/test, non in produzione.
4. Preparare suite di test e simulatore locale senza chiamate provider.
5. Presentare al fondatore provider, quote e preventivo prima di qualsiasi attivazione AI esterna.

## 9. Cronologia append-only

- **2027-01-02:** il fondatore ha richiesto di portare la flotta a 15.000 agenti e farla lavorare in parallelo su tutto l'ecosistema. È stato creato questo piano su branch dedicato. Nessuna modifica al database di produzione, nessuna attivazione provider e nessuna spesa sono state eseguite da questo aggiornamento.


## 10. Primo componente tecnico consegnato — 2 gennaio 2027

Nel branch dedicato sono stati aggiunti:
- `scripts/brain-orchestrator-plan.mjs`: planner deterministico che legge un registry e propone assegnazioni per ruolo, con limite di job e assegnazioni per job. Rifiuta registry con agenti abilitati, strumenti/permessi assegnati o budget approvato diverso da zero. Non chiama modelli, non scrive sul database e non esegue azioni.
- `scripts/test-brain-orchestrator-plan.mjs`: test sul registry reale del repository; verifica 550 profili univoci, pianificazione, job senza corrispondenza, input incompleti, duplicati e salvaguardie.

Verifica eseguita in ambiente isolato sul nucleo logico del planner con fixture sintetica: sintassi valida e casi principali superati. Il test che importa il registry completo del repository è stato aggiunto ma non è stato eseguito in questo ambiente; va eseguito nel checkout CI/repository prima del merge.

**Limite esplicito:** il componente è un pianificatore dry-run, non un worker AI e non un orchestratore runtime. Non assegna job persistenti, non esegue chiamate AI e non rende operativi i profili. La baseline live Supabase rimane invariata: 550 planned, 550 designed, autonomia false, emergency stop true, budget automatico 0 EUR.
