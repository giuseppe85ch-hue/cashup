# CASHUP — audit delle specifiche moduli e del workspace universale
**Data:** 24 dicembre 2026  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Tipo:** confronto di registry/spec/workspace UI/migrations; nessuna modifica live.

## 1. Registry e specifiche: 84 moduli, due livelli di stato
Fonti:
- `ecosystem/modules.json`
- `ecosystem/module-specifications.json`
- `ecosystem/module-economic-traceability.json`

Conteggi verificati:
- Registry: 84 moduli, 84 ID unici; 1 active, 10 beta, 73 planned.
- Specifiche: 84 record, 84 `moduleId` unici; readiness 1 active, 2 beta, 81 planned.
- Tracciabilità economica: 84 mapping, 84 ID unici.
- Tutti gli 84 moduli hanno un mapping economico; le specifiche non sono di per sé prodotti operativi.

Otto moduli hanno status registry `beta` ma readiness specification `planned`:
1. `security-continuity-desk`
2. `international-compliance-readiness`
3. `notice-appeals-desk`
4. `anti-fraud-reward-protection`
5. `monetization-control-center`
6. `revenue-settlement-reconciliation`
7. `pricing-unit-economics`
8. `financial-commerce-reconciliation`

Non sovrascrivere uno dei due valori senza una definizione condivisa di `status` vs `readiness`. Il registry e la specifica possono descrivere dimensioni differenti (presenza nel catalogo/workspace vs maturità del prodotto). La discrepanza va risolta con una policy unica e test di coerenza, non con una modifica arbitraria.

## 2. Le 420 workspace definitions
- Ogni specifica modulo contiene 5 workspace definitions.
- 84 × 5 = **420 definizioni di workspace**.
- Sono configurazioni/template funzionali (es. activity permissions, device ingestion, goal configuration, history, fraud review), non 420 app complete, 420 prodotti vendibili o 420 moduli operativi.
- Il workspace UI generico `ecosystem/workspace.html` carica una specifica tramite parametro `module`, presenta sezioni generiche e consente di gestire record tipizzati. Il footer dichiara dati dimostrativi/locali e assenza di provider esterni e transazioni reali.

## 3. Persistenza e dipendenze del workspace UI
`ecosystem/workspace.html`:
- Usa Supabase Auth per identificare la sessione.
- Tenta di leggere `public.cashup_module_records` per owner e module_key.
- Tenta inoltre di verificare `public.cashup_module_record_versions` per abilitare la governance/versioning.
- Se la sessione o le tabelle cloud non sono disponibili, carica i record da localStorage e mostra stato di salvataggio locale.
- Quando il cloud è disponibile, usa upsert/update owner-scoped e controlli optimistic concurrency basati su `updated_at`.
- La presenza della UI non prova che la sincronizzazione cloud sia attiva.

## 4. Migrazioni branch e stato live
Migrazioni branch pertinenti:
- `20261215030000_cashup_global_ecosystem_foundation.sql`: crea il registro `cashup_ecosystem_modules`.
- `20261215030100_cashup_ecosystem_registry_seed.sql`: seed iniziale.
- `20261215050000_cashup_full_domain_registry.sql` e `20261215051000_cashup_registry_complete_84_modules.sql`: completano il registro a 84 moduli.
- `20261215060000_cashup_unified_module_records.sql`: crea `cashup_module_records`.
- `20261221090000_cashup_content_governance.sql`: crea `cashup_module_record_versions` e il livello di governance.
- `20261221100000_cashup_local_content_import.sql`: aggiunge supporto all'importazione esplicita di bozze locali.

Nell'audit live read-only delle 19:28 UTC la migration history Supabase conteneva 16 migrazioni e terminava il 14/12/2026. Le migrazioni sopra, datate dal 15/12 in avanti, non risultavano applicate live. Quindi non è corretto dichiarare operativo il cloud workspace sulla base del solo branch. In assenza delle tabelle, il frontend ricade nel salvataggio locale.

## 5. Workflow CI e label giochi
Il workflow `.github/workflows/product-workspaces.yml` aveva ancora una label di step che descriveva i vecchi valori 25M/20M/6.5M, ritirati dalla policy corrente. La label è stata corretta in:
- oltre 25M giochi principali distinti;
- nessuna soglia numerica primaria recuperata per il lancio principale;
- 20K mini-giochi separati.
Il comando di test resta quello già configurato; la modifica aggiorna la descrizione del gate, non attiva alcuna feature.

## 6. Conclusioni e decisioni aperte
1. Definire semanticamente `status` e `readiness` e riconciliare gli otto record senza perdere lo storico.
2. Non chiamare le 420 workspace definitions “420 app” o “420 moduli operativi”.
3. Prima di dichiarare cloud sync, applicare le migrazioni soltanto in ambiente autorizzato, testare RLS, optimistic concurrency, versioning e import; nessuna migrazione live è stata eseguita.
4. Aggiornare la CI affinché segnali le discrepanze tra registry e spec e impedisca conteggi fuorvianti.


## Addendum 29/12/2026 — registry aggiornato a 89 moduli

Il conteggio iniziale di 84 moduli documentato in questo audit è uno snapshot storico. Il registry e le specifiche sono stati estesi con cinque moduli dedicati:
- `mini-games-catalogue` — divisione 05;
- `competition-network` — divisione 06;
- `machines-mobility-world` — divisione 25;
- `electric-motors-powertrain` — divisione 27;
- `universal-customization-workshop` — divisione 32.

Stato corrente verificato nei file del branch: 89 registry entries, 89 module specifications, 89 economic mappings univoci e 33/33 divisioni coperte. Ogni nuovo modulo ha cinque workspace specifici e resta `planned`; questa estensione non dichiara che le relative pagine, servizi o strumenti siano implementati.

La verifica automatizzata è stata eseguita con esito PASS nella CI native run `52594257104`, commit codice `0fdf05c5bb5eb2e15ca30a5fccf775d3c630ce6b`. Il job Android release è stato skipped perché manual-only.
