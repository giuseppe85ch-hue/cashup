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
