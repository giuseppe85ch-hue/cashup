# CASHUP Steps — audit del codice contapassi e dei limiti antifrode
**Data:** 24 dicembre 2026  
**Ambito:** Android Kotlin sensor service, React Native bridge, Expo config plugin, web UI e test statici.  
**Nessuna modifica live o dispositivo fisico eseguita.**

## 1. Flusso tecnico effettivo
- Android: `CashupStepCounterModule.kt` legge `Sensor.TYPE_STEP_COUNTER`; il servizio `CashupStepCounterService.kt` registra `TYPE_STEP_COUNTER`, `TYPE_STEP_DETECTOR` e `TYPE_ACCELEROMETER`.
- Il plugin `withCashupStepCounter.js` aggiunge ACTIVITY_RECOGNITION, FOREGROUND_SERVICE, FOREGROUND_SERVICE_HEALTH e POST_NOTIFICATIONS, registra il service e copia le classi Kotlin durante Expo prebuild.
- `App.js` chiede ACTIVITY_RECOGNITION da Android 10/API 29 e POST_NOTIFICATIONS da Android 13/API 33; verifica la presenza del modulo nativo, chiama `getTodaySteps` e restituisce anche i dati diagnostici.
- Android avvia un foreground service con notifica persistente e comando Ferma. `START_STICKY` chiede ad Android di ricreare il servizio dopo alcune terminazioni di processo, ma non garantisce continuità con force-stop, riavvio del dispositivo o restrizioni energetiche MIUI.
- iOS continua a leggere HealthKit `stepCount`; Web/PWA non ha accesso al sensore fisico.
- `index.html` mostra il totale e lo conserva in localStorage. Il commento di codice dichiara che il totale è locale e non sincronizzato né premiato finché non verificato.

## 2. Cosa alimenta davvero il conteggio
- Solo il delta di `TYPE_STEP_COUNTER` aggiorna `today_steps`.
- `TYPE_STEP_DETECTOR` incrementa `detector_events_today` come diagnostica; non viene sommato e non convalida i passi.
- L'accelerometro aggiorna `accelerometer_samples_today` e `max_linear_acceleration`; questi valori non sono usati da una soglia di accettazione o da un algoritmo di classificazione.
- Il limite `maximumPlausibleDelta = elapsedSeconds * 4 + 30` scarta soltanto delta molto grandi. Non è un filtro anti-falso-passo affidabile: in un intervallo di 20 secondi consente fino a 110 passi, quindi un delta di 38 può passare.
- Il contatore viene azzerato al cambio giorno locale e il primo evento stabilisce la baseline. I passi compiuti prima dell'attivazione, durante lo stop o durante un periodo in cui il servizio non raccoglie dati non vengono recuperati.

## 3. Valutazione rispetto ai test storici
- Il test fisico riferito sul Poco M7 4G: 20 passi reali → 38 conteggi (+90%). È un fallimento di accuratezza, non un risultato accettabile.
- Il test braccio da sdraiato aveva prodotto 10–15 passi falsi in una prova precedente; un test successivo ha riferito zero passi con il solo braccio, ma non elimina il problema misurato sulla camminata.
- Non è stato applicato alcun fattore percentuale correttivo. Il codice non dimostra ancora una separazione affidabile tra camminata, vibrazione, oscillazione del braccio e falsi eventi del sensore.
- Il criterio di accettazione proposto nel documento tecnico (riposo 0, 100 oscillazioni braccio massimo 2 falsi, 1.000 passi riferimento entro ±5%) resta un target QA, non un risultato raggiunto.

## 4. Test presenti e loro limite
`scripts/test-native-step-diagnostics.cjs` verifica staticamente la presenza dei tre sensori, dei campi diagnostici, della logica di plausibilità e del fatto che il detector non venga sommato al contatore. Il test statico non misura accuratezza, consumo batteria, continuità del foreground service o comportamento del sensore Xiaomi.
La CI Expo/Android può dimostrare compilazione e validazione del progetto, non l'accuratezza del contapassi sul telefono fisico.

## 5. Rischi e blocchi
1. Il filtro di delta non risolve la sovrastima del +90%.
2. I dati detector/accelerometro sono raccolti ma non usati per convalidare l'evento.
3. Il primo conteggio giornaliero parte dall'attivazione, non dalla mezzanotte se il servizio non era già attivo.
4. Force-stop, riavvio, batteria adattiva e MIUI possono interrompere la raccolta.
5. Il bridge restituisce il valore salvato al momento della lettura; il primo evento del sensore può non essere ancora arrivato subito dopo l'avvio del servizio.
6. Il dato è locale e non deve diventare saldo, punti riscattabili, cashback o prova di idoneità a premi.
7. iOS HealthKit e Android hardware sono fonti diverse e richiedono test distinti; non sommare Health Connect/HealthKit e sensore hardware.

## 6. Piano corretto per la prossima verifica fisica
Sul Poco M7 4G e su almeno un secondo Android:
- 15 minuti fermo su tavolo;
- 100 oscillazioni braccio senza camminare, ripetute;
- camminata controllata di 1.000 passi con riferimento indipendente;
- 20, 100 e 500 passi a velocità diverse;
- telefono in tasca, in mano e in borsa;
- primo piano, background, schermo spento, swipe via, processo terminato, force-stop, riavvio e risparmio energetico MIUI;
- verifica della notifica, comando Ferma, ripresa, cambio giorno/fuso e permessi revocati/ripristinati;
- confronto dei tre sensori e dei log grezzi, senza sommare le sorgenti.
Non introdurre filtri finché non sono disponibili campioni grezzi sufficienti per distinguere passi validi e falsi positivi. Nessun premio fino a test superati e convalida server-side.

## 7. Stato conclusivo di questo audit
**Implementazione Android presente nel branch; compilazione/CI non equivale a test fisico; accuratezza non validata; anti-frode non completa; premi sospesi.** Il contapassi non è dichiarato risolto e non blocca il resto dell'ecosistema.


## Addendum 29/12/2026 — user-reported false positives and burst-gate change
- Nuova prova fisica riferita dall'utente sul telefono: da fermo, seduto o sdraiato, il solo movimento del braccio fa aumentare il contatore di circa 20–30 passi. Questo è un fallimento reale di accuratezza e supersede ogni precedente nota qualitativa positiva non accompagnata da misure ripetibili.
- Debolezza individuata nel codice: il gate precedente consentiva `elapsedSeconds * 4 + 30` passi per intervallo, quindi ammetteva incrementi brevi e implausibili.
- Nel branch di correzione `fix/cashup-steps-accuracy-and-visual-redesign-2026-12-29` il gate è stato ristretto a `elapsedSeconds * 3.2 + 2` passi per intervallo. Gli incrementi oltre il limite vengono scartati e il contatore grezzo avanza alla nuova baseline.
- Questo è un filtro anti-burst conservativo, NON un classificatore completo braccio/camminata. Non dichiarare risolto il problema finché non è stato testato sul dispositivo fisico con telefono in mano, tasca e fermo su superficie, oltre a camminata controllata.
- Premi e punti collegati ai passi restano sospesi.
