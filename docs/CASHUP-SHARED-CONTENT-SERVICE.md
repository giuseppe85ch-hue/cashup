# CASHUP — Servizio condiviso dei contenuti

## Stato
Contratto e componenti browser condivisi nel branch di sviluppo. Non è un servizio cloud di produzione e non implica che l'archivio Supabase sia già disponibile nel progetto live.

## Cosa fa ora
- `ecosystem/content-service.mjs` centralizza escaping HTML, normalizzazione dei record, validazione dei limiti, lettura/scrittura locale tollerante agli errori, raccolta cross-module e deduplicazione con priorità ai record cloud.
- `ecosystem/workspace.html` usa gli stessi helper per i workspace di settore; se il browser blocca o esaurisce lo storage, l'interfaccia non dichiara il salvataggio riuscito.
- `ecosystem/search.html` usa il servizio condiviso per aggregare i record locali e quelli cloud restituiti dal backend, mantenendo la query cloud limitata a `owner_user_id = session.user.id` e un massimo di 1.000 record caricati.
- La ricerca mostra al massimo 100 risultati e distingue la provenienza cloud/locale. I contenuti vengono escaped prima del rendering HTML.

## Persistenza e limiti
- I record locali sono conservati nel browser corrente, per modulo, sotto la chiave `cashup_workspace_<moduleId>`.
- I record cloud dipendono dalla sessione autenticata e dalla tabella `public.cashup_module_records` con policy RLS.
- L'ultima verifica del database live aveva rilevato che `cashup_module_records` non era presente nello schema `public`. La migration `supabase/migrations/20261215060000_cashup_unified_module_records.sql` è nel branch ma non è stata applicata in produzione.
- L'app mostra quindi il fallback locale quando la tabella cloud manca. Nessuna bozza locale viene caricata automaticamente nel cloud e nessuna bozza cloud viene resa pubblica.
- I record locali non sono sincronizzati fra dispositivi o browser. La ricerca globale è cross-module all'interno del dispositivo e, quando disponibile, del solo account autenticato.

## Regole di sicurezza
- Nessuna chiave `service_role` nel browser.
- Nessun accesso cross-user: le query cloud restano owner-scoped e devono essere ulteriormente limitate dalle policy RLS.
- I record creati dal workspace sono bozze private; pubblicazione, moderazione, notifiche, file allegati e collaborazione multiutente richiedono servizi server-side separati.
- Non salvare dati di pagamento, documenti d'identità o segreti nei workspace.

## Verifiche automatiche
- `npm run test:content-service` verifica validazione, escaping, storage che fallisce, raccolta multi-modulo e deduplicazione cloud/local.
- `npm run test:ecosystem-search` verifica integrazione della ricerca e navigazione.
- La CI deve risultare verde prima di considerare questa modifica verificata. Non sostituisce test browser reali, test RLS su Supabase live o deploy.

## Passi necessari per attivare la sincronizzazione cloud
1. Rivedere e applicare la migration unificata soltanto dopo approvazione esplicita e backup.
2. Verificare Data API grants, RLS e policy su un ambiente staging.
3. Provare isolamento fra due account, CRUD, limiti, cancellazione e token scaduti.
4. Implementare sincronizzazione esplicita e conflitti/versioni prima di trasferire dati locali al cloud.
5. Solo dopo i test, distribuire il frontend e aggiornare lo stato di readiness.