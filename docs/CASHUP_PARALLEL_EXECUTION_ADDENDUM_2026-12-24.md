# CASHUP — addendum operativo e piano di completamento parallelo
**Data verifica:** 24 dicembre 2026, ore 05:05 CET  
**Repository:** `giuseppe85ch-hue/cashup`  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Head verificato prima di questo addendum:** `081969226c04b7641d58606ad9b1c59d5df78f74`  
**PR:** [#32](https://github.com/giuseppe85ch-hue/cashup/pull/32), aperta, draft, non merged, base `main`, 486 file, +319.997/-1.600.  
**Regola:** questo documento registra stato e lavoro non distruttivo. Non autorizza merge, deploy, migrazioni live, spese, attivazioni, pubblicazioni, pagamenti, premi o contratti.

## 1. Verifica aggiornata — evidenze
- PR #32 resta aperta, draft, non merged e risulta mergeable secondo GitHub.
- CI sul commit esatto `081969226c04b7641d58606ad9b1c59d5df78f74`: dependency security **SUCCESS**; native app validation **CANCELLED**; cross-platform checks **PENDING** al controllo. Non esiste quindi un esito complessivo positivo sul nuovo head.
- La documentazione cumulativa esistente riporta un head precedente (`a875966...`) e metriche precedenti (473 file/1.755 commit). Deve essere riallineata al commit corrente dopo ogni nuova tranche; non usare numeri storici come stato corrente.
- La CI cross-platform include un path filter per `docs/CASHUP-VISUAL-SYSTEM-2026-12-24.md`, ma il file non è presente al path richiesto sul branch (fetch 404). Verificare se il path è obsoleto o se manca l'asset documentale; correggere senza inventare contenuti.
- `ecosystem/modules.json` dichiara `stage: ecosystem-scaffold`, 84 moduli, 1 active, 10 beta, 73 planned. La registrazione e i test dei contratti non dimostrano che 84 moduli siano prodotti completi.
- La matrice economica registra 33 divisioni e spesa nuova/ricorrente autorizzata pari a zero; i costi esistenti sono ancora da verificare tramite account e fatture. Non assumere che servizi e hosting siano gratuiti.
- La CI contiene un ampio catalogo di test automatici, ma il loro esito deve essere letto per run e commit specifico. Un test di contratto o statico non prova integrazione reale, disponibilità commerciale o collaudo fisico.

## 2. Database live — verifica read-only
Progetto Supabase `fzcricigqqpzcujrenkf`, regione `eu-west-1`, piano Free:
- 20 tabelle applicative tra gli schemi verificati; 20 con RLS.
- `cashup_save_game_progress`: **assente** nel database live.
- Profili: 1; righe `points_ledger`: 0.
- Edge Functions live: 4 — `cashup-brain-free-planner` v3, `cashup-ad-reward-verify` v1, `cashup-brain-ai-review` v2, `cashup-brain-status` v4. Nessuna funzione account-delete live.
- Migrazioni registrate: 16, da `20261119002027` a `20261214142151`. La migrazione `20261222130000_cashup_atomic_game_progress` è nel branch ma non nella cronologia live.
- Supabase Issues: controlli security/performance/health completati; nessun finding critical restituito. Warning: leaked-password protection disattivata; tre funzioni SECURITY DEFINER invocabili da authenticated; 13 indici inutilizzati segnalati. Le tre funzioni vanno valutate per grants/intento, senza revoche automatiche che possano rompere funzioni applicative.
- Nessuna migrazione live è stata applicata durante questa verifica.

### Gap bloccante di sincronizzazione giochi
`games/cloud-progress.js` invoca `supabase.rpc("cashup_save_game_progress", ...)`; la migrazione che crea la RPC esiste nel branch, ma la RPC è assente dal live. La sincronizzazione cloud non è quindi operativa nel backend live. Prossimi passi: test PostgreSQL isolato, verifica RLS/ownership/concorrenza, test regressione e revisione migrazione; poi richiedere approvazione esplicita prima di applicare la migrazione live.

### Cancellazione account
La funzione account-delete non risulta tra le Edge Functions live. La revisione deve includere FK verso auth.users, retention/anonymization per log e audit, CORS allowlist, test con account sacrificabile e prova end-to-end. Nessuna cancellazione reale finché non c'è un piano testato e approvato.

## 3. P0 e test dispositivo
- Issue #30: [P0 launch gates](https://github.com/giuseppe85ch-hue/cashup/issues/30) resta aperta. Account deletion E2E, privacy/terms completi, test device e CI sul head esatto sono gate.
- Issue #31: [contapassi Xiaomi Poco M7](https://github.com/giuseppe85ch-hue/cashup/issues/31) resta aperta. Evidenza: 20 passi reali → 38 registrati (+90%). I test statici presenti verificano diagnostica e non doppio conteggio, ma non dimostrano accuratezza del sensore. Non applicare un fattore fisso sulla base di un singolo campione; servono prove 20/100/lunga camminata, riposo/braccio e confronto con riferimento.
- Ricompense monetarie e premi legati ai passi restano disattivati fino a validazione fisica e antifrode.

## 4. Piano di lavoro parallelo — nessuna riduzione dello scope
Le corsie si possono sviluppare e verificare contemporaneamente. L'ordine indica priorità tecnica e dipendenze, non esclusione di divisioni.

| Corsia | Lavoro immediato | Evidenza di chiusura |
|---|---|---|
| A — CI e integrazione | Recuperare esito cross-platform, rilanciare native sul head aggiornato, risolvere run cancelled/pending, controllare path filter e sincronizzare documentazione | CI verde sullo stesso SHA; report job-by-job; diff revisionato per aree |
| B — Supabase e progressi | Test PostgreSQL della RPC, RLS/ownership, concorrenza, migrazioni mancanti e drift storico | test DB isolato superati; piano rollback; approvazione prima del live |
| C — Sicurezza/account | Account deletion E2E, FK, retention, CORS, SECURITY DEFINER grants, password protection | test con account sacrificabile, checklist privacy/security, nessun accesso cross-user |
| D — Android/iOS/web | APK ABI matrix, iOS Simulator unsigned build, WebView origin, HealthKit/Health Connect, device QA | artifact e checksum, build logs, test reali; firma/store separati |
| E — Steps/antifrode | Analisi sensori, diagnostica, campioni fisici, rate-limit e ledger | criteri numerici di accuratezza e antifrode soddisfatti su più sessioni/dispositivi |
| F — Games | Verificare catalogo, engine/factory, salvataggi, accessibilità, sicurezza minori, originalità IP; distinguere concept da titoli completi | ogni titolo ha build giocabile, scheda QA, asset/IP, telemetria e progressi testati |
| G — Divisioni ecosistema | Audit funzionale modulo per modulo: UI, API, dati, permessi, errori, supporto e integrazioni | checklist verificabile per ogni modulo; status aggiornato senza promuovere scaffold a operativo |
| H — Commerce/auctions/payments | Completare ordini, aste, checkout, resi, settlement e adapter provider in sandbox/mock | test di ciclo completo; nessun denaro reale senza provider/compliance/approvazione |
| I — Revenue engine | Attribution, affiliate, ads, sponsor, lead, reconciliation, disclosure, fraud e unit economics | simulazioni riproducibili e poi evidenza partner/contratti solo se autorizzati |
| J — Global/legal/trust | Lingue, valute, paese, privacy/terms, minori, DSA, accessibilità e moderazione | checklist paese e documenti basati su dati reali, revisione professionale dove necessaria |
| K — BRAIN/agents | Conservare 550 agenti pianificati; testare policy, sandbox, audit, kill switch e permessi | 550 profili tracciati; nessuna attivazione automatica; pilot solo con approvazione |
| L — Costi/continuità | Inventario fatture, hosting, dominio, provider, backup, restore e dipendenze | costi reali documentati, backup/restore testati, zero nuovi impegni senza approvazione |

## 5. Contraddizioni da risolvere prima di dichiarare i cataloghi definitivi
- Obiettivi e documenti storici sul catalogo giochi non sono uniformi: 20.000 concept, 10M varianti, obiettivi aperti e differenti numeri di giochi completi al lancio. La policy CI richiama anche 1.000 categorie e 6,5M mini-game, mentre le decisioni utente precedenti hanno indicato 20.000 mini-giochi separati. Conservare cronologia e fonti; produrre una tabella decisioni con data, approvazione e versione. Non sostituire arbitrariamente un target con un altro.
- Il catalogo di opportunità è un backlog di ipotesi: 7.230 record censiti, non 7.230 prodotti implementati o mercati validati.
- La matrice di 5.000 opportunità riutilizza modelli e criteri; non equivale a 5.000 ricerche indipendenti.
- La deduplicazione semantica completa e la riconciliazione integrale di tutte le PR storiche non sono ancora concluse.
- Il numero di moduli registrati non è una misura del numero di divisioni realmente complete.

## 6. Regole di avanzamento e definizioni di completamento
Ogni elemento deve avere: ID, owner, percorso/codice, dipendenze, stato, test automatici, test manuali, prova, costo ricorrente, rischio, gate di rilascio e data verifica.
Stati ammessi: idea; approvata; specificata; prototipo; implementata; test automatici superati; test manuali superati; beta; operativa; pubblicata.
Un elemento passa a “operativa” solo dopo integrazione, sicurezza, accessibilità, QA, monitoraggio, supporto, costi e procedure di rollback. “Pubblicata” richiede approvazione separata e release effettiva.

## 7. Limiti autorizzativi invariati
- Nessuna spesa nuova o ricorrente senza approvazione.
- Nessun merge in `main`, deploy produzione o pubblicazione store senza approvazione.
- Nessuna migrazione live, modifica dati, attivazione di pagamenti/premi o agenti con poteri senza approvazione.
- Nessun contatto commerciale, account partner, contratto o impegno vincolante senza la specifica autorizzazione richiesta.
- Giochi originali sviluppati internamente; niente sviluppo esterno a pagamento.
- Cashback e premi solo se finanziati da partner/ricavi effettivamente incassati e riconciliati; mai anticipi a carico di CASHUP.

## 8. Prossimo ciclo di chiusura
1. Ottenere il dettaglio dei job CI sul commit `0819692...` e risolvere pending/cancelled.
2. Portare i test PostgreSQL della RPC a esito riproducibile senza toccare il live.
3. Chiudere la review statica di account deletion, grants, CORS e privacy data inventory.
4. Aggiornare la matrice di stato dei moduli con prove, non solo test di presenza.
5. Separare in modo definitivo conteggio concept, varianti, giochi completi, mini-giochi e categorie.
6. Continuare simultaneamente le corsie di prodotto, commerce, games, globalizzazione e monetizzazione.


## 9. Aggiornamento operativo successivo — commit `c4ae59b630a7ef23e58d372346e2a2feb142b9a6`
**Verifica:** 24 dicembre 2026, 04:10 UTC circa. Questo aggiornamento prevale sui numeri PR precedenti.

### Repository e CI
- PR #32 resta aperta, draft, non merged, mergeable secondo GitHub; head `c4ae59b630a7ef23e58d372346e2a2feb142b9a6`; 487 file changed, 1.773 commit, +320.080/-1.600.
- Sul nuovo head, GitHub Actions ha avviato tre run: cross-platform `51506443062` pending senza job ancora esposti; dependency security `51506443066` in progress; native app `51506443079` in progress. Per native, `expo-check` è in progress all'installazione dipendenze. Non esiste ancora un esito CI finale sul nuovo head.
- La workflow cross-platform include il path `docs/CASHUP-VISUAL-SYSTEM-2026-12-24.md`; la directory docs ora conferma che il file esiste. Il precedente 404 era un controllo di contenuto puntuale non coerente con la successiva enumerazione del branch e non va trattato come prova che il file manchi.
- Il workflow contiene un'ampia batteria di test automatici (UI/brand, moduli, cataloghi, commercial/finance, commerce/payments, trust/security, PostgreSQL, account deletion, games, globalization e native steps). Il numero di test non prova da solo che tutti i moduli siano prodotti completi.

### Correzione difensiva account deletion
- Individuata policy CORS wildcard `Access-Control-Allow-Origin: *` nella Edge Function `cashup-account-delete`.
- Corretto il codice nel branch: allowlist esatta, default `https://cashup-859.pages.dev`, configurazione aggiuntiva tramite `CASHUP_ALLOWED_ORIGINS`, rifiuto di origini non autorizzate, validazione di origin canoniche e `Vary: Origin`; nessuna wildcard.
- Aggiornato `scripts/test-account-deletion-function.cjs` per verificare staticamente allowlist, rifiuto wildcard, origine non ammessa e header varianti.
- Commit codice `0e154be312eb07d1da11b992e75e0a871faf5693`; commit test `c4ae59b630a7ef23e58d372346e2a2feb142b9a6`.
- La correzione è nel branch, non deployata. Prima del test reale bisogna impostare `CASHUP_ALLOWED_ORIGINS` con le origini web preview effettivamente utilizzate, oltre all'origine principale. Le richieste native senza header Origin non dipendono da CORS. Test statico CI ancora in corso; nessuna cancellazione account reale eseguita.

### Verifica approfondita del registro ecosistema
- `ecosystem/modules.json`: 84 moduli, conteggio verificato 1 active, 10 beta, 73 planned.
- `ecosystem/module-specifications.json`: 84 specifiche e 420 workspace (cinque per modulo).
- `ecosystem/api-contracts.json`: 84 domain models. Il contratto usa un modello dati condiviso e operazioni generiche; la presenza di 84 modelli/specification/workspace non equivale a 84 servizi verticali completi e distinti.
- La workflow ha un validatore che controlla anche IDs, modelli, workspaces, RLS e contratti. Questo dimostra coerenza strutturale, non la piena esecuzione reale di tutte le funzionalità.
- La scansione dell'albero Git non può verificare i route `/steps`, `/market`, ecc. come file fisici: sono path logici/app. Non classificare come mancanti senza verificare router e UI runtime. I soli stati ufficiali restano quelli del registro e le prove funzionali disponibili.

### Decisioni numeriche da non alterare senza riconciliazione
- `games/catalog-policy.json` nel branch: catalogo principale open-ended oltre 25 milioni; minimo 25.000.001 concetti/obiettivo, 20.000.000 giochi completi richiesti al lancio; mini-giochi separati con target 6.500.000.
- `games/catalog-index.json` conta 20.000 concept, non giochi completi.
- `games/mini-games/catalog.json` conta 20.000 concept e dichiara 0 mini-giochi giocabili verificati.
- Un test fisico/documentale precedente e la memoria decisionale dell'utente riportano 20.000 mini-giochi separati; il codice CI attuale invece impone 6,5 milioni. Va aperta una decisione formale con cronologia e approvazione dell'utente: non sovrascrivere nessuno dei due target in silenzio.
- Anche il numero di prototipi oscilla tra 15 nel `catalog-policy.json` e 16 in issue/documentazione più recenti. Conteggio da rigenerare automaticamente dal catalogo giocabile e poi sincronizzare.
- Il main-catalog launch target 20 milioni e l'ambizione >25 milioni sono policy repository più recenti, ma vanno confrontati con le decisioni esplicite utente prima di essere trattati come decisione finale. Non conteggiare concept, varianti procedurali o skin come giochi completi.

### Stato live invariato
Nessun aggiornamento al database live, nessuna migrazione, nessun deploy Edge Function, nessun deploy Cloudflare, nessun merge, nessuna pubblicazione, nessun provider o agente attivato. La RPC game progress è ancora assente dal live; la cancellazione account resta non deployata; il contapassi resta non validato sul Poco M7.


## 10. CI parallelism improvement — commit `d33028b117c5036e50ff4e5535d7e806931b7ec6`
- La workflow `.github/workflows/native-app-check.yml` aveva `cancel-in-progress: true` nel gruppo di concorrenza per branch. Una nuova esecuzione sullo stesso branch poteva annullare una build nativa ancora in corso.
- Impostato `cancel-in-progress: false` per lasciare terminare i controlli Android già avviati e non interrompere automaticamente una build lunga quando arriva un altro commit sullo stesso branch.
- Commit: `d33028b117c5036e50ff4e5535d7e806931b7ec6`.
- Il run Android sul commit precedente `c4ae59b...` ha completato `expo-check` con SUCCESS, ma il job `android-release` è stato cancellato durante il setup Node prima della build; log: errore esplicito “The operation was canceled.” Non è un errore di compilazione Android e non produce un APK verificato.
- Dependency security sul commit `c4ae59b...`: SUCCESS.
- Cross-platform sul medesimo commit: pending al momento dell'ultimo controllo, senza job esposti.
- Il commit `d33028b...` aggiorna il workflow nativo; l'esito CI associato va ancora verificato. Non dichiarare risolta la build Android finché non termina con SUCCESS e non viene prodotto l'artifact.
