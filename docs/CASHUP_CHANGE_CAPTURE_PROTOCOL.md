# CASHUP — Protocollo permanente di acquisizione idee, decisioni e aggiornamenti
**Decorrenza:** 24 dicembre 2026
  
## Obiettivo
Ogni nuova idea, richiesta, decisione, modifica, risultato, errore, approvazione o blocco relativo a CASHUP deve essere registrato nel repository, così da mantenere una cronologia consultabile e non perdere le scelte precedenti.
  
## Regola append-only
Non cancellare una decisione storica. Una decisione successiva la sostituisce solo se l'utente lo dice chiaramente; collegare vecchia e nuova voce con stato `superseded_by`. Se la formulazione è ambigua, conservarla come proposta/non risolta e chiedere una sola conferma solo quando indispensabile.
  
## Scheda obbligatoria per ogni nuovo elemento
- ID progressivo/slug stabile.
- Data e ora, autore/origine.
- Testo originale o citazione breve fedele.
- Tipo: idea / richiesta / decisione esplicita / vincolo / approvazione / proposta assistente / requisito tecnico / test / stato live.
- Ambito: divisione, modulo, prodotto, gioco, piattaforma, commerciale, legale, costi, brand.
- Stato: captured, proposed, approved, specified, planned, in_development, prototype, tested, operational, released, blocked, superseded.
- Priorità e motivazione.
- Dipendenze, rischio, IP/licenze, privacy/sicurezza, accessibilità/minori.
- Costi: one-off, recurring, variable, payer/source, quote and approval state.
- Acceptance criteria e prova richiesta.
- Collegamenti a file, commit, PR, issue, test, file Library e fonte conversazionale.
  
## Flusso di aggiornamento
1. Acquisire la nuova richiesta e conservarne il testo.
2. Verificare se esiste già una voce equivalente; non creare duplicati, ma collegare l'ID precedente.
3. Determinare se aggiunge, dettaglia, contraddice o sostituisce una decisione.
4. Aggiornare il registro tematico interessato e l'indice master.
5. Aggiornare requisiti/test/schema se necessario, senza azioni live non autorizzate.
6. Eseguire i controlli disponibili e registrare commit SHA, output e limiti.
7. Collegare la modifica al registro append-only e al README/index.
  
## Divieti e approvazioni
Questo protocollo non autorizza spese, abbonamenti, assunzioni, provider, migrazioni live, deploy, merge, contratti, contatti commerciali vincolanti, payout, raccolta dati o attivazione di agenti. Restano necessari i consensi e le approvazioni esplicite già stabiliti.
  
## Verifica di completezza
Ogni elemento deve essere classificato e rintracciabile. Il registro deve distinguere sempre idea, decisione, progetto, prototipo, test superato, operatività live e rilascio. Una memoria di ChatGPT non sostituisce la copia versionata nel repository; il repository non garantisce da solo la disponibilità eterna. Eseguire controlli periodici di integrità e backup verificati.
  
## Modello di nuova voce
```yaml
id: CASHUP-YYYYMMDD-NNN
date:
source:
type:
scope:
original_text:
status:
priority:
supersedes:
related_ids: []
dependencies: []
costs:
  one_off:
  recurring:
  variable:
  payer:
  approval:
ip_and_licensing:
privacy_security_accessibility:
acceptance_criteria: []
evidence: []
repository_commit:
notes:
```
  
## Prima voce registrata
- **CASHUP-20261224-001**: richiesta dell'utente di registrare e aggiornare sempre ogni passaggio e ogni nuova idea nel progetto ed ecosistema, conservando tutto senza perdere le decisioni precedenti. Stato: captured; protocollo approvato come metodo di conservazione, non come autorizzazione a spese o azioni esterne.
