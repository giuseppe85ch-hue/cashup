# CASHUP — Anti-Fraud & Reward Protection

Data: 22 dicembre 2026. Stato: policy e prototipo locale; non è un motore di produzione e non abilita premi o pagamenti.

## Principio di sicurezza
Ogni evento inviato dal client è input non attendibile. Il server deve verificare autenticazione, autorizzazione, nonce, timestamp, firma, idempotenza, rate limit, limiti di velocità e stato del ledger. Nessun saldo o premio può essere scritto dal client come fonte autorevole.

## 1. Passi e missioni movimento
- Il contatore Android attuale usa `TYPE_STEP_COUNTER`; il detector e accelerometro restano diagnostici e non vanno sommati ai passi.
- Health Connect aggrega i dati e può fornire registrazioni a granularità non continua; evitare doppi conteggi tra provider e origini. Per i totali cumulativi usare l'aggregazione raccomandata dalla documentazione Android.
- Il dato passi non è da solo prova antifrode. Verificare intervalli, duplicati, reset sensore, clock monotono, cambi giorno/fuso e sincronizzazione.
- Test fisici obbligatori: 15 minuti a riposo = 0 passi; 100 movimenti braccio senza camminare = massimo 2 falsi; 1.000 passi reali = entro ±5%; test in primo piano, background, terminazione, riavvio, force-stop, permessi e batteria. Il problema già osservato di sovrastima sul dispositivo reale resta un blocco.
- Non escludere utenti per modello telefono, disabilità o modalità di movimento. Le anomalie devono poter essere contestate e riesaminate.

## 2. Integrità app e richieste
- Android: valutare Play Integrity su azioni sensibili; il token va inviato al backend e verificato/decrittato lato server. Un verdetto mancante o negativo è un segnale di rischio, non automaticamente prova di abuso.
- iOS e web: controlli server-side equivalenti, senza fingere che Play Integrity copra tutte le piattaforme.
- Ogni evento di reward deve avere ID univoco/idempotency key, nonce, timestamp, sessione autorizzata e risultato server verificabile. Rifiutare replay e duplicati senza creare doppi accrediti.
- Non fidarsi di punti, passi, importi, prezzi, commissioni o stato transazione inviati dal client.

## 3. Account e abuso coordinato
- Rate limit per account, azione e finestra temporale; rilevare velocità impossibili e sequenze duplicate.
- Analizzare segnali di account coordinati solo con base giuridica, minimizzazione, accesso ristretto e revisione umana. Nessun fingerprinting invasivo o decisione basata solo su device ID/IP.
- MFA e step-up authentication per cambi wallet, payout, recupero account e operazioni sensibili.
- Nuovi dispositivi o segnali di integrità devono attivare controlli proporzionati, non ban automatici.

## 4. Motore di rischio
File: `security/reward-risk-engine.js`; policy: `security/reward-risk-policy.json`.
- Score 0–19 normale; 20–39 osservazione; 40–69 revisione umana; 70–100 revisione prioritaria.
- Duplicati e replay/firma non valida portano a hold prioritario; un singolo picco passi resta solo un segnale debole.
- Il motore è deterministico e dimostrativo. Non è addestrato su dati reali, non è calibrato e non deve decidere automaticamente sanzioni.
- Nessun ban definitivo, confisca o cancellazione automatica. Ogni hold deve avere motivo, durata, revisore e percorso di reclamo.

## 5. Ciclo di vita del premio
`earned_pending_verification → risk_review → eligible_pending_funding → funds_reserved → approved_for_payout → paid`; alternative: `reversed`, `disputed`, `cancelled`.

Il premio può avanzare soltanto se: missione verificata dal server; idempotenza/replay superati; integrità sorgente valutata; test fisici superati per premi legati ai passi; eventuale caso rischio risolto; fondi partner realmente ricevuti e segregati quando il premio è partner-funded; ledger riconciliato; termini/eligibility verificati; autorizzazione umana registrata.

Cashback e premi partner-funded non devono essere anticipati da CASHUP. I fondi partner, il denaro degli utenti, le commissioni e i ricavi CASHUP devono restare distinti per conto, valuta e causale. Il wallet attuale non deve essere presentato come denaro custodito o prelevabile.

## 6. Contestazioni, rimborsi e audit
- Fornire spiegazione del blocco e canale di contestazione.
- Registrare chi ha esaminato, motivazione, evidenze referenziate, decisione, timestamp e possibilità di appello.
- Gestire chargeback, refund, commission reversal e reward reversal con scritture compensative; mai modificare retroattivamente il ledger.
- Riconciliare quotidianamente importi, valuta, partner funding, payout e commissioni.

## 7. Stato implementato in questo branch
- Motore deterministico di scoring dimostrativo, test Node e policy JSON.
- Desk locale per simulare segnali, annotare casi e verificare la checklist dei gate; export/import locale.
- Non collegato ad autenticazione, Supabase, wallet, sensori, Health Connect, Play Integrity, pagamenti o ad network.
- Nessuna decisione reale, blocco account, accredito o payout viene eseguito.

## 8. Gate prima dell'attivazione
1. Superare i test contapassi fisici sul dispositivo Xiaomi e su almeno un altro Android; test iOS separato.
2. Implementare verifica server-side con chiavi/secret in vault, mai nel client.
3. Implementare idempotenza, replay protection, rate limits e autorizzazioni per ogni endpoint.
4. Testare RLS, RPC e ledger con casi negativi e concorrenza; nessun saldo client-writable autorevole.
5. Collegare provider e verificare fondi partner, riconciliazione, refund e chargeback; nessun pagamento in produzione prima di approvazione.
6. Definire policy privacy, retention, accessi e appelli; revisione sicurezza e legale.
7. Test end-to-end Android/iOS/web e approvazione umana esplicita per ogni attivazione.

## Fonti tecniche ufficiali
- Android Health Connect, passi: https://developer.android.com/health-and-fitness/health-connect/features/steps
- Android Health Connect, aggregazione: https://developer.android.com/health-and-fitness/health-connect/read-data
- Google Play Integrity: https://developer.android.com/google/play/integrity/overview
- OWASP Mobile Application Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Mobile_Application_Security_Cheat_Sheet.html

Questa documentazione è una specifica tecnica interna, non certificazione di sicurezza né consulenza legale.
