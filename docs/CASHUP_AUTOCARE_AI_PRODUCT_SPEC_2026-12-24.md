# CASHUP AutoCare AI — Specifica prodotto e piano d'integrazione
**Data:** 24 dicembre 2026  
**Stato:** approvato come prodotto da sviluppare; non ancora operativo/commerciale.

## Posizionamento
AutoCare AI è un prodotto autonomo della divisione CASHUP AUTO & MOBILITY per privati, famiglie, officine, professionisti e flotte. CASHUP mantiene proprietà del software, del marchio e dell'IP originale. Il prodotto potrà essere commercializzato B2C e B2B tramite abbonamenti, servizi, commissioni su transazioni effettive, licenze e white-label.

## Moduli previsti
1. **Garage digitale:** veicoli, identificativi, proprietari autorizzati, documenti, storico e condivisione.
2. **Fuel Tracker:** rifornimenti, carburante, litri, prezzo, pieno/parziale, consumi, costo/km e report.
3. **Manutenzione:** tagliandi, olio/filtri, freni, pneumatici, batterie, ricambi, riparazioni e storico.
4. **Scadenziario:** revisioni, assicurazione, bollo ove applicabile, manutenzione per km e data, notifiche.
5. **Prodotti e additivi:** registro dei prodotti utilizzati, dosaggi inseriti dall'utente, compatibilità e avvertenze verificate; niente promozione automatica di additivi.
6. **AI Assistant:** riepiloghi e spiegazioni basati su dati del veicolo e fonti verificabili; segnala incertezza e rinvia al professionista quando necessario.
7. **OBD-II:** integrazione futura con hardware/protocolli compatibili, autorizzata dall'utente; i codici errore non equivalgono a diagnosi certa.
8. **Officine e marketplace:** ricerca, preventivi, prenotazioni, ricambi, pneumatici e partner, con trasparenza su commissioni e sponsorizzazioni.
9. **Fleet Manager:** veicoli, conducenti, costi, manutenzioni e report per aziende e professionisti.
10. **Piattaforme:** web, Android e iOS con esperienza coerente, accessibilità, multilingua e sincronizzazione.

## Modello commerciale
- Free con funzioni essenziali e limiti sostenibili.
- Premium per singoli/famiglie.
- Professional per officine e operatori.
- Fleet per aziende.
- Commissioni su prenotazioni/acquisti effettivamente conclusi.
- Licenze API/white-label e accordi B2B.
Prezzi, margini, costi di provider, trattamento fiscale e unit economics devono essere verificati prima di proporre o attivare piani. Nessun costo o abbonamento esterno è autorizzato automaticamente.

## Correzioni obbligatorie del prototipo HTML
- Sostituire la persistenza esclusivamente locale con account, database e sincronizzazione sicura; mantenere offline-first dove possibile.
- Convalidare chilometraggio monotono, date, litri, importi e relazioni temporali.
- Correggere il calcolo consumi: metodo pieno-pieno, distinguendo rifornimenti parziali e dati insufficienti.
- Rendere sicuro il rendering di tutti i campi utente (niente interpolazione non sanificata in `innerHTML`).
- Calcolare le scadenze da eventi validi, con scadenze sia chilometriche sia temporali.
- Gestire unità e valute, fusi orari, backup, export/import e cancellazione account.
- Segnalare i dati demo e non confonderli con dati reali.
- Non considerare il solo inserimento di un intervento come prova di manutenzione eseguita da un'officina.

## Architettura e sicurezza
Modello multi-tenant con isolamento rigoroso per utente/organizzazione, autorizzazioni per veicolo, RLS ove applicabile, audit log, cifratura in transito e a riposo, minimizzazione dei dati e retention definita. Non conservare VIN o documenti più a lungo del necessario. GDPR: basi giuridiche, informative, diritti, esportazione e cancellazione. Le integrazioni esterne devono usare API ufficiali e permessi espliciti.

## Piano di lavoro
A. Audit del prototipo e inventario dei componenti riutilizzabili.  
B. Specifica schema dati, API, ruoli e threat model.  
C. Correzione calcoli, validazioni e sicurezza XSS.  
D. Implementazione garage, fuel, manutenzione e scadenziario.  
E. Account, persistenza, sincronizzazione, backup e portabilità.  
F. AI assistant con fonti, limiti e verifiche.  
G. Officine, marketplace, flotte e integrazioni autorizzate.  
H. Piani commerciali, analytics, QA e rilascio.

## Criteri di accettazione
- Test automatici per consumi, costo/km, validazioni, scadenze e casi limite.
- Test di isolamento multi-tenant e autorizzazioni.
- Test XSS/input/output e gestione sicura degli errori.
- Backup/restore e export verificati in ambiente non produttivo.
- QA su dispositivi reali Android/iOS e web.
- OBD-II provato solo con hardware compatibile, senza dichiarazioni diagnostiche eccessive.
- Nessun dato demo presentato come reale; nessun modulo definito operativo senza prove.

## Vincoli di governance
Sviluppo interno CASHUP e proprietà IP CASHUP. L'approvazione dell'integrazione non autorizza spese, abbonamenti, contatti vincolanti, contratti, merge su main, deploy, migrazioni live o attivazioni di servizi esterni. Ogni azione di questo tipo richiede approvazione esplicita.


## Verifica implementazione 24/12/2026
L'audit `CASHUP_AUTOCARE_AI_IMPLEMENTATION_AUDIT_2026-12-24.md` confronta il prototipo con la specifica: sono presenti solo garage/fuel/reminders locali e export JSON; calcolo pieno-pieno e test statici/unitari. Non sono presenti AI, OBD-II, cloud/account, sync, marketplace/officine, fleet, notifiche automatiche o ricavi. Dati in localStorage non cifrato. Issue #39 aperta. Nessuna spesa o integrazione esterna.
