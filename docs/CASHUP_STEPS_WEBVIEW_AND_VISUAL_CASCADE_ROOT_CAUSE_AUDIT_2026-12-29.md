# CASHUP — audit causale Steps, WebView e cascata visuale — 2026-12-29

## Scopo e fonti
Audit del codice effettivo alla head PR #47 dopo il rifiuto fisico dell'APK 1.0.1. Sorgenti ispezionati:
- `plugins/native/CashupStepCounterService.kt`
- `plugins/native/CashupStepCounterModule.kt`
- `App.js`
- `index.html`
- `assets/cashup-visual-system.css`
- `assets/cashup-mobile-premium.css`
- `scripts/test-native-step-diagnostics.cjs`

## 1. Steps — causa tecnica verificata nel codice
- Il solo valore che incrementa `today_steps` è il delta del sensore `TYPE_STEP_COUNTER`.
- `TYPE_STEP_DETECTOR` non incrementa il totale: gli eventi vengono solo accumulati come diagnostica.
- L'accelerometro non classifica i passi: calcola soltanto la massima accelerazione lineare osservata e il numero di campioni.
- Il filtro di plausibilità `3.2 passi/s + 2` rifiuta burst anomali, ma non distingue una camminata da un movimento del braccio lento o intermittente.
- La corroborazione detector è permissiva quando il detector non è registrato: `!detectorRegistered || ...`. In tale condizione il totale raw del contatore può essere accettato senza conferma del detector.
- Anche quando il detector è registrato, una piccola sequenza di falsi eventi detector potrebbe corroborare un delta errato. Non è quindi una prova sufficiente di classificazione.
- Il servizio aggiorna la baseline raw anche quando un delta viene rifiutato; ciò evita di accumulare indefinitamente burst ma può perdere passi se il batching/scheduling dei sensori non è sincronizzato.
- La risposta del modulo nativo può essere letta subito dopo l'avvio del foreground service; il flag `tracking_active` può ancora riflettere il valore precedente mentre il servizio si sta inizializzando.

### Conseguenza
Il problema riferito dall'utente è compatibile con l'architettura attuale: il conteggio si basa sul contatore hardware e il detector/accelerometro non costituiscono un classificatore robusto. Non va applicato un moltiplicatore o un ulteriore limite arbitrario.

### Prossimo intervento tecnico
1. Separare esplicitamente tre stati: sensore disponibile, servizio registrato e conteggio fisicamente validato.
2. Non presentare i passi grezzi come verificati e non trasformarli in punti/premi.
3. Raccogliere sequenze temporali sincronizzate (timestamp monotonic, raw counter delta, detector event timestamps, accelerometer samples) con diagnostica locale minimizzata e consenso.
4. Valutare un algoritmo con finestre temporali/cadenza e pattern dinamico solo dopo aver raccolto tracce reali del dispositivo. Se il detector manca o le fonti non concordano, il sistema deve dichiarare il conteggio non verificato invece di usare il fallback permissivo.
5. Aggiungere test di unità su tracce simulate e test fisici sul Poco M7: immobile, oscillazioni braccio, camminata lenta/normale/veloce, telefono in mano/tasca, foreground/background.
6. Riaprire punti e premi soltanto dopo esito positivo ripetibile e revisione del percorso server-side/antifrode.

## 2. UI — causa strutturale verificata
- La home `index.html` contiene una lunga serie di stili inline, inclusa la struttura base di dashboard, cards, saldo e navigazione.
- La stessa pagina carica in sequenza `cashup-visual-system.css` e `cashup-mobile-premium.css`; entrambi sovrascrivono token e componenti, e il secondo aggiunge selettori molto specifici `body:has(#home)` e pseudo-elementi.
- La pagina contiene anche stili inline, attributi style e componenti con regole proprie. La cascata risultante è stratificata e non costituisce un design system unico.
- `App.js` visualizza una WebView che carica un URL remoto `EXPO_PUBLIC_CASHUP_URL` (fallback Cloudflare Pages), quindi l'APK è un contenitore nativo: la UI vista dipende dal contenuto remoto e dalla cache WebView, non soltanto dai file HTML/CSS inclusi nell'APK.
- La build CI può compilare e avviare la WebView senza provare che l'URL remoto mostri la revisione visuale attesa sul telefono reale.
- L'utente ha confermato che la UI dopo l'installazione non è migliorata in modo accettabile. La revisione CSS precedente è pertanto respinta come risultato prodotto.

### Piano di riprogettazione
1. Stabilire quale URL e quale commit vengono effettivamente caricati dall'APK, includendo versione/build stamp visibile e cache-busting controllato.
2. Estrarre la home e le schermate core da stili inline duplicati e definire token, componenti, layout e stati in un'unica fonte CSS.
3. Ridisegnare per gerarchia e usabilità prima di effetti decorativi: header, saluto, stato account, saldo demo, azione primaria Steps, missioni, moduli, bottom navigation, accessibilità e responsive.
4. Estendere il sistema alle pagine Steps, Wallet, Rewards e Profilo; poi alle restanti aree con componenti condivisi, non con override globali alla cieca.
5. Fare screenshot comparativi del contenuto effettivo su viewport Android e revisione visiva prima di compilare un altro APK.

## 3. Launcher icon — stato
- L'asset `assets/cashup-app-icon.svg` e il PNG generato in build sono stati rifiutati dall'utente dopo l'installazione.
- Non sono approvati né il segno geometrico corrente né la cornice oro vista nel launcher.
- Nessun nuovo asset va considerato definitivo senza confronto e approvazione esplicita.

## 4. Gate e governance
- Build Android 1.0.1: CI/emulatore passati, ma prova fisica UX e Steps FAIL.
- PR #47 resta draft/open/non-merged.
- Nessun merge, deploy produzione, modifica Supabase live, riattivazione punti/premi, spesa o attivazione provider.
- L'ecosistema CASHUP completo resta preservato.


## Addendum — verifica del codice dopo il fix fail-closed e diagnostica detector — 2027-01-01

Questa appendice aggiorna la descrizione storica della sezione 1 senza cancellare il rilievo originario. Nel codice corrente del branch, la condizione permissiva `!detectorRegistered || ...` non è più presente: i delta del contatore vengono accettati soltanto quando il detector risulta registrato e la sua evidenza corrobora l'intervallo. Se il detector non è registrato, il delta viene rifiutato. La frase precedente che descriveva il fallback permissivo si riferisce quindi alla revisione auditata il 29 dicembre e non descrive più la condizione corrente.

È stato inoltre corretto un difetto diagnostico: `detectorEventsSinceCounter` veniva azzerato prima della scrittura della preferenza `detector_events_since_counter`, facendo salvare zero invece dell'evidenza consumata per l'intervallo appena valutato. Ora viene persistito `detectorEvidence`, cioè il numero di eventi effettivamente utilizzati nel controllo. È stato aggiunto un assert statico nel test `scripts/test-native-step-diagnostics.cjs`.

**Limiti invariati:** la corroborazione del detector non dimostra da sola che ogni evento sia un passo reale e non sostituisce le prove fisiche sul dispositivo. Il test aggiunto è un controllo statico della sorgente, non una prova Android runtime. Restano necessari i test sul Poco M7: immobile, oscillazioni del braccio, camminata lenta/normale/veloce, telefono in mano/tasca e background; target già registrati: 15 minuti immobile con zero passi premiabili, massimo 2 falsi eventi su 100 oscillazioni, accuratezza ±5% su 100 e 1.000 passi reali. Punti e premi restano disabilitati finché tutti i gate di accuratezza e antifrode server-side non sono superati.
