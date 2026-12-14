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

Il primo APK Android già prodotto in un workflow precedente appartiene alla vecchia integrazione Health Connect e **non** contiene il nuovo servizio hardware. Nessun APK con la nuova implementazione è stato ancora installato sul telefono.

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
