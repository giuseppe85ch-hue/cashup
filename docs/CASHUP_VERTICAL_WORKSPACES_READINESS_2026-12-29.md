# CASHUP — audit readiness tecnica ReputaAI, AutoCare AI e LocalPost — 2026-12-29

## Scopo
Verifica del codice presente nei workspace e dei test associati. Questo audit distingue funzionalità reali nel prototipo locale da integrazioni future. Non certifica sicurezza, affidabilità produttiva o vendibilità.

## ReputaAI Business
**Codice osservato**
- `reputai/core.js` costruisce risposte tramite template fissi in base alla valutazione e al settore; non chiama un modello AI e non analizza semanticamente il testo della recensione.
- `reputai/index.html` consente inserimento manuale della recensione, selezione fonte annotativa, bozza modificabile, salvataggio locale e export JSON.
- Il testo della UI dichiara esplicitamente che non legge recensioni da piattaforme esterne, non usa AI reale e non pubblica risposte; i dati restano nel browser.
- Il test esistente verifica template positivo/negativo, input invalidi, controlli UI, localStorage, escape HTML, profilo business ed export JSON; non prova AI, API Google, Booking/Tripadvisor, multi-tenant, cloud sync o pubblicazione.

**Stato reale:** prototipo locale dimostrativo; non SaaS pronto, non collegato a Google Business Profile e non vendibile come automazione AI. La prima strada prudente resta manual import/paste + draft/approval, mentre accesso API, OAuth e AI reale sono gate separati.

## AutoCare AI
**Codice osservato**
- `autocare/core.js` calcola consumo carburante e pieno-pieno; la UI salva veicoli, rifornimenti e promemoria in localStorage e permette export JSON.
- La UI dichiara che non esistono collegamento OBD-II, officine, cataloghi ricambi, notifiche cloud o AI reale; i promemoria sono manuali e non diagnosi.
- Il test verifica formula L/100 km, isolamento fra veicoli, calcolo pieno-pieno e funzioni UI/local storage; non prova dati tecnici esterni, diagnosi, OBD, sincronizzazione cloud o integrazione con officine.

**Correzione tecnica effettuata in questo branch**
- `fullToFull` ora rifiuta il calcolo se il rifornimento corrente non è un pieno completo.
- Rifiuta anche un chilometraggio inferiore a un rifornimento già registrato per lo stesso veicolo.
- `scripts/test-autocare-workspace.cjs` ora include regressioni per pieno parziale e rollback del contachilometri.
- Commit core: `b1f097b548ff8f2e3191fcf304dee97cb684ef25`.
- Commit test: `4f2fb25e0aa04aefb59733109613d6b17a0ab888`.

**Stato reale:** prototipo locale utile per registro manutenzione/rifornimenti; non assistente AI completo, non diagnosi, non collegato a OBD-II o fornitori. Prima monetizzazione da validare: subscription owner-first e referral dichiarati, non vendita di diagnosi o riparazioni automatizzate.

## LocalPost AI
**Codice osservato**
- `localpost/core.js` produce testi e hashtag tramite template locali, input business/settore/città/tono/offerta/obiettivo.
- Il workspace gestisce bozze locali, export JSON e escaping HTML.
- Il test verifica generazione template, input, bozze, escaping e assenza di collegamento social attivo.

**Stato reale:** editor locale di bozze, non AI reale e non social scheduler/publisher; non collegato a Instagram, Facebook, TikTok o altri social.

## Gap comuni
1. I tre workspace sono dimostratori locali; non hanno autenticazione SaaS completa, database multi-tenant, billing, audit log centralizzato, backup/restore operativo e supporto SLA verificato.
2. Non esiste una prova di domanda o disponibilità a pagare; i benchmark di prezzo nel dossier di mercato sono riferimenti esterni, non listini CASHUP.
3. Ogni integrazione esterna richiede approvazione, accesso API, privacy/OAuth, limiti di costo, gestione errori e rollback.
4. Le funzionalità AI reali devono mostrare provider, costi per operazione, limiti per tenant, protezione da abuso e revisione umana.
5. Nessun dato di recensione/veicolo di clienti reali deve essere importato senza base giuridica, consenso/istruzioni appropriate e controlli di sicurezza.

## Ordine consigliato a costo minimo
1. ReputaAI: rendere più utile il workflow manuale, testare 5–10 operatori senza costi, verificare API access prima di sviluppare sync.
2. AutoCare: consolidare registro locale, validazione e promemoria; testare con proprietari e professionisti, senza claim diagnostici.
3. LocalPost: testare template e workflow con piccoli esercenti; non collegare account social finché policy API e domanda non sono validate.
4. Solo dopo domanda pagante: aggiungere database multi-tenant, AI provider con cap di spesa, integrazioni e billing, in sequenza e con gate specifici.

## Stato
Audit codice/prototipi e test statici completato; test CI aggiornato non ancora confermato sul commit più recente. Nessun contatto, spesa, provider, API, account cliente o pubblicazione attivata.
