# CASHUP — mappa riuso 2026-12-27
Fonte: ecosystem/modules.json (blob def0bc4d73595d0557a155d7f186872794a1ad0c); portfolio offerte 26/12. Stato: proposta di riuso, non implementazione.
| Modulo | Percorso registrato | Stato registro | Valutazione |
|---|---|---|---|
| account | /profile | active | Candidato a riuso, verificare implementazione effettiva |
| market | /market | planned | Candidato a riuso, verificare implementazione effettiva |
| seller | /seller | planned | Candidato a riuso, verificare implementazione effettiva |
| brain-ai | /brain | planned | Candidato a riuso, verificare implementazione effettiva |
| office-studio | /office | planned | Candidato a riuso, verificare implementazione effettiva |
| business-suite | /business | planned | Candidato a riuso, verificare implementazione effettiva |
| support-center | /support | planned | Candidato a riuso, verificare implementazione effettiva |
| pricing-unit-economics | /ecosystem/pricing-unit-economics.html | beta | Candidato a riuso, verificare implementazione effettiva |

## Applicazione ai prodotti
- ReputaAI: valutare account, business-suite, support-center e brain-ai; riusare prima le bozze template locali e import/export manuale, senza API esterne obbligatorie.
- LocalPost: stessi account e gestione aziende; riusare template, calendario e componenti editoriali esistenti, verificandone i file prima di estrarre librerie.
- AutoCare: riusare registro veicoli, rifornimenti e manutenzioni esistenti; condividere export, notifiche e gestione aziende dove realmente disponibili.
- Pricing: usare il modello economico come base per misurare costi; non confondere pagina di registro con billing funzionante.
- Market e seller: valutare cataloghi e ruoli per offerte B2B, non attivare pagamenti.
- Brain AI e altri moduli planned sono candidati, non servizi operativi. Nessuna dipendenza obbligatoria da servizi a pagamento per le demo.
## Regola di implementazione
Prima inventario dei file e test di comportamento; poi estrazione di una funzione comune alla volta, con compatibilità dei percorsi esistenti, test di regressione e isolamento dei dati aziendali. Non condividere dati fra clienti. Misurare costi e tempi prima/dopo; nessuna eliminazione di moduli o modifica a produzione. Nessuna spesa autorizzata.
## Stato
Mappa documentale; nessun refactoring o test eseguito. La roadmap completa rimane invariata.


## Riuso effettivamente estratto — 27/12/2026
| Componente | Prodotti | Stato |
|---|---|---|
| `shared/business-name.js` | ReputaAI, LocalPost | Integrato; test dedicato aggiunto, esito CI non confermato |
| `shared/download-json.js` | ReputaAI, LocalPost, AutoCare | Integrato; test helper e asserzioni nelle tre suite aggiunti, esito CI non confermato |

Le funzioni condivise restano limitate a utilità senza stato: normalizzazione del nome attività e download JSON. Dati locali, chiavi storage, modelli di dominio e logiche specifiche restano separati per prodotto.

| `shared/html-escape.js` | ReputaAI, LocalPost, AutoCare | Integrato; test dedicato e asserzioni workspace aggiunti; esito runtime non confermato |
| `shared/business-profile.js` | ReputaAI, LocalPost, AutoCare | Base di configurazione universale caricata; test predisposti; onboarding e adattamento dei flussi ancora da implementare |

## Estensione settoriale LocalPost — 27/12/2026
- `localpost/core.js`: generazione contenuti accetta un settore libero; i settori predefiniti mantengono i modelli specifici, gli altri producono un testo generico non settorialmente vincolato e hashtag derivati dal settore.
- `localpost/index.html`: sostituito il menu chiuso con campo libero e suggerimenti non vincolanti.
- `scripts/test-localpost-workspace.cjs`: aggiunti controlli sul settore personalizzato e sul campo aperto.


## ReputaAI multi-settore — 27/12/2026
- UI rinominata ReputaAI Business; il profilo organizzativo locale precompila il nome attività e fornisce il settore libero al generatore di risposta.
- `reputai/core.js` mantiene il modello di risposta esistente e aggiunge il settore come contesto esplicito; non è AI generativa e non importa/pubblica recensioni.
- Test statico/comportamentale dedicato aggiunto; esecuzione CI non ancora verificata.
