# CASHUP Steps — stato tecnico del contapassi

## Architettura attuale nel branch

- **Android:** modulo Kotlin CASHUP che legge direttamente `Sensor.TYPE_STEP_COUNTER` tramite `SensorManager`. Non usa più il totale Health Connect come fonte primaria Android.
- **Background Android:** servizio nativo `CashupStepCounterService` di tipo foreground `health`, avviato soltanto quando l'utente attiva il contapassi. Mostra una notifica persistente con azione **Ferma**; la pagina CASHUP Steps offre un secondo comando per fermarlo.
- **Permessi Android:** `ACTIVITY_RECOGNITION`; su Android 13+ anche `POST_NOTIFICATIONS`; nel manifest sono dichiarati `FOREGROUND_SERVICE` e `FOREGROUND_SERVICE_HEALTH`.
- **iOS:** continua a usare Apple HealthKit per leggere `stepCount`; non viene richiesto accesso a dati sanitari non necessari.
- **Web/PWA:** non può leggere direttamente il sensore hardware; il contapassi nativo richiede l'app Android/iOS.
- Non vengono sommati i dati di più provider. La diagnostica Health Connect/HealthKit resta separata e facoltativa.

## Conteggio e protezioni

- Il primo evento hardware stabilisce il valore di partenza: il conteggio CASHUP inizia dalla prima attivazione del sensore e **non recupera i passi fatti prima dell'attivazione nella stessa giornata**.
- Il totale giornaliero e l'ultimo valore del sensore sono conservati localmente; il conteggio viene aggiornato usando la differenza tra letture e il timestamp monotono del sensore. Una semplice richiesta di aggiornamento dalla schermata non azzera la base mentre il servizio è già attivo.
- Il contatore viene azzerato al cambio del giorno locale. Il reset del contatore hardware dopo un riavvio è gestito come nuova base, con controllo di plausibilità.
- Il servizio usa `START_STICKY` per richiedere il riavvio da parte di Android se il processo viene terminato dal sistema. **Non** è stato aggiunto un avvio automatico dopo il riavvio del telefono; un force-stop interrompe il servizio. Le politiche energetiche Xiaomi possono comunque limitarne la continuità.
- L'utente può fermare il servizio dalla notifica persistente o dalla pagina CASHUP Steps. Quando lo ferma, CASHUP azzera la base del sensore: i passi compiuti mentre il conteggio è fermo non vengono recuperati alla riattivazione.
- I totali nelle tabelle `daily_steps` e `cashup_daily_steps` possono essere scritti dall'utente autenticato e non costituiscono prova anti-frode. Non usarli per premi, denaro o punti riscattabili.
- I punti restano sospesi. Nessun premio in denaro, cashback o prelievo dipende dal contapassi.

## Stato di verifica

**Non dichiarare il contapassi risolto prima dei test fisici.** Il modulo hardware e il servizio foreground sono stati aggiunti al branch PR #28, ma devono ancora superare:
1. build Android release pulita con Expo prebuild;
2. installazione e test sullo Xiaomi Poco M7 4G;
3. confronto camminata reale con un contapassi di riferimento;
4. prova a riposo e movimento del braccio senza camminare;
5. prova con CASHUP in primo piano, in background, dopo swipe via, dopo terminazione processo e dopo force-stop;
6. verifica della notifica persistente, del comando Ferma, del consumo batteria e delle restrizioni MIUI;
7. cambio di giorno, cambio fuso orario, riavvio e revoca/ripristino permessi;
8. prova su un secondo Android.

Un APK QA con il servizio hardware è stato compilato sul commit `56417e4e`, ha verificato il bundle embedded ed è stato installato/avviato con successo nell'emulatore Android (run `49455216271`, job `android-release`). Il commit successivo `55374ba9` corregge la conservazione dello stato `tracking_active` durante la distruzione/ricreazione sticky del servizio; la relativa build e i controlli sono in corso (run `49457006212`). Questo non equivale al test sul telefono fisico. Nessun APK con il servizio hardware è stato ancora collaudato sullo Xiaomi Poco M7 4G.

## Diagnostica incrociata sensori Android — 20/12/2026

Il servizio foreground registra, quando disponibili, tre flussi separati:
- `TYPE_STEP_COUNTER`: unica sorgente che alimenta attualmente il totale giornaliero CASHUP;
- `TYPE_STEP_DETECTOR`: eventi di passo indipendenti, registrati solo come confronto diagnostico;
- `TYPE_ACCELEROMETER`: campioni e massima accelerazione lineare osservata, registrati solo come diagnostica.

Il bridge Android espone disponibilità dei sensori, numero eventi detector, numero campioni accelerometro, ultimo delta grezzo del contatore, durata dell'intervallo e massima accelerazione lineare. Questi dati servono a capire se la sovrastima nasce dal contatore del produttore o da un comportamento anomalo del sensore.

**Importante:** il detector non viene sommato al contatore e non è ancora usato per scartare passi. Non è stato applicato alcun fattore correttivo fisso. Un filtro di accettazione basato sull'accelerometro richiede prima dati raccolti sul Poco M7 durante camminata reale, braccio mosso senza camminare, telefono fermo e diverse velocità; altrimenti rischierebbe di eliminare passi validi o confermare falsi positivi. I premi restano disattivati fino al superamento delle prove fisiche.

## Diagnostica origini dati

La schermata CASHUP Steps conserva l'azione facoltativa **Analizza le fonti dei passi**. La versione nativa può leggere le registrazioni giornaliere dettagliate tramite `queryQuantitySamples` e raggruppare localmente i campioni per `sourceId` / `sourceName`.
- Il riepilogo resta sul dispositivo e non viene sincronizzato.
- Le somme per origine possono contenere intervalli sovrapposti; non sostituiscono il contatore hardware e non generano punti.
- Non impostare filtri provider senza aver prima verificato la fonte corretta sul dispositivo reale.

## Privacy e rilascio

- Android usa soltanto il sensore hardware dei passi e il permesso attività fisica; la notifica persistente rende visibile il conteggio in background.
- iOS legge solo il tipo HealthKit `stepCount`.
- Non vengono richiesti frequenza cardiaca, sonno, posizione, allenamenti o permessi di scrittura.
- La pubblicazione richiede ancora test di sicurezza, informativa privacy, termini, cancellazione account e verifica dei requisiti degli store.
- Il package identifier corrente è `com.cashup.mobile`; va confermato prima della pubblicazione negli store.

## Criteri di accettazione proposti per la prova fisica
Questi sono target interni di QA, non risultati già ottenuti:
- **Riposo:** telefono appoggiato e immobile per 15 minuti → 0 passi aggiunti.
- **Movimento del braccio senza camminare:** 100 oscillazioni controllate → massimo 2 passi falsi; oltre 2 il test fallisce e si corregge il filtro/uso del sensore.
- **Camminata di riferimento:** 1.000 passi contati con un riferimento affidabile → obiettivo di scostamento massimo ±5%; oltre ±10% il test fallisce e va investigata la causa.
- **Background:** con servizio attivo, schermo spento e app in background, il conteggio deve continuare e la notifica restare visibile.
- **Stop:** dopo aver premuto Ferma, nessun passo viene aggiunto; alla riattivazione la base riparte senza recuperare i passi del periodo fermo.
- **Fonti:** il conteggio primario usa solo TYPE_STEP_COUNTER; Health Connect/HealthKit sono diagnostici e non si sommano al sensore.
- **Premi:** restano disattivati finché tutti i test essenziali, anti-frode e di integrità server non sono superati.

## Nuova evidenza fisica — Xiaomi Poco M7 4G (20/12/2026)

- Telefono in tasca, utente sdraiato e solo braccio in movimento: nessun passo aggiunto nel test riferito.
- Camminata reale di 20 passi, telefono nella stessa tasca: CASHUP ha registrato 38 passi (+90%).
- Esito: test di accuratezza fallito. Non applicare una correzione percentuale fissa sulla base di questo singolo campione; indagare il comportamento del sensore e introdurre una validazione del movimento prima di contare i delta.
- Issue di tracciamento: https://github.com/giuseppe85ch-hue/cashup/issues/31
- I premi restano disattivati fino a nuove build QA e verifiche fisiche superate.


## Verifica CI aggiornata — 20/12/2026

- Commit verificato: `b8891bf6b2661666cee54f94738a02d298c99e04`.
- Workflow Web/PWA: **SUCCESS**. Sono passati i controlli del catalogo, dei prototipi, della factory giochi, del registro ecosistema, dei webhook reward, del contratto di cancellazione account, della diagnostica contapassi e della sintassi web.
- Regressione PostgreSQL: **SUCCESS**. Sono passati i test delle migrazioni per cronologia cancellazione account, RLS dei moduli unificati e grants/sicurezza delle RPC reward.
- Audit dipendenze: **SUCCESS**.
- Validazione iOS: ancora in esecuzione durante la verifica; generazione progetto nativo in corso. Validazione Android: workflow in stato pending e job non ancora disponibili.
- Questi risultati CI non sostituiscono la build/installazione e i test fisici sul Poco M7 4G. Il problema misurato di sovracontaggio (+90% nel campione da 20 passi) resta aperto; nessun premio viene abilitato.


## Aggiornamento verifiche — 24/12/2026
- Il registro dei giochi è stato aggiornato a **16 prototipi arcade giocabili**, includendo *Fondi le tessere*. Il conteggio resta distinto dai giochi completi e certificati.
- Sul commit `2eb2682b3e7eb47457b46f7ae29fc12aa4d4bda6`, il workflow cross-platform ha completato con successo tutte le suite: Web/PWA 112/112, le cinque suite PostgreSQL e la generazione del progetto nativo iOS con bundle JavaScript.
- Il workflow Android nativo sul commit più recente è ancora in coda; una precedente esecuzione è rimasta bloccata. È stato isolato il gruppo di concorrenza per ogni run e si è predisposta la matrice APK a partire dalle modifiche native/giochi, così da ottenere artefatti distinti per arm64-v8a, armeabi-v7a e x86_64.
- Nessun APK del commit più recente è ancora verificato o installato sul Poco M7 4G. Il test fisico del contapassi resta aperto: il campione precedente di 20 passi reali ha prodotto 38 conteggi; non si applicano correzioni arbitrarie.
- Nessun merge, deploy di produzione, migration live, pagamento, firma iOS o spesa eseguiti.


## Audit codice 24/12/2026
L'audit `CASHUP_STEP_COUNTER_CODE_AUDIT_2026-12-24.md` ha verificato che solo `TYPE_STEP_COUNTER` alimenta il totale; detector e accelerometro sono diagnostici e non filtrano i falsi passi. Il filtro `elapsedSeconds*4+30` scarta solo delta molto grandi e può accettare 38 passi in 20 secondi (soglia 110), quindi non risolve il +90% misurato sul Poco M7. Il totale web è locale e non sincronizzato/premiato. Test fisici restano obbligatori; non applicare correzioni percentuali arbitrarie.


## QA contapassi — 26/12/2026
La build Android QA sul commit `4deeafdee648589f52601cee0caa11ca637adc33` ha superato prebuild, bundle JS embedded, compilazione APK, installazione e avvio su emulatore CI. I file nativi e bridge step sono identici all'head del branch `12cdd589175373f6a7e174816bc84bb7ffe70619`. L'utente riferisce che la prova più recente era andata molto bene, ma non ha indicato conteggi; resta agli atti il precedente test sul POCO M7 4G di 20 passi reali contro 38 conteggi. La build non certifica l'accuratezza fisica: niente fattori correttivi arbitrari e niente premi finché una prova quantitativa ripetibile non risolve la discrepanza.


## Addendum di rettifica — 26/12/2026

La precedente annotazione sul confronto POCO M7 4G (20 passi dichiarati contro 38 registrati) è superata: l'utente ha chiarito che il conteggio manuale era errato e che il contapassi CASHUP stava contando correttamente. La prova recente sul dispositivo è stata confermata positiva dall'utente. Non applicare fattori correttivi o modifiche algoritmiche basate sul confronto invalidato.

Restano da verificare separatamente le condizioni di continuità specifiche Android/Xiaomi (force-stop, riavvio, ottimizzazione batteria e secondo dispositivo). La conferma positiva sul conteggio non certifica automaticamente tutte queste condizioni. I punti e i premi restano sospesi finché la verifica server-side/anti-frode non è completa.
