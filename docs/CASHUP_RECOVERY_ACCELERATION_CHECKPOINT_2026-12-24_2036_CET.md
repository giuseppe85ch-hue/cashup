# CASHUP — aggiornamento del checkpoint e avanzamento cumulativo
**Data:** 24 dicembre 2026, 20:36 CET  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Head letto dopo gli aggiornamenti concorrenti:** `779477de9698ef52b2461ad9f82115d9743974ea`

## Nuova verifica
Dopo la creazione del checkpoint di recupero delle 20:34 UTC, il branch ha ricevuto ulteriori commit documentali. La lettura diretta GitHub conferma:
- PR #32 ancora aperta, draft e non merged; head sincronizzato a `779477de9698ef52b2461ad9f82115d9743974ea`.
- Albero ricorsivo aggiornato: 640 oggetti, scansione non troncata.
- Il checkpoint `CASHUP_RECOVERY_ACCELERATION_CHECKPOINT_2026-12-24_2034_UTC.md` è presente e leggibile nel branch.
- Sul nuovo head, al momento della lettura, il solo check esposto era Cloudflare Pages in progress; non si trasferiscono al nuovo head i risultati CI di commit precedenti.
- Il changelog append-only è stato aggiornato con evidenze sul crosswalk divisioni/moduli, i cataloghi opportunità, la scansione Library e l'audit Supabase live.

## Correzioni quantitative conservate nel changelog
- 33 divisioni economiche; 84 moduli e 84 mapping modulo→divisione unici.
- 27 divisioni con almeno un modulo e 6 senza modulo assegnato: division-05, division-06, division-23, division-25, division-27, division-32. Distinte dalle divisioni senza categoria monetization diretta: division-01, 02, 03, 28, 30, 31.
- Registri opportunità: 5.000 profit-oriented + 500 advertising/affiliate + 500 detailed advertising/affiliate + 1.230 ulteriori = 7.230 record-occurrence. Non sono necessariamente 7.230 prodotti unici; la deduplicazione semantica globale resta aperta. I primi 6.000 record controllati sono backlog/not-implemented.
- Supabase live audit registrato nel changelog alle 19:28 UTC: progetto ACTIVE_HEALTHY PostgreSQL 17.12; 20 tabelle applicative con RLS (16 FORCE RLS, 4 senza FORCE); 16 migrations; 4 Edge Functions ACTIVE; 550 agenti planned e zero agenti attivi/testing/task/approval; zero ledger, zero commissioni. Sono documentati blocchi tecnici (RPC game progress e account-delete function assenti, FK BRAIN e warning Auth/SECURITY DEFINER). Nessuna modifica live è stata effettuata.
- La scansione Library ha contato 102 elementi; l'inventario dei metadati è completo per gli elementi elencati, ma la revisione del contenuto di ogni file e il confronto con il repository restano parziali.

## Regola sui numeri di giochi
Confermata la provenienza più autorevole nel master e nel changelog: decisione utente >25 milioni per il catalogo principale; 20.000 mini-giochi separati. Le vecchie cifre 20 milioni al lancio e 6,5 milioni mini erano riepiloghi dell'assistente, non decisioni primarie dell'utente. L'issue #33 e le policy/validator conflittuali richiedono ancora risoluzione coerente, senza riduzione di ambizione o conteggio di concept come giochi completi.

## Stato
Questo checkpoint aggiorna la fotografia del repository e conserva nuove evidenze. Non chiude l'audit integrale, non certifica il lancio, non autorizza spese, merge, deploy produzione, migrazioni live o attivazioni commerciali.
