# CASHUP — checkpoint di recupero integrale e riconciliazione fonti
**Data:** 25 dicembre 2026  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Tipo:** checkpoint incrementale append-only; non è attestazione di completamento assoluto.

## 1. Richiesta del fondatore registrata
Il fondatore richiede di ripetere in modo estremamente approfondito il recupero dell'intero progetto ed ecosistema CASHUP, proseguire e accelerare lo sviluppo, conservare ogni passaggio e nuova idea nel progetto, mantenere la storia senza perdite e dichiarare «È concluso» soltanto quando il recupero e il completamento globale siano realmente verificati. La richiesta non autorizza spese, upgrade, contratti, attivazioni di provider, migrazioni live, deploy di produzione, merge in main o trasferimenti finanziari.

## 2. Fonti effettivamente consultate in questa tranche
### Repository GitHub
Repository `giuseppe85ch-hue/cashup`, branch di lavoro sopra indicato. Riletti direttamente:
- `docs/CASHUP_RECOVERY_MASTER_LEDGER_2026-12-24.md`
- `docs/CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md`
- `docs/CASHUP_RECOVERY_INDEX.md`
- `docs/CASHUP_CHANGELOG_APPEND_ONLY.md`
- `docs/CASHUP_CROSSWALK_VALIDATION_2026-12-25.md`
- `ecosystem/commercial-crosswalk-candidates-2026-12-25.json`
- `ecosystem/transversal-commercial-gaps-2026-12-25.json`

Confermati nel branch i file master e i crosswalk; i controlli strutturali equivalenti riportati nel report del 25/12 sono stati superati, ma non costituiscono esecuzione CI dello script né verifica funzionale.

### GitHub / CI
- Il commit `7ff3e38a8a1c1b41fc38e3a5a3fba322c4a9a63b` esiste ed è intitolato `Index crosswalk validation evidence`; il suo diff aggiorna il recovery index per registrare il controllo crosswalk.
- La richiesta dei workflow associati a quel commit per evento push ha restituito zero run; il combined status non ha restituito status checks. Quindi non è possibile dichiarare CI verde o test CI eseguiti su quel commit.
- È stato letto l'elenco dei file modificati nella PR #32: la PR comprende una superficie ampia di codice, workflow, cataloghi, script, funzioni Supabase, migrazioni e documenti. L'elenco non è una revisione contenutistica di ogni file.
- La ricerca branch ha confermato il branch di integrazione; non è stata ottenuta in questa tranche una nuova attestazione completa di head/mergeability/CI della PR. Il precedente stato registrato è PR #32 open, draft, non merged. Va ricontrollato prima di ogni operazione.

### Library
È stata eseguita una ricerca semantica nella Library con più query su registri master, giochi, opportunità, Android, Supabase e documenti tecnici. Sono emersi, tra gli altri:
- `CASHUP_scheda_stato_tecnico_2026-11-19.txt`
- `CASHUP_piano_economico.xlsx`
- `index.html`, `index(1).html`, `index(3).html`, `index(4).html`
- `ISTRUZIONI_CASHUP_ANDROID.txt` e `ISTRUZIONI_CASHUP_ANDROID(1).txt`
- `package.json` Android/Expo
- guide e materiali di identità visiva CASHUP.

La ricerca semantica non equivale a revisione completa di tutti i file Library. Il precedente inventario del progetto registra 102 elementi totali nella Library e una classificazione di 53 artefatti CASHUP; il confronto contenutistico file-per-file rimane da completare. La scheda tecnica 19/11 è una fotografia storica e non deve prevalere sugli audit live successivi.

## 3. Evidenze e discrepanze da preservare
### Stato prodotto / sito
Il codice HTML recuperato mostra pagine Home, Steps, Ricompense, Wallet e Profilo. Le schermate più recenti includono Supabase Auth e salvataggio del profilo su `public.profiles`; la stessa UI dichiara che passi, premi e pagamenti non sono ancora attivi. Le schermate storiche più vecchie usano dati demo/localStorage. Non confondere prototipo web/PWA, account e profilo con il prodotto completo. URL pubblicato registrato: https://cashup-859.pages.dev/.

### Android / iOS
I materiali Library Android Expo indicano login/registrazione e profilo collegati, ma Steps Health Connect non integrato/verificato e premi/wallet/pagamenti dimostrativi; un documento storico dichiara APK non compilato/testato in quel momento. Altri checkpoint più recenti riportano APK/TWA installato e avviabile: sono artefatti diversi e non dimostrano una release Android nativa completa. Il contapassi fisico ha un fallimento documentato (+90%, 20 passi reali conteggiati come 38); occorrono test ripetibili su dispositivi e antifrode prima dei premi. iOS signed build/HealthKit e distribuzione OEM/Huawei non risultano certificati in questa verifica.

### Supabase / BRAIN
La scheda 19/11 registra 550 profili agente come specifiche pianificate, non agenti attivi, e nessuna Edge Function allora installata. Audit successivi del 24/12 registrano invece 4 Edge Functions live e 20 tabelle applicative; prevalgono le verifiche successive per lo stato temporale più recente. Restano da certificare migrazioni branch-only vs live, RPC di progressi giochi, cancellazione account, RLS/FORCE RLS, backup/restore e MFA effettiva. Le 550 schede agenti non sono 550 agenti operativi. Mantenere autonomia disattivata, stop di emergenza, spesa automatica massima zero e approvazione umana per azioni finanziarie/ad alto rischio.

### Catalogo giochi
La decisione attiva recuperata è catalogo principale oltre 25.000.000, senza gate numerico primario per il lancio recuperato; 20.000 mini-giochi separati. I numeri sono obiettivi/concept e non giochi finiti. Stato riportato dai registri: 16 prototipi arcade e 4 prototipi mini, zero release-verified. Ogni gioco deve essere completo, originale, giocabile e QA approvato; sviluppo IP interno CASHUP. Conservare categorie, famiglie e richieste storiche senza trattare generatori, cataloghi o varianti come giochi completati.

### Ecosistema commerciale e opportunità
Registri precedenti: 33 divisioni economiche, 84 moduli, 26 voci commerciali/monetization. Il crosswalk del 25/12 è candidato, non convalida funzionale. Il file gaps mantiene 8 divisioni trasversali senza corrispondenza commerciale diretta. Il portfolio registra 5.000 opportunità profit, 500 ad/affiliate e 500 operazioni dettagliate come backlog; i conteggi non sono ricavi, partnership, prodotti realizzati o opportunità di mercato convalidate. Deduplicazione semantica e verifica commerciale restano aperte.

### Modello economico e governance
Conservare il vincolo: premi/cashback solo con fondi partner o ricavi effettivamente disponibili; niente esborsi CASHUP non finanziati; affiliate senza logistica gestita da CASHUP ove previsto; niente costi ricorrenti/upgrade non approvati. Conservare l'ultima ripartizione approvata degli utili distribuibili dopo costi, imposte e riserve: 30% compenso fondatore, 25% sviluppo/reinvestimento, 20% riserva, 15% marketing/acquisizione, 10% innovazione/tecnologia. Non applicare tale percentuale al fatturato.

### IP e prodotti specifici
Preservare aste e Auctions, CASHUP ARCADE e sviluppo giochi interno, CASHUP MOTOR e discipline racing, AutoCare AI, profumi/fragrance, CASHUP PAY, Seller/commerce, LocalPost/ReputaAI, AI/Brain, creator/media, travel, food, home, jobs, kids, social, sport, fishing, SIM/connectivity e tutte le altre divisioni storiche. Le approvazioni specifiche non si estendono automaticamente a spese, provider, contratti o pubblicazione commerciale.

## 4. Stato del lavoro in questa tranche
- Recuperati nuovamente i documenti master e l'indice di continuità dal branch.
- Riconfermata l'esistenza dei crosswalk e la loro natura candidata.
- Riletti artefatti Library tecnici e storici, identificando differenze tra versioni demo, PWA e scaffold Android.
- Registrato il fatto che sul commit 7ff3e38 non risultano workflow push né status checks restituiti.
- Nessun codice prodotto live modificato; nessun deploy, merge, migration live, provider, spesa o contratto eseguito.

## 5. Attività residue obbligatorie prima della chiusura assoluta
1. Riconciliare tutte le fonti storiche di conversazione recuperabili con registro decisioni, senza sovrascrivere versioni.
2. Completare confronto file-per-file dei 102 elementi Library CASHUP pertinenti e riconciliare duplicati/versioni/pacchetti.
3. Audit completo dei file del repository e dei diff PR #32; aggiornare head, base, divergenza, review, issue e CI correnti.
4. Verificare esecuzione effettiva di tutti i test pertinenti e correggere fallimenti; distinguere static/unit/integration/device/live.
5. Concludere mapping feature-level dei 84 moduli e 33 divisioni; risolvere 8 gaps candidati e discrepanze tra registry/spec.
6. Deduplicare e valutare commercialmente le opportunità, senza chiamare prospect/record un partner o un ricavo.
7. Portare ogni prodotto a specifica, implementazione, sicurezza, QA, costi, privacy, localizzazione, accessibilità e release evidence.
8. Certificare Steps su dispositivi reali, Android/iOS builds e distribuzione; completare test anti-frode.
9. Riconciliare schema/migrazioni Supabase branch vs live, RPC, RLS, Edge Functions, account deletion, backup/restore e sicurezza.
10. Implementare e collaudare wallet, ledger, checkout, provider, refunds, settlement, reward funding e controlli finanziari prima di attivare denaro reale.
11. Completare legal/IP, marchi, contratti, privacy, fiscalità, compliance internazionale, sicurezza minori e moderazione.
12. Verificare ogni divisione e prodotto in ambiente reale, con prove, run e approvazioni richieste; soltanto allora valutare il lancio completo.

## 6. Regola di chiusura
Il recupero documentale, la specifica dell'ecosistema, l'implementazione software, la verifica live e la release sono fasi distinte. La dicitura «È concluso» è consentita soltanto dopo chiusura documentata di tutte le attività pertinenti, con prove e riferimenti verificabili. Questo checkpoint non dichiara completato il recupero globale né il progetto.


## 7. Continuazione verificata — 25 dicembre 2026

### 7.1 Nuovi audit e dati recuperati
- `CASHUP_MODULE_REGISTRY_SPEC_RECONCILIATION_2026-12-25.md`: 84 ID registry/spec allineati; 8 differenze status/readiness e route documentate senza correzioni arbitrarie.
- `CASHUP_BUSINESS_ENGINE_AND_GAME_CATALOG_DEEP_AUDIT_2026-12-25.md`: 33 divisioni economiche, 26 superfici commerciali, 84 moduli tracciati, 34 link candidati, 8 divisioni trasversali; 7.230 record-occurrence non uniche.
- `CASHUP_GAME_CATEGORY_DISTRIBUTION_AUDIT_2026-12-25.json`: tutti i 19 shard letti, 20.000 record e 20.000 ID univoci; 171 etichette raw, 63 mancanti dall'indice, 8 planned usate, 37 count discordanti, 892 categorie non usate; conteggio indice 10K vs 20K effettivi.
- `CASHUP_SUPABASE_LIVE_AND_SOURCE_RECONCILIATION_2026-12-25.md`: fotografia database live, migration drift, Edge Functions, BRAIN, security advisors, account deletion e funzioni assenti.
- `CASHUP_SUPABASE_LIVE_SCHEMA_SNAPSHOT_2026-12-25.json`: snapshot read-only di 20 tabelle, 9 funzioni e 5 trigger, senza righe utente.
- `CASHUP_HISTORICAL_LIBRARY_ARCHIVES_AND_EARLY_DECISIONS_2026-12-25.md`: ispezionati tutti i 15 ZIP Library; due SQL starter e documenti storici conservati, nessuna delle 16 migrazioni live recuperata.
- Changelog append-only aggiornato con eventi CASHUP-20261225-004…011.

### 7.2 Recupero e correzioni sorgenti
- Ripristinati nel repository i sorgenti esatti delle tre Edge Functions BRAIN live (planner v3, status v4, AI review v2); non erano tracciati. Nessun deploy.
- Corretto il parser Bearer della funzione account-delete (escape `\\s` letterale → `\s` whitespace) e aggiunta asserzione test.
- Allineato `supabase/config.toml`: JWT disabilitato solo per webhook HMAC/timestamp e scheduler secret-authenticated; aggiornato test webhook e test reservation-expiry.
- Corretto il titolo di uno step CI che citava soglie storiche 20M/6,5M non più normative.

### 7.3 Supabase live — fatti e limiti
- 19 tabelle public con RLS 19/19, FORCE RLS 15/19; una tabella private BRAIN aggiuntiva con 550 specifiche.
- 4 Edge Functions attive; 550 agenti BRAIN tutti planned; autonomia false, emergency stop true, max spend €0.
- 16 migrazioni live (19/11–14/12) non coincidono con le 17 migrazioni nel branch (15/12–22/12); nessuna versione coincide. La Library non contiene il SQL originale né un dump completo.
- Account deletion non deployata e 6 FK BRAIN live con NO ACTION; RPC atomica game progress assente dal live; tabelle commerce/trust/financial non presenti nel live.
- Webhook rewarded ads live v1 non applica la timestamp/replay window presente nel sorgente repository. Nessun deploy.
- Nessuna DDL, migration apply, deploy, spesa o provider attivati.

### 7.4 CI verificata dopo la correzione
- Product workspace checks: SUCCESS sul commit `265eaa3b95cc2f57f726098275c568b64289fc8e`.
- Dependency security verification: SUCCESS su `265eaa3...` e `5bc90fe2f0d892e87459f49e1745c08a1b29f3d2`.
- Web/PWA validation sul commit `5bc90fe...`: tutti i 115 step risultano completati con SUCCESS, inclusi test webhook HMAC, account deletion security contract, cataloghi, moduli, commerce, globalizzazione e JavaScript.
- PostgreSQL tests sullo stesso run: financial ledger, account deletion migration, game progress owner isolation/RPC, trust reports, shared commerce e orders/returns/settlements: SUCCESS.
- Tile game undo regression: SUCCESS.
- Un run precedente aveva fallito sul vecchio test che vietava la configurazione JWT=false per il webhook; asserzione aggiornata e il test reservation expiry è passato nel run successivo.
- Build iOS/native: job cancellato/riavviato in coda; non dichiarare release Android/iOS certificata. CI complessiva non viene dichiarata verde finché tutti i job finali non terminano sullo stesso head.

### 7.5 Stato GitHub al checkpoint
- Branch: `integration/cashup-main-sync-2026-12-24`.
- Head: `1555b5bc0a4c4ae8a95a48e87e766832f96c8179`.
- Tree: 677 entry, non troncato.
- PR #32: OPEN, DRAFT, NOT MERGED; 2.300 commit, 585 file cambiati.
- Nessuna modifica a main.

### 7.6 Prossimi lavori concreti
1. Canonicalizzare le 171 etichette gioco in categorie/alias con mapping verificato, aggiornare i count e aggiungere un test di distribuzione; non rinominare raw data.
2. Ricostruire una baseline DDL attuale e continuare la ricerca del backup storico; non applicare le 17 migrazioni finché non riconciliate.
3. Confrontare webhook live v1 e sorgente repository, preparare test di release, chiedere autorizzazione prima di deploy.
4. Completare account deletion con migrazione e test isolati; nessuna cancellazione reale.
5. Concludere la verifica CI native/iOS e dispositivo Android/iOS.
6. Proseguire la revisione patch-per-patch dei 585 file PR e dei 102 artefatti Library, evitando di equiparare inventario a revisione contenutistica.
7. Proseguire la verifica feature-level dei moduli, prodotti, divisioni, opportunità e release evidence.

Questa continuazione registra lavoro effettivo e prove. Non certifica la chiusura assoluta del recupero o dell'intero prodotto.
