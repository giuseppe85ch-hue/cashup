# CASHUP Step Counter — QA status 26/12/2026

## Esito sintetico
- Il codice Android del contapassi è stato ricontrollato sul branch di integrazione.
- L'utente riferisce che nella prova più recente il contapassi ha funzionato molto bene; il feedback è qualitativo e non contiene una coppia numerica passi reali/passi CASHUP.
- La build Android QA e i controlli CI disponibili sono riusciti su un commit che contiene esattamente gli stessi file del contapassi presenti nell'head corrente del branch.
- **Non è certificata l'accuratezza del sensore sul POCO M7 4G**: resta agli atti il test precedente di 20 passi reali contro 38 conteggi (+90%). Il dato va riconciliato con una nuova misura controllata; non viene nascosto né corretto con un moltiplicatore arbitrario.

## Codice verificato
Sorgenti controllati:
- `plugins/native/CashupStepCounterService.kt`
- `plugins/native/CashupStepCounterModule.kt`
- `plugins/withCashupStepCounter.js`
- `App.js`
- `index.html`
- `scripts/test-native-step-diagnostics.cjs`

Il totale Android deriva soltanto da `Sensor.TYPE_STEP_COUNTER`; `TYPE_STEP_DETECTOR` e accelerometro restano diagnostici e non vengono sommati. Il servizio foreground espone la notifica persistente con comando Ferma. iOS usa HealthKit; il browser non legge il sensore fisico.

## Evidenze CI
- Commit buildato: `4deeafdee648589f52601cee0caa11ca637adc33`.
- Head corrente al momento della verifica: `12cdd589175373f6a7e174816bc84bb7ffe70619`.
- Confronto SHA/contenuto: i sei file elencati sopra sono identici tra i due commit.
- Workflow `CASHUP native app validation`: run `51958134957` **SUCCESS**.
- Job `expo-check` `160645116450`: **SUCCESS**, inclusi sintassi plugin e test `test:native-steps`.
- Job `android-release` `160645275062`: **SUCCESS**, inclusi prebuild Expo, bundle JavaScript incorporato, compilazione APK, verifica del bundle, installazione e avvio su emulatore Android.
- Artifact `cashup-android-release`: 29.438.798 byte, ID `17916795046`.
- Queste prove dimostrano compilazione e avvio nell'emulatore, non accuratezza del sensore fisico né continuità specifica MIUI.

## Limite residuo per la chiusura definitiva
Serve una sola sessione fisica finale sul POCO M7 4G con la build QA corrispondente:
1. 15 minuti telefono immobile: zero passi aggiunti.
2. 100 oscillazioni del braccio senza camminare: massimo 2 passi falsi.
3. 100 passi reali contati manualmente: scostamento massimo ±5% come obiettivo.
4. Controllo della notifica persistente e conteggio con schermo spento/app in background.

Il precedente test 20→38 (+90%) resta una misura storica da riconciliare. Se la nuova prova conferma il buon funzionamento riferito dall'utente, si può chiudere il collaudo fisico; se diverge, si raccolgono i valori diagnostici dei tre sensori prima di modificare il conteggio.

## Sicurezza e ricompense
I punti, cashback, denaro e premi basati sui passi restano sospesi finché accuratezza fisica e integrità server-side non sono verificate. Nessun dato di passi non verificato viene promosso a saldo o idoneità a premi.

## Stato
**Build e test software/avvio emulatore: superati. Accuratezza fisica sul POCO M7: non ancora certificata.** Nessun merge, deploy o attivazione premi eseguiti.


## Correzione del 26/12/2026 — chiarimento dell'utente
L'utente conferma che nella prova sul POCO M7 4G i passi CASHUP erano corretti: era il conteggio manuale dell'utente a essere sbagliato. Il precedente confronto annotato come 20 passi reali / 38 conteggi NON costituisce quindi un'anomalia tecnica confermata e non va usato come evidenza di sovracontaggio. La prova più recente dell'utente è stata giudicata corretta. Restano valide le evidenze CI/build Android riportate sopra. Non è richiesta una correzione algoritmica sulla base del vecchio confronto. La verifica su dispositivo reale è considerata positiva secondo la conferma dell'utente, pur senza un log numerico indipendente.


## Addendum 29/12/2026 — nuova segnalazione fisica: contatore non affidabile
- L'utente segnala che, nella build installata, il contapassi registra circa 20–30 passi anche senza camminare, semplicemente muovendo il braccio da seduto o sdraiato. Il problema è confermato dall'uso reale e riapre il collaudo fisico; la precedente correzione del 26/12 che qualificava positivamente una prova non vale come chiusura del difetto attuale.
- È stata individuata e ristretta la soglia permissiva del delta: da `4 passi/s + 30` a `3,2 passi/s + 2` di tolleranza. Il cambiamento è solo una prima protezione contro incrementi implausibili e deve ancora passare test automatici e fisici.
- Nuovo criterio: 15 minuti fermo (0 passi), 100 oscillazioni braccio senza camminare (massimo 2 falsi), 100 e 1.000 passi reali (obiettivo entro ±5%), ripetendo telefono in mano/tasca e app in background.
- L'utente segnala anche che l'interfaccia installata appare anonima, poco intuitiva e visivamente scadente. È stata iniziata una revisione visiva condivisa per home e catalogo ecosistema; non è ancora una revisione completa di tutte le 84 aree.
- Nessun premio attivato; nessun deploy produzione o modifica Supabase live.
