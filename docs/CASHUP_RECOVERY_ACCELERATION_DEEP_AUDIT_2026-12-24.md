# CASHUP — checkpoint di recupero esteso, inventario fonti e sincronizzazione rami
**Data:** 24 dicembre 2026  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Head verificato:** `8efd6155d5faa2ff47fbb5fe486d40ebdf378c63`  
**PR principale:** #32, open, draft, non merged; head identico al branch.

## 1. Nuova istruzione del fondatore
Il fondatore richiede di accelerare sensibilmente il recupero e il completamento dell'intero ecosistema; aggiornare ogni area e salvare nel progetto ogni passaggio, nuova idea, decisione e modifica, senza perdere la cronologia. Questa richiesta rinnova la regola di change capture permanente e la priorità di completamento accelerato già registrate. La richiesta non autorizza spese, provider, contratti, contatti commerciali, merge, deploy produzione o modifiche Supabase live.

## 2. Inventario GitHub verificato sul commit
L'albero ricorsivo GitHub del commit `8efd6155d5faa2ff47fbb5fe486d40ebdf378c63` restituisce **642 oggetti, non troncati**. Conteggi per area: docs 192, ecosystem 136, scripts 127, games 61, supabase 42, oltre a root, security, plugins, autocare, localpost, reputai, agents, governance e asset. Estensioni: 196 Markdown, 131 JSON, 120 CJS, 71 HTML, 28 SQL, 21 JS, 13 TS, 9 MJS, 5 YAML, 3 Kotlin e altri file.
Il branch `main` al commit `6da2bb95e02e9672db23509475d2f611666fe3d2` contiene 78 oggetti. Compare API: branch integrazione 2.137 commit ahead e 2 commit behind main; il confronto segnala 300 file nel diff sintetico. **Non effettuare sincronizzazione automatica**: i due commit mancanti da main devono essere ispezionati e riconciliati prima di aggiornare il branch. PR #32 punta allo stesso head del branch e resta draft.

## 3. PR e issue: inventario dello stato
La scansione GitHub ha trovato 20 PR aperte e 26 issue aperte al momento della lettura.
PR aperte includono #32 integrazione principale, #29 archivio master, #28 commerce/ecosistema, #27 catalogo giochi, #26 e #19 CI/dipendenze, #25 diagnostica pedometro, #18 sicurezza dipendenze, #16 audit progetto/sicurezza, #15 wallet/game progress, #13 diagnosi Steps, #12 release gates, #11 diagnosi Health Connect, #10 lancio internazionale, #8 privacy inventory, #7/#6 iOS simulator, #5 wallet history, #3 Steps nativo e #1 BRAIN.
Issue aperte includono #40 LocalPost AI, #39/#38 AutoCare AI, #37 ReputaAI, #36 completamento ecosistema, #35 software/licensing, #34 Arcadify, #33 riconciliazione catalogo giochi, #32 integrazione, #31 pedometro Xiaomi, #30 release gates, #29 archivio, #28 commerce, #27 catalogo, #26 CI, #25 hardware pedometer, #19/#18 dipendenze, #16 audit, #15 wallet/progress, #13 Steps diagnostics, #12 release gates, #11 Health Connect, #10 international playbook, #8 privacy, #7/#6 iOS, #5 wallet, #3 native Steps, #1 BRAIN. I conteggi sono snapshot e vanno rinnovati prima di ogni chiusura.
Il repository contiene numerosi rami funzionali indipendenti (native Steps, wallet/game progress, iOS simulator, dependency security, diagnostics, docs e feature games). La loro esistenza non prova che siano già integrati in PR #32 o in main.

## 4. Documenti principali effettivamente aperti e letti in questa tranche
- `CASHUP_RECOVERY_INDEX.md` — punto d'ingresso, registri canonici, protocolli di continuità, indici di fonti.
- `CASHUP_MASTER_RECOVERY_INCEPTION_TO_2026-12-24.md` — cronologia dall'inizio, divisioni, modello economico, proprietà, baseline tecnica, conflitti e fonti primarie; dichiara che non è trascrizione parola per parola delle chat.
- `CASHUP_MASTER_ARCHIVE_RECOVERY_2026-12-24.md` — archivio cumulativo e appendici A–U, inclusi asset storici, app, backend, cataloghi, CI, Supabase e 84 moduli.
- `CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md` — 1.184 righe e circa 85 KB, specifica master con 25 verticali principali, divisioni, funzioni, business model, cataloghi e appendici.
- `CASHUP_DEEP_ECOSYSTEM_DOSSIER_2026-12-24.md` — 1.832 righe e circa 254 KB, dossier approfondito, matrice 33 divisioni, 84 moduli, cataloghi, roadmap, IP, ricavi, CI e limiti.
- `CASHUP_CUMULATIVE_ECOSYSTEM_AUDIT_2026-12-24.md` — audit cumulativo, 5.000 opportunità, moduli/divisioni, CI, gap e limiti.
- `CASHUP_FULL_ECOSYSTEM_COMPLETION_PROGRAM_2026-12-24.md` — programma in 15 filoni, criteri di completamento e gate.
- `CASHUP_HISTORICAL_PR_RECONCILIATION_2026-12-24.md` — riconciliazione PR storiche, sovrapposizioni e gap specifici.
- `CASHUP_FOUNDER_APPROVAL_PROVENANCE_2026-12-24.md` — approvazioni esplicite e confini delle autorizzazioni.
- `CASHUP_SUPABASE_LIVE_AUDIT_2026-12-24.md` — audit read-only dello stato live e dei blocchi.
- `CASHUP-GAMES-DECISIONS-2026-12-24.md` — registro decisioni giochi (il riferimento con underscore `CASHUP_GAMES_DECISIONS_2026-12-24.md` restituisce 404: è un errore di nome/percorso, non assenza del documento).
- `CASHUP_LIBRARY_INVENTORY_2026-12-24.md` — inventario dei 102 file della Library e limiti di analisi.
Il riferimento underscore `CASHUP_GAMES_DECISIONS_2026-12-24.md` restituisce 404; il documento effettivamente presente è `CASHUP-GAMES-DECISIONS-2026-12-24.md` (con trattini). L'indice e i link interni devono usare il percorso effettivo.

## 5. Correzioni e conflitti da mantenere visibili
### 5.1 Giochi
La provenienza primaria registrata nel master recovery: catalogo principale **oltre 25 milioni** (non esiste una soglia di lancio numerica primaria recuperata); **20.000 mini-giochi** separati dal catalogo principale. 20 milioni al lancio e 6,5 milioni mini erano ricostruzioni precedenti dell'assistente, non decisioni primarie dell'utente, e sono ritirati dalla policy attiva. Non contare varianti procedurali, livelli, mappe, skin o seed come giochi completi. Il codice/policy/validator e issue #33 richiedono comunque allineamento e chiusura.
### 5.2 Moduli e divisioni
Master e crosswalk riportano 33 divisioni economiche e 84 moduli; un audit del branch segnala 84 ID coerenti tra registry/spec/API, ma readiness diverse: registry 1 active/10 beta/73 planned; specs 1 active/2 beta/81 planned. 420 workspace definitions non equivalgono a 420 prodotti operativi; API domain models sono contratti, non API distribuite. Otto desk hanno discrepanze di stato beta/planned e percorsi HTML da verificare.
### 5.3 Cataloghi opportunità
I totali 7.230 sono record-occurrence da registri eterogenei, non opportunità uniche verificate. Deduplicazione semantica e validazione della domanda/mercato non concluse.
### 5.4 Supabase e sicurezza
Audit live registrato nel master: progetto ACTIVE_HEALTHY, 16 migrations, 4 Edge Functions attive, 20 tabelle applicative RLS (16 FORCE RLS, 4 senza FORCE), 550 agenti planned e zero attivi/testing/tasks/approvals, 0 ledger e 0 commissioni. Account deletion assente; RPC game progress assente; sei FK BRAIN ON DELETE NO ACTION; warning Auth/SECURITY DEFINER. Nessuna modifica live eseguita.
### 5.5 App e release
CI sul nuovo head è appena ripartita/ancora in corso: android-release cancelled, expo-check cancelled, audit/product-workspaces/Cloudflare Pages in progress. Non ereditare i successi di commit precedenti. Nessuna certificazione di release Android fisica, iOS/TestFlight o produzione è dimostrata da questo snapshot.

## 6. Accelerazione — ordine di esecuzione obbligatorio
1. Ispezionare i due commit mancanti da main e aggiornare la riconciliazione PR/branch senza merge.
2. Generare matrice dei 84 moduli × 33 divisioni: requisiti, file reali, dipendenze, test, maturità, rischio, costo, stato live e prova.
3. Leggere tutti i 192 documenti docs e confrontare indice/master/dossier/registri; identificare duplicati, contraddizioni e fonti non indicizzate.
4. Ispezionare tutti i 136 JSON/registri ecosystem e i 61 file games; generare conteggi riproducibili e test.
5. Ispezionare i 127 script, 28 SQL, 42 file supabase e 4 funzioni live; mappare ogni migration/function al deployment reale.
6. Riconciliare le 20 PR aperte, le 26 issue aperte e tutti i rami; nessun cherry-pick o merge cieco.
7. Eseguire CI completa sullo stesso head stabile; poi QA manuale/dispositivo e release gates.
8. Consolidare cataloghi opportunità/prodotti con deduplica semantica e validazione commerciale; non dichiarare ricavi o partner acquisiti.
9. Per ogni tranche, aggiornare changelog append-only, indice, master recovery e issue pertinenti con commit e prove.

## 7. Criterio di completamento
Il recupero documentale è completo solo quando tutte le fonti effettivamente accessibili sono inventariate e lette o esplicitamente classificate come non leggibili, ogni requisito è mappato, ogni decisione ha provenienza e stato, ogni conflitto è risolto o esplicitamente marcato, e ogni file/ramo/PR/issue rilevante è riconciliato. Il completamento del software, QA e readiness di lancio è un criterio separato. Non dichiarare conclusione assoluta sulla base di questo checkpoint.


## Rettifica provenienza e percorsi — 24/12/2026, verifica successiva
- Il documento decisionale giochi esiste nel branch al percorso `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md`; il precedente 404 era dovuto al tentativo di lettura senza prefisso `docs/`. Il riferimento nell'indice è corretto.
- Riletta la policy giochi: catalogo principale oltre 25.000.000 giochi completi distinti, nessuna soglia numerica primaria recuperata per il lancio; 20.000 mini-giochi come sezione separata. Il registro decisioni conferma 16 prototipi arcade, 4 prototipi mini-game e zero titoli release-verified per entrambe le categorie.
- Rilevata una contraddizione residua in `games/catalog-index.json`: le note descrittive riportavano ancora 20.000.000 giochi principali completi al lancio e un target di 20.000 mini-giochi completi al lancio come se fossero conteggi verificati. Le note sono state corrette per distinguere target, contenuti indicizzati e readiness; i campi strutturati di lancio restano null dove non esiste una decisione numerica primaria.
- Il campo `currentPlayableCount: 0` del catalogo mini è mantenuto distinto da `currentPlayablePrototypeCount: 4`: i quattro prototipi non equivalgono a mini-giochi completi/release-verified.
- La fotografia precedente di 642 oggetti e 2.137 commit ahead era riferita a un head più vecchio; il compare rinnovato riporta 2.151 ahead e 2 behind. PR #32 resta open/draft/non-merged allo snapshot aggiornato.
- Limite: questa rettifica non certifica l'intero catalogo, né il completamento software/QA/release.


## 8. Specifiche moduli e workspace — tranche successiva
- Verificati 84 registry entries, 84 specifications e 84 mapping economici. Le specifiche contengono 420 workspace definitions (5 per modulo), non 420 prodotti operativi.
- Status registry: 1 active, 10 beta, 73 planned. Readiness spec: 1 active, 2 beta, 81 planned. Otto moduli differiscono: registry beta / spec planned (security continuity, international compliance, notice appeals, anti-fraud reward protection, monetization control center, revenue settlement reconciliation, pricing unit economics, financial commerce reconciliation). Non uniformare senza definizione dei due campi.
- `ecosystem/workspace.html` usa Supabase Auth, prova a leggere `cashup_module_records` e `cashup_module_record_versions`, e ricade su localStorage se cloud tables non disponibili. Le migrazioni branch 20261215030000–20261221100000 creano registry/records/versioning/import, ma l'audit live del 19:28 UTC non le trova in migration history. Cloud sync non va dichiarata live.
- Label step del workflow product-workspaces aggiornata dai vecchi target 25M/20M/6.5M ai target correnti più di 25M / nessun gate numerico principale / 20K mini separati.
- Dettagli in `CASHUP_MODULE_SPECIFICATION_AND_WORKSPACE_AUDIT_2026-12-24.md`.


## Crosswalk 84 moduli × 33 divisioni — verifica strutturale aggiuntiva
- Lettura e parsing JSON di `ecosystem/modules.json`, `ecosystem/module-specifications.json`, `ecosystem/module-economic-traceability.json`, `ecosystem/cost-funding-matrix.json` e `ecosystem/division-monetization-map.json`.
- Il registro contiene 84 moduli: 1 active, 10 beta, 73 planned. Le specifiche contengono 84 moduli: 1 active, 2 beta, 81 planned. Quindi **8 moduli hanno stato discordante** tra registro e specifiche: `security-continuity-desk`, `international-compliance-readiness`, `notice-appeals-desk`, `anti-fraud-reward-protection`, `monetization-control-center`, `revenue-settlement-reconciliation`, `pricing-unit-economics`, `financial-commerce-reconciliation` (registry beta / specification planned).
- La traceability contiene 84 mapping, ma copre soltanto 27 delle 33 divisioni. Restano senza mapping: division-05 Mini-games — separate catalogue; division-06 Arcade, tournaments & Competition Network; division-23 Education & skills; division-25 Machines & Mobility World; division-27 Electric Motors & Powertrain; division-32 Universal customization & creator workshop. Non significa che le divisioni non siano state progettate: significa che il crosswalk non le collega ancora a moduli.
- La matrice economica contiene 33 divisioni; il registro monetization contiene 26 aree/prodotti, con identificatori di dominio (Market, Luxury, Live, Deals, Seller, Arcade/Games, ecc.), non una chiave division-* direttamente intercambiabile. Non dedurre copertura uno-a-uno senza crosswalk esplicito.
- Le 420 workspace definitions e i campi generici delle specifiche descrivono scaffold/domain workflows, non 420 prodotti operativi né API distribuite.
- Questa tranche è una verifica strutturale e di coerenza dei registri; non prova che ogni modulo sia implementato, testato o distribuibile. Le otto discrepanze e le sei divisioni senza mapping restano aperte e richiedono decisione tecnica/documentale.


## Release-readiness e prove operative — controllo sorgenti e gate
- `README.md` conferma che la PWA pubblica e il branch di feature sono separati; le modifiche branch non sono live fino a review, merge e deploy. L'account email/profile è la parte web/backend più chiaramente verificata; non descrive l'intero ecosistema come operativo.
- Android Steps nel branch usa modulo Kotlin `Sensor.TYPE_STEP_COUNTER` e servizio foreground avviato dall'utente; il force-stop interrompe il servizio, il riavvio del dispositivo non riavvia automaticamente il tracciamento e le policy Xiaomi possono limitarne la continuità. Il test fisico registrato sul Poco M7 4G ha contato 38 passi per 20 passi reali (+90%): test fallito, premi/points spendibili devono restare disattivati.
- La documentazione di lancio 21/12 conteneva numeri di giochi al lancio e mini-giochi successivamente smentiti dalla provenienza primaria. È stato aggiunto un addendum di supersessione senza cancellare la tabella storica.
- `docs/ACCOUNT-DELETION-RELEASE-GATE.md`: implementazione sorgente sul branch, ma attivazione produzione non approvata/completata; retention di Storage/dati, FK live, secrets, privacy terms e test con account disposable ancora richiesti. Audit Supabase live segnala assenza della funzione di cancellazione e FK BRAIN ON DELETE NO ACTION: non confondere codice branch con funzione live.
- Audit Supabase read-only: 20 tabelle applicative con RLS, 16 FORCE RLS e 4 senza FORCE; 16 migrations registrate; 4 Edge Functions attive; RPC cloud game progress non presente live; account-delete function assente; 0 ledger e 0 commissioni. Non è un sistema di pagamenti/premi completo.
- Workflow product-workspaces nel branch ora descrive correttamente il target giochi aggiornato; una run CI osservata espone ancora un'etichetta step storica (20M/6.5M), quindi la run non prova che la versione aggiornata del workflow sia stata eseguita. La run Android ha android-release CANCELLED; la run cross-platform è CANCELLED; expo-check e dependency audit sono SUCCESS, product-workspaces SUCCESS. Serve una nuova run sul commit corrente prima di dichiarare i gate CI superati.
- Nessuna prova in questa tranche di APK release verificato/installato sul Poco M7, IPA firmato/TestFlight, deploy aggiornato, account deletion live, checkout sandbox end-to-end o test di denaro reale.


## Riconciliazione dei due commit mancanti da main — ispezione puntuale
- Compare aggiornato: branch integrazione 2.158 commit ahead e 2 commit behind rispetto a `main`; base main `6da2bb95e02e9672db23509475d2f611666fe3d2`, merge base `f8db66df7b75e476e1dda4ea5364822eb063288b`.
- I due commit mancanti sul branch sono stati identificati nella storia main: `75e366361ec6b5096a90b1508717102fadbd5a16` (“Fix Reflex Arena script newline syntax”) aggiunge `games/mini-games/reflex-arena.html`; `6da2bb95e02e9672db23509475d2f611666fe3d2` (“Restore main branch: remove unintended branch-only Reflex Arena file”) elimina lo stesso file.
- Verifica contenuti: il file esiste nel branch di integrazione (blob `8003ef4878fc7cd6a2508c4e1337b251b9614f5e`, 4.906 byte) e non esiste in `main` (404). Il delta netto dei due commit è quindi la rimozione di Reflex Arena da main. La PR #32, se integrata senza riconciliazione, reintrodurrebbe il file; non è un conflitto da risolvere automaticamente.
- Il registro mini-giochi del branch conta quattro prototipi (Memory Grid, Reflex Arena, Number Sprint, Brick Orbit), mentre main non contiene Reflex Arena. La scelta di prodotto va mantenuta visibile; non eliminare o reintrodurre il gioco in main senza revisione esplicita del diff e approvazione del percorso di integrazione.
- Nessun cherry-pick, merge o modifica a main eseguiti.
