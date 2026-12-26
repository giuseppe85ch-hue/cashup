# CASHUP — checkpoint di prosecuzione 24 dicembre 2026, 19:48 UTC
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Head verificato:** `842a53fdf2dff11fa769470c5ab072e0cf759fc3`  
**Tree:** 647 entries, 607 files, 40 directories, non troncato.  
**PR #32:** open, draft, non merged, head allineato al branch, 558 file cambiati, mergeable=true al momento della lettura.

## 1. Divergenza con main — rischio da non ignorare
Compare `main...branch`: stato diverged, 2.170 commit ahead, 2 behind; main head `6da2bb95e02e9672db23509475d2f611666fe3d2`, merge base `f8db66df7b75e476e1dda4ea5364822eb063288b`, 300 file nel diff sintetico.
I due commit presenti su main ma mancanti nel branch:
- `75e366361ec6b5096a90b1508717102fadbd5a16` — fix newline syntax per Reflex Arena.
- `6da2bb95e02e9672db23509475d2f611666fe3d2` — rimozione di `games/mini-games/reflex-arena.html` dal main con messaggio “Restore main branch: remove unintended branch-only Reflex Arena file”.
Nel branch il file Reflex Arena e il test statico restano presenti; il test statico è incluso nel workflow product-workspaces e quel workflow ha concluso SUCCESS su un commit successivo alla correzione della label giochi. Il gioco è un prototipo, non release-verified. Non fare merge/cherry-pick automatico: prima chiarire se il prototipo debba restare nel branch e come evitare di reintrodurre un file che main ha esplicitamente rimosso.

## 2. Moduli e workspace
- 84 registry modules; status: 1 active, 10 beta, 73 planned.
- 84 module specifications; readiness: 1 active, 2 beta, 81 planned.
- Otto differenze registry beta / spec planned, elencate in `CASHUP_MODULE_SPECIFICATION_AND_WORKSPACE_AUDIT_2026-12-24.md`.
- 420 workspace definitions (5 per modulo), non 420 app/prodotti operativi.
- Il workspace UI usa Supabase Auth, prova a leggere `cashup_module_records` e `cashup_module_record_versions`, e ricade su localStorage quando le tabelle cloud non sono disponibili.
- Le migrazioni branch che creano registry/records/versions/import sono datate 15–21 dicembre; l'audit live 19:28 UTC non le trova nella migration history. Cloud sync non va dichiarata attiva in produzione.

## 3. Cataloghi e tracciabilità
- 33 divisioni economiche; 26 aree monetization.
- 84 mapping modulo→divisione, 27 divisioni raggiunte da moduli, 6 senza modulo: 05, 06, 23, 25, 27, 32.
- Sei divisioni senza categoria monetization diretta: 01, 02, 03, 28, 30, 31.
- 7.230 record-occurrence di cataloghi opportunità, non opportunità uniche validate; deduplicazione semantica globale non completata.

## 4. CI sul head
Per il commit `842a53f...`:
- dependency security verification: in_progress.
- product workspace checks: in_progress.
- native app validation: queued.
- cross-platform checks: pending.
Sulla run precedente `de7f928...`: product workspace SUCCESS, dependency security SUCCESS; native expo-check SUCCESS ma la run successiva è stata cancellata; cross-platform ancora in corso al momento della fotografia. Non dichiarare CI verde o release-ready.

## 5. Persistenza e conservazione
- Inventario Library: 102 elementi paginati; 15 ZIP (9 contenuti unici), 7 HTML, 4 APK debug (3 contenuti unici), 32 PNG, 36 JPEG, 2 PDF, 2 XLSX, 3 TXT, 1 JSON.
- Inventario repository: snapshot 604 file sul commit `83fb62e...`; tree corrente 607 file. Delta registrato nel file inventory.
- Nessun merge, deploy, migrazione live, modifica Supabase, spesa, provider o contratto eseguito.

## 6. Prossime tranche
1. Risolvere la discrepanza Reflex Arena tra branch e main senza perdere prototipi né reintrodurre modifiche non volute.
2. Harmonizzare semantica `status` e `readiness` negli 84 moduli e aggiungere un test di coerenza.
3. Completare audit contenutistico file-by-file dei 607 file, non soltanto metadata.
4. Deduplicare semanticamente i 7.230 record, conservando tutti gli ID e i record originali.
5. Concludere CI sul medesimo head e analizzare ogni job cancellato/fallito.
6. Verificare fisicamente Android/iOS, Steps, account deletion, backup/restore e sandbox finanziaria; nessuna modifica live senza autorizzazione.
