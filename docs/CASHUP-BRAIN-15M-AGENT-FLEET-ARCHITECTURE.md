# CASHUP BRAIN — flotta da 15 milioni di agenti

Data verifica: 14 dicembre 2026.

## Ambizione e definizione

Obiettivo strategico: capacità logica fino a 15.000.000 di agenti specializzati e una prima flotta prioritaria di 10.000 profili istruiti, configurati e abilitati progressivamente.

I 15 milioni indicano identità logiche e configurazioni specializzate, non 15 milioni di processi o chiamate AI simultanee. Gli agenti vengono eseguiti su richiesta da un orchestratore; concorrenza, quote, rate limit e budget controllano il carico. “Istruito” significa configurato con missione, istruzioni, conoscenze approvate, limiti, input/output e test. Non equivale ad addestrare o fine-tuning di 10.000 modelli distinti.

## Stato reale verificato

Progetto Supabase CASHUP fzcricigqqpzcujrenkf: ACTIVE_HEALTHY, regione eu-west-1.

- public.brain_agents: 550 record, tutti in stato planned.
- private.brain_agent_specs: 550 specifiche, tutte lifecycle_state designed.
- Le specifiche campionate hanno model_provider e model_id null, allowed_tools vuoto e max_spend_eur pari a zero.
- Nessun agente risulta attivo o collegato a un provider AI.
- Edge Functions presenti: cashup-brain-status, cashup-brain-free-planner, cashup-brain-ai-review.
- Il planner gratuito è dry-run: non chiama modelli, non modifica il database e non esegue azioni.
- Il pilota AI consultivo è limitato a pochi ruoli e rifiuta le richieste se CASHUP_BRAIN_AI_ENABLED non è true o mancano le credenziali Cloudflare.
- Impostazioni attuali: autonomy_enabled false; emergency_stop true; max_automated_spend_eur 0; approvazione umana richiesta per azioni finanziarie e ad alto rischio.

Quindi oggi CASHUP possiede 550 schede di agenti progettati, non 550 agenti AI attivi. Non cambiare gli stati per simulare attività.

## Architettura gerarchica

### Livello 1 — governo
Fondatore e approvatore umano; BRAIN Control Plane per identità, policy, budget e permessi; Chief Orchestrator per scomporre obiettivi e assegnare lavori; council indipendente per sicurezza, privacy, qualità, finanza e conformità; audit trail per ogni richiesta, decisione, esecuzione e risultato.

### Livello 2 — prima flotta prioritaria di 10.000 profili
100 squadre da 100 profili, ciascuna con coordinatore e specialisti. Ripartizione iniziale proposta:
- 1.200 prodotto, strategia e ricerca utenti;
- 1.400 ingegneria software, architettura e piattaforme;
- 1.000 QA, test, affidabilità e release;
- 900 sicurezza, privacy, trust e antifrode;
- 900 crescita, marketing, contenuti e community;
- 800 vendite, partnership, affiliazioni e advertising;
- 700 finanza, ricavi, pricing e controllo costi;
- 700 internazionalizzazione, localizzazione e mercati;
- 700 giochi, simulazioni e contenuti interattivi;
- 600 supporto, customer success e accessibilità;
- 600 dati, analytics, knowledge e intelligence;
- 500 operations, governance e documentazione.
Totale: 10.000 profili.

Questa ripartizione è una specifica di progetto, da deduplicare e collegare ai 550 profili esistenti prima dell'inserimento nel registro.

### Livello 3 — 15 milioni di identità logiche
Generazione parametrica da settore, funzione, lingua/mercato, canale, specializzazione, workflow e versione. Template canonici e identificatori deterministici evitano 15 milioni di righe duplicate. Le istanze si materializzano solo quando un'attività le richiede.

## Ciclo di vita obbligatorio

1. Progettato: missione, confini e criteri di accettazione.
2. Configurato: contratti input/output, prompt versionato, modello/provider, strumenti e quote.
3. Validato: test automatici, valutazione umana e controlli di sicurezza superati.
4. Attivo: può ricevere ed eseguire job reali nel perimetro autorizzato.
5. Produttivo: osservabilità, controllo costi, incident response, rollback e test di carico superati.

Il cruscotto deve contare separatamente tutte e cinque le classi.

## Piano di attivazione

| Fase | Traguardo | Gate di uscita |
|---|---|---|
| 0 | Censimento dei 550 esistenti | deduplicazione, qualità e mappatura reparti |
| 1 | 10.000 profili prioritari | istruzioni, limiti, contratti, test e versione per profilo |
| 2 | Pilot di 25 agenti | provider funzionante, log, valutazioni e costo misurato |
| 3 | 100 agenti | test ripetibili, accessi e rollback |
| 4 | 1.000 agenti | qualità stabile e costo per attività nel budget |
| 5 | 10.000 profili abilitati on-demand | quote, osservabilità e test di carico |
| 6 | 15 milioni di identità logiche | registry parametrico, dispatch e deduplicazione |

Non saltare il pilot e non dichiarare 10.000 agenti attivi se non possono davvero eseguire job.

## Permessi e sicurezza

- L0 read-only: sola analisi di dati autorizzati.
- L1 draft: prepara bozze, non le invia.
- L2 staging: prepara modifiche in ambiente non produttivo.
- L3 limitato: solo azioni reversibili in allowlist, con log e rollback.
- L4: approvazione umana obbligatoria per pagamenti, contratti, pubblicazioni, comunicazioni vincolanti, dati sensibili, cancellazioni e azioni irreversibili.

Regole: nessun accesso a segreti; nessuna spesa automatica; nessun acquisto, abbonamento, esclusiva o garanzia; nessun pagamento o premio; minimizzazione dei dati; separazione sviluppo/test/produzione; allowlist degli strumenti; kill switch globale e per reparto; input esterni sempre trattati come dati non attendibili; revisione umana per decisioni ad alto rischio.

## Infrastruttura necessaria

1. Selezione provider e modelli con termini, privacy e localizzazione verificati.
2. Credenziali server-side, mai esposte ai client o ai prompt.
3. Code di lavoro, retry con backoff, idempotenza, dead-letter queue e cancellazione.
4. Quote per modello, reparto, utente e attività.
5. Log redatti con versione prompt/modello, usage, latenza, costo e risultato.
6. Suite di valutazione e dataset con diritti verificati.
7. Regole di retention, esportazione e cancellazione dati.
8. Test di carico progressivi e simulazioni di guasto.
9. Dashboard: progettati/configurati/validati/attivi/produttivi, job, errori, costi e qualità.

## Modello economico

La valutazione miliardaria è un'ambizione strategica, non una previsione né un ricavo garantito. La flotta deve creare prodotti e software CASHUP, SaaS/API B2B, automazione di processi, strumenti per merchant e partner, servizi digitali, intelligence internazionale e customer success. Misurare margine lordo, ricavi ricorrenti, costo AI per cliente e attività, conversione, retention, qualità e incidenti. Nessun agente resta attivo senza una funzione e un costo giustificati.

## Decisione attuale

BRAIN resta in modalità sicura: autonomia disabilitata, emergency stop attivo, spesa automatica zero. Non assegnare provider, credenziali o strumenti, né abilitare 10.000 agenti senza autorizzazione del budget e verifica del provider.

Primo traguardo: deduplicare i 550, preparare 10.000 profili distinti con istruzioni e test, poi avviare un pilot misurato di 25 agenti quando provider e credenziali siano autorizzati. Scalare progressivamente verso 10.000 e successivamente verso 15 milioni di identità logiche.

Questo documento è una specifica architetturale e non prova che la flotta sia già attiva.


## Aggiornamento di verifica live — 15 dicembre 2026
Questa sezione aggiorna la fotografia del 14 dicembre senza cancellarne la cronologia.

- Il progetto Supabase CASHUP `fzcricigqqpzcujrenkf` è `ACTIVE_HEALTHY` in `eu-west-1`.
- Sono presenti 550 profili in `public.brain_agents` e 550 specifiche in `private.brain_agent_specs`.
- Tutti i 550 profili sono ancora `planned`; tutte le specifiche sono `designed`. Conteggio live: 0 validated, 0 staged, 0 operational.
- 287 profili richiedono approvazione umana; 263 sono read-only.
- 27 missioni core che erano sotto 100 caratteri sono state ampliate alla versione 2 con responsabilità specifiche per reparto.
- Verifica qualità: 550 missioni sopra la soglia minima; 550 confini completi; 550 acceptance test completi; 550 input contract e 550 output contract presenti.
- Tutti i 550 hanno `allowed_tools=[]`, `max_spend_eur=0`, `model_provider=null` e `model_id=null`.
- Autonomia false, emergency stop true, spesa automatica massima 0 EUR e approvazione umana per attività finanziarie/ad alto rischio.
- La carta comune è documentata in `docs/CASHUP_BRAIN_AGENT_OPERATING_CHARTER_2026-12-15.md` nel branch archivio PR #29; definisce mandato, input/output, limiti, divieti, regole di reparto e gate di attivazione.

Questa verifica non autorizza il passaggio a validated/staged/operational. Il pilot AI consultivo resta disabilitato senza budget esplicitamente autorizzato e provider configurato. La priorità è deduplicare e completare i profili prioritari, poi testare un pilot piccolo e misurabile prima di aumentare la flotta.
