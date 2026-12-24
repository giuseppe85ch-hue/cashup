# CASHUP AutoCare AI — audit implementazione reale vs specifica approvata
**Data:** 24 dicembre 2026  
**Issue:** #39 open  
**Stato:** prodotto approvato come direzione e IP CASHUP; prototipo locale parziale, non prodotto AI operativo.  
**Nessuna spesa, provider, OBD hardware, contratto, deploy o migrazione live eseguiti.**

## 1. Specifica approvata
La specifica `CASHUP_AUTOCARE_AI_PRODUCT_SPEC_2026-12-24.md` definisce un prodotto B2C/B2B con:
1. garage digitale e veicoli;
2. Fuel Tracker, consumi e costi;
3. manutenzione e storico;
4. scadenziario chilometrico e temporale;
5. prodotti/additivi con compatibilità e avvertenze verificate;
6. AI Assistant basato su dati e fonti verificabili;
7. futura integrazione OBD-II con hardware compatibile;
8. officine/marketplace, preventivi, prenotazioni e ricambi;
9. Fleet Manager;
10. web/Android/iOS, accessibilità, multilingua e sync.
Modello commerciale potenziale: Free, Premium, Professional, Fleet, commissioni su transazioni effettive e licensing/white-label B2B. Prezzi e costi non sono ancora approvati.

## 2. Implementazione trovata
File:
- `autocare/core.js`: funzioni `consumption` e `fullToFull`.
- `autocare/index.html`: singola pagina HTML con garage, rifornimenti, promemoria manutenzione, export JSON.
- `scripts/test-autocare-workspace.cjs`: test automatico del calcolo consumi e delle funzioni principali.
Il workflow product-workspaces ha completato SUCCESS su un commit del branch successivo all'aggiunta del workspace, includendo il test AutoCare; questo prova i controlli statici/unitari del workflow, non l'uso da parte di clienti o una release.

## 3. Funzioni che esistono nel prototipo
- Aggiunta locale di veicolo con nome, targa opzionale e chilometraggio.
- Rifornimenti con chilometraggio, litri, costo, flag pieno/parziale.
- Calcolo consumo con metodo pieno-pieno, sommando rifornimenti intermedi dello stesso veicolo dal pieno precedente.
- Validazione di valori numerici, chilometraggio regressivo e isolamento dei record per vehicleId.
- Primo pieno come baseline: il consumo non è mostrato finché non esiste un pieno precedente.
- Promemoria manuali con descrizione, data e chilometri.
- Esportazione JSON dei dati locali.
- Rendering dei campi testuali con funzione `esc` per ridurre XSS nel rendering della pagina.

## 4. Lacune rispetto alla specifica
- **AI Assistant:** non presente; nessun modello, agente o fonte dati AI.
- **OBD-II:** nessuna integrazione hardware/protocollo.
- **Cloud/account:** nessun login, backend, sincronizzazione, multi-tenant o RLS; persistenza solo localStorage.
- **Sicurezza dati:** targa e dati veicolo possono restare in localStorage non cifrato; minimizzazione, retention, export/delete e privacy workflow non implementati.
- **Garage:** nessuna modifica/eliminazione veicolo, documenti, proprietari autorizzati o condivisione.
- **Fuel:** manca costo/km, confronto periodi, unità multiple, prezzi carburante e report avanzati.
- **Manutenzione:** registra promemoria manuali, ma non ha notifiche, trigger su km/data, cronologia interventi verificati o prove officina.
- **Prodotti/additivi:** assenti; nessuna raccomandazione o compatibilità.
- **Officine/marketplace:** assenti; nessuna ricerca, prenotazione, preventivo, ricambio, seller onboarding o commissione.
- **Fleet:** assente; nessuna organizzazione, ruoli, conducenti, report o separazione tenant.
- **Mobile:** la pagina è web locale; non sono dimostrati wrapper nativo, store build o test fisici AutoCare.
- **Import/restore:** export JSON presente; import e backup/restore verificato assenti.
- **Economics:** nessun prezzo, abbonamento, ricavo, partner o cliente pagante verificato.

## 5. Rischi e miglioramenti tecnici
1. localStorage non è archivio cifrato né multi-device; non usare per dati veicolo sensibili o flotte.
2. Le date e i chilometri dei promemoria sono memorizzati ma non generano notifiche o scadenze automatiche.
3. Il calcolo pieno-pieno è valido solo con registrazioni corrette e complete; non rappresenta una misura ufficiale del consumo e va indicato come stima dell'utente.
4. I dati manuali non provano manutenzione o interventi eseguiti da un'officina.
5. Le integrazioni AI devono citare fonti, segnalare incertezza e non sostituire diagnosi/professionisti.
6. OBD-II richiede compatibilità, permessi, sicurezza e test con hardware; i codici errore non equivalgono a diagnosi certa.
7. Le commissioni devono essere riconosciute solo su transazioni completate e riconciliate; nessun acquisto hardware o integrazione a pagamento senza approvazione.

## 6. Roadmap di completamento CASHUP interna
A. Stabilizzare modello dati, validazioni, calcoli, test edge cases e gestione errori.
B. Definire schema multi-tenant, ruoli veicolo, RLS, audit e retention; staging e test prima del live.
C. Implementare garage completo, fuel, costo/km, import/export e scadenziario.
D. Aggiungere notifiche locali e sincronizzazione cloud sicura, offline-first.
E. Implementare AI Assistant con fonti, limiti e policy di sicurezza; nessuna diagnosi certa.
F. Valutare OBD-II solo con hardware compatibile e senza spesa non approvata.
G. Costruire officine/ricambi/booking/fleet come moduli separati, con partner e revenue controls.
H. QA web/Android/iOS, accessibilità, privacy, security, store readiness e unit economics.
Tutti i moduli restano proprietà intellettuale CASHUP e sono sviluppati internamente; collaborazioni esterne solo nei limiti già approvati e senza costi di sviluppo per CASHUP.

## 7. Stato sintetico
**Prototipo Fuel Tracker/garage locale:** presente e test statici passati.  
**AutoCare AI completo:** non implementato.  
**Cloud/mobile/AI/OBD/marketplace/fleet:** non operativi.  
**Commercializzazione e ricavi:** non verificati.  
**Issue #39:** aperta. Nessuna spesa, migrazione, contratto o attivazione esterna.
