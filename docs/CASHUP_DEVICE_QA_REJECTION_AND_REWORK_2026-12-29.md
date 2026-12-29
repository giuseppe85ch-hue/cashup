# CASHUP — audit feedback fisico UX, launcher e Steps — 2026-12-29

## Origine e autorità
- **Fonte:** feedback diretto dell'utente dopo installazione dell'APK Android 1.0.1 sul proprio Xiaomi; screenshot della schermata launcher allegato alla conversazione del 29/12/2026.
- **Tipo:** risultato QA manuale su dispositivo reale e rifiuto esplicito dell'asset visivo installato.
- **Stato:** FAIL per UX percepita, icona launcher e accuratezza Steps. Questo esito prevale sui controlli automatici CI per la valutazione di questi tre aspetti.

## Esito della prova
1. **UI interna — FAIL:** l'utente riferisce che l'interfaccia resta pessima, anonima e poco intuitiva, come nella versione precedente. Il CSS premium attualmente presente non ha prodotto un risultato accettabile sul dispositivo. Non dichiarare la revisione visuale riuscita.
2. **Launcher icon — REJECTED:** l'utente giudica l'icona installata inadeguata. Il simbolo geometrico smeraldo/ciano/oro contenuto nel file `assets/cashup-app-icon.svg` e la relativa generazione PNG non sono approvati. Non riutilizzare questo asset come scelta definitiva e non presumere che l'utente voglia una cornice oro. Serve una nuova esplorazione comparativa prima di fissare un marchio.
3. **CASHUP Steps — FAIL / BLOCKER:** l'utente riferisce che il contapassi continua a contare movimenti del braccio da fermo come passi, senza miglioramento percepibile rispetto alla build precedente. L'accuratezza non è certificata. Punti, premi, cashback o altri vantaggi basati su questi conteggi devono restare disabilitati.

## Interpretazione tecnica da non confondere con una soluzione
- La run GitHub Actions `52573625351` ha completato con SUCCESS i job `expo-check` e `android-release`, compresa la compilazione APK, la verifica del bundle e l'installazione/avvio nell'emulatore CI.
- Questi controlli dimostrano validazione di build e avvio nell'emulatore, non qualità estetica sullo Xiaomi e non accuratezza fisiologica del contapassi.
- Nel servizio nativo, il gate attuale limita i delta a `3.2` passi/secondo più una tolleranza di 2. Il codice consente inoltre la corroborazione detector quando il sensore detector non è registrato (`!detectorRegistered`), quindi la soglia è un controllo di plausibilità dei burst, non una classificazione del movimento umano. Piccole sequenze spurie da oscillazione del braccio possono ancora passare.
- Non aumentare o ridurre arbitrariamente i passi, non compensare i falsi positivi con un moltiplicatore e non dichiarare risolto il problema sulla sola base dei test statici.

## Criteri obbligatori per riaprire la valutazione
### Steps
- Diagnosticare su device la disponibilità e il comportamento effettivo di `TYPE_STEP_COUNTER`, `TYPE_STEP_DETECTOR` e accelerometro.
- Implementare un filtro robusto di attività/cadenza e una strategia fail-safe quando i sensori richiesti non sono disponibili; non usare un fallback permissivo come certificazione.
- Registrare separatamente raw hardware count, detector evidence, passi accettati e scarti, con privacy e retention adeguate.
- Test fisici ripetibili: 15 minuti immobile (target 0), 100 oscillazioni del braccio senza camminare (massimo 2 falsi), 100 e 1.000 passi reali (obiettivo ±5%), telefono in mano e in tasca, app in background.
- Tenere premi e punti riscattabili bloccati fino al superamento delle prove e alla verifica del percorso server-side/antifrode.
### UI
- Fare prima un audit schermata per schermata della UI realmente caricata nell'APK, dei CSS collegati e delle route; individuare perché il refresh CSS non cambia in modo percepibile l'esperienza.
- Riprogettare gerarchia, navigazione, icone, spaziatura, tipografia, stati vuoti/errore e responsive layout come sistema coerente, non applicare altri override globali alla cieca.
- Verificare su viewport Android reale e con screenshot comparativi prima di produrre un nuovo APK.
### Marchio
- Ritirare la proposta attuale come rifiutata.
- Recuperare e confrontare eventuali riferimenti/bozze storiche disponibili; se non disponibili, produrre una tavola comparativa ragionata di direzioni realmente distinte. Nessuna icona definitiva va installata senza approvazione esplicita.

## Governance e perimetro
- Branch: `fix/cashup-steps-accuracy-and-visual-redesign-2026-12-29`; PR #47 resta draft/open/non-merged.
- Nessun merge, deploy produzione, modifica Supabase live, riattivazione premi, spesa, contratto o attivazione provider.
- Conservare l'intero ecosistema CASHUP. Questa correzione riguarda esclusivamente la qualità della build e non riduce il perimetro di prodotto.
- La build 1.0.1 non è approvata dall'utente come release soddisfacente; non presentarla come soluzione completata.

