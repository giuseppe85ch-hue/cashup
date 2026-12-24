# CASHUP — registro append-only dei passaggi e delle decisioni
Non modificare le voci precedenti. Ogni aggiornamento aggiunge una nuova voce con fonti, stato e commit.

## 2026-12-24 — CASHUP-20261224-001
- **Origine:** richiesta esplicita dell'utente in conversazione.
- **Testo fedele:** l'utente chiede di salvare e aggiornare sempre ogni passaggio e ogni nuova idea nel progetto ed ecosistema CASHUP, mantenendo tutto disponibile e senza perdere nulla.
- **Tipo:** vincolo operativo / richiesta di conservazione.
- **Stato:** captured; protocollo implementato in `docs/CASHUP_CHANGE_CAPTURE_PROTOCOL.md`.
- **Esito persistito:** indice Library, crosswalk tassonomico, protocollo append-only e registro master creati/aggiornati.

## 2026-12-24 — CASHUP-20261224-002
- **Origine:** recupero di conversazione storica del 21/12/2026, 23:34 UTC.
- **Testo fedele:** catalogo giochi principale «più di 25 milioni»; «25 milioni non lo consideriamo più».
- **Tipo:** decisione quantitativa utente.
- **Stato:** approved_current.
- **Effetto:** target principale superiore a 25.000.000; totale esatto e tetto superiore non specificati; nessuna soglia numerica primaria per giochi principali al lancio recuperata.
- **Rettifica:** i valori 20.000.000 di giochi principali al lancio e 6.500.000 mini-giochi erano riepiloghi dell'assistente, non decisioni numeriche dell'utente; ritirati dalla policy attiva.

## 2026-12-24 — CASHUP-20261224-003
- **Origine:** memoria di conversazioni recenti e registro progetto.
- **Testo fedele:** 20.000 mini-giochi in una sezione separata, non conteggiati nel catalogo principale.
- **Tipo:** requisito quantitativo utente.
- **Stato:** approved_current.
- **Effetto:** 20.000 mini-giochi richiesti; tutti quelli inclusi nel lancio devono essere completi e QA approvati. Stato attuale: 20.000 concept, 4 prototipi, 0 release-verified.

## 2026-12-24 — CASHUP-20261224-004
- **Origine:** audit dei pacchetti Library.
- **Tipo:** evidenza tecnica / riconciliazione asset.
- **Stato:** documented_partial.
- **Esito:** letti pacchetti iniziali web, Android WebView, Expo mobile v1/v2, backend starter, piano lancio globale e workbook economico; identificati mismatch wallet/schema, Steps non collegato nei vecchi scaffold, modello XLSX con premi ipotetici al 40% non approvato e differenze fra demo e stato live.


## 2026-12-24 — CASHUP-20261224-005
- **Origine:** recupero conversazioni storiche e confronto con audit Supabase live.
- **Tipo:** registro provenienza approvazioni e rettifica stato tecnico.
- **Esito:** create `CASHUP_FOUNDER_APPROVAL_PROVENANCE_2026-12-24.md` e addendum audit asset; distinte le approvazioni specifiche (Profumi, Pay, globalizzazione, AutoCare AI) dal «Procedi» generale e dalle proposte dell'assistente.
- **Stato Supabase:** 4 Edge Functions risultano live nell'audit 24/12; vecchia scheda 19/11 senza Edge Functions è storica. MFA TOTP account e backup/restore restano non certificati.


## 2026-12-24 — CASHUP-20261224-005
- **Origine:** audit diretto dei JSON nel branch e dei dieci shard per catalogo.
- **Tipo:** evidenza di struttura e conteggi, non approvazione commerciale.
- **Risultato:** 33 divisioni economiche; 26 voci monetization; 84 moduli (1 active, 10 beta, 73 planned); 84 mapping modulo→divisione, tutti unici e validi; 7 divisioni senza modulo assegnato: division-05, 06, 23, 25, 27, 28, 32.
- **Opportunità:** 5.000 + 500 + 500 + 1.230 = 7.230 record-occurrence. Non dichiarare 7.230 opportunità uniche; deduplicazione semantica ancora da svolgere.
- **File persistito:** `docs/CASHUP_DIVISION_MONETIZATION_CROSSWALK_AUDIT_2026-12-24.md`; dettagli quantitativi aggiunti all'audit portfolio.
- **Stato:** documented; source records preserved; no partner activation or spend.


## 2026-12-24 — CASHUP-20261224-006
- **Origine:** verifica read-only ripetuta sul progetto Supabase live alle 19:28 UTC.
- **Tipo:** evidenza tecnica live.
- **Risultato:** progetto ACTIVE_HEALTHY PostgreSQL 17.12; 20 tabelle applicative RLS, 16 FORCE RLS e 4 senza FORCE; 16 migrations; 4 Edge Functions ACTIVE; 550 agenti planned, 0 active/testing/task/approval; 1 progress gioco, 0 progressi contenuto, 0 ledger, 0 commissioni.
- **Bloccanti:** RPC `cashup_save_game_progress` assente live; account-delete function assente; 6 FK BRAIN ON DELETE NO ACTION; warnings Auth/SECURITY DEFINER.
- **Sicurezza operativa:** nessuna migrazione, DDL, DML, deploy, modifica RLS/Auth o spesa eseguita.
- **File aggiornati:** `CASHUP_SUPABASE_LIVE_AUDIT_2026-12-24.md` e Master Ledger.
