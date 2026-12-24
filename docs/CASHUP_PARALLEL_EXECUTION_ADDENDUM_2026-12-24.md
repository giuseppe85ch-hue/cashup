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
