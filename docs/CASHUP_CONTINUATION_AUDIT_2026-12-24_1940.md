# CASHUP — aggiornamento di continuità e CI
**Data:** 24 dicembre 2026, 19:40 UTC  
**Repository:** `giuseppe85ch-hue/cashup`  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Head verificato:** `fb642f4787b1b64486f79f039abb7c7e58abd923`

## 1. Stato Git e PR
- Tree ricorsivo Git: 642 entries, 602 files, 40 directories, `truncated=false`.
- PR #32: head coincide con il branch; base `main`; open, draft, non merged.
- Nessun merge, deploy o modifica a `main` effettuata.

## 2. CI sul head `fb642f4...`
Run attive:
- Product workspace checks `51654222367`: job `product-workspaces` in progress.
- Dependency security verification `51654222641`: job `audit` in progress.
- Native app validation `51654222347`: job `expo-check` in progress; android-release non ancora osservato in questa run.
- Cross-platform checks `51654222486`: pending; nessun job ancora esposto.
Non dichiarare CI conclusa o verde. Le precedenti run su commit precedenti hanno avuto job cancellati per android-release/iOS; usare sempre il head più recente per lo stato.

## 3. Library
Il documento `CASHUP_LIBRARY_INVENTORY_2026-12-24.md` ora contiene la riconciliazione di tutti i 102 elementi paginati: 15 ZIP (9 contenuti binari unici), 7 HTML, 4 APK debug (3 contenuti unici), 32 PNG, 36 JPEG, 2 PDF, 2 XLSX, 3 TXT e 1 JSON. I 36 JPEG non sono stati classificati visivamente; i PNG sono concept e non una scelta finale di brand. APK debug non installati/testati in questa verifica. Sei coppie ZIP sono duplicati binari; le copie restano conservate. Il mini-game `tap-rush.html` è una demo locale senza account/server/anti-cheat/premi e non è release-verified.

## 4. Dati di ecosistema confermati
- 84 moduli: 1 active, 10 beta, 73 planned.
- 33 divisioni economiche; 26 aree monetization.
- 84 mapping modulo→divisione, 84 module_id unici; 27 divisioni raggiunte e 6 senza modulo (05, 06, 23, 25, 27, 32).
- Separatamente, 6 divisioni senza categoria monetization diretta (01, 02, 03, 28, 30, 31).
- Opportunità: 5.000 profit, 500 ad/affiliate, 500 detailed-ops con ID e titoli unici nei controlli shard; più 1.230 record di sei registri complementari. 7.230 resta un totale di occorrenze documentali, non opportunità uniche validate; deduplicazione semantica globale non completata.
- I 6.000 record dei tre shard group sono tutti idea-backlog/not-implemented.

## 5. Stato live Supabase
L'ultimo audit read-only registrato è quello delle 19:28 UTC: progetto ACTIVE_HEALTHY, 20 tabelle applicative con RLS, 16 FORCE RLS, 4 senza FORCE RLS; 16 migration history; 4 Edge Functions ACTIVE; BRAIN 550 planned, 0 active/testing/tasks/approvals; RPC `cashup_save_game_progress` assente; account-delete function assente; sei FK BRAIN NO ACTION. Nessun DDL/DML, deploy, modifica Auth/RLS, lettura secret o spesa eseguita.

## 6. Limiti e prossime tranche
1. Concludere CI sul head corrente e analizzare log di ogni job failure/cancel.
2. Inventario tecnico dei 602 file Git: path, contenuto, provenienza, duplicati, dipendenze, test, ruolo e stato.
3. Confronto semantico completo di tutti i 7.230 record, mantenendo gli ID e i record originali.
4. Revisione visiva/provenienza dei 32 PNG e 36 JPEG, senza importare immagini non pertinenti.
5. Confronto dei 4 APK debug, firma, manifest, versioni e test su dispositivo prima di qualunque distribuzione.
6. Crosswalk business e monetization delle 33 divisioni con decisioni esplicite; nessuna assegnazione inventata.
7. Test fisici Android/iOS, Steps accuracy, account deletion, backup/restore e flussi finanziari in sandbox; nessuna modifica live senza autorizzazione.
8. Recupero delle chat non indicizzate e delle fonti esterne non presenti nella Library: l'inventario Library non equivale alla storia completa dell'utente.


## Path correction
The actual game decision document on this branch is `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md` (hyphens); the underscore spelling returns 404. This is a path mismatch, not a missing decision record.
