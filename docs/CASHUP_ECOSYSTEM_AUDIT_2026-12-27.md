# CASHUP — audit integrato dell'ecosistema, checkpoint 27/12/2026

**Branch verificato:** `feature/cashup-motorsport-world-foundation-2026-12-27`  
**Commit verificato prima di questo checkpoint:** `4cf6609d7e8bf809d1cefe67c4059e5e3957e580`  
**PR #46:** open, draft, non merged; base `integration/cashup-main-sync-2026-12-24`; mergeable al momento della lettura.  
**PR #32:** open, draft, non merged; base `main`; mergeable=false al momento della lettura.  
**Natura:** audit repository e registri, con evidenze CI/Supabase già registrate. Non è certificazione completa di produzione o di tutti i dispositivi.

## 1. Esito sintetico

Il repository conserva un ecosistema ampio e coerente come perimetro documentale e di sviluppo, ma non è ancora un ecosistema interamente operativo. La verifica distingue rigorosamente cataloghi, specifiche, prototipi, test automatici, servizi live e release approvate.

### Registri strutturali verificati
- 84 moduli registrati; 84 ID univoci e 84 route univoche.
- Stato dichiarato dei moduli: 1 active, 10 beta, 73 planned. Queste etichette sono metadati del registro, non certificazione funzionale.
- 33 divisioni economiche e 84 mapping modulo→divisione, tutti univoci; nessun mapping orfano o verso una divisione inesistente.
- 6 divisioni senza un modulo direttamente assegnato: division-05, division-06, division-23, division-25, division-27, division-32. Devono restare visibili nel crosswalk; non assegnare moduli artificialmente.
- La mappa divisione→monetizzazione contiene 26 voci; i collegamenti commerciali sono classificazioni candidate e non attestano ricavi o partner attivi.
- 133 script `test:*` registrati in `package.json`; il numero di script non equivale al numero di suite eseguite con successo.

## 2. Giochi

- Catalogo principale: 20.000 concept indicizzati; requisito di lungo periodo superiore a 25.000.000 giochi distinti e completi; 0 giochi principali release-verified.
- Mini-giochi: 20.000 concept catalogati separatamente; 4 prototipi autonomi implementati (Memory Grid, Reflex Arena, Number Sprint, Brick Orbit); 0 release-verified.
- Per il primo lancio restano candidati soltanto i quattro mini-giochi già implementati, subordinati a runtime, QA dispositivo, accessibilità e regressione. Nessun gioco principale è richiesto come gate numerico del primo lancio.
- Varianti procedurali, concept, reskin e rotazioni non si contano come giochi completi. Il vecchio catalogo di 6.500.000 varianti mini-game resta un artefatto legacy di varianti non giocabili, non un target approvato di mini-giochi e non un conteggio di giochi completi.
- Correzione editoriale applicata in questo checkpoint: il README mini-games ora parla dei quattro prototipi, non dei "due mini-giochi" indicati erroneamente nella sezione di verifica.

## 3. Core, finanza, commercio e monetizzazione

- Account/profilo è l'unico modulo classificato active nel registro; Steps e Games sono beta; Wallet, Rewards e la maggior parte degli altri moduli sono planned.
- Wallet/ledger monetario, pagamenti, cashback, payout e settlement non sono attestati come operativi. I contratti provider-neutral e le dashboard locali non sono prova di transazioni reali.
- La regola di prodotto resta: cashback e premi finanziati dai partner e da fondi effettivamente verificati; nessun premio finanziato da CASHUP senza copertura; nessun pay-to-win nelle competizioni cash.
- Marketplace, seller, ordini, resi, aste, checkout, trust e content governance hanno componenti e test repository, ma i moduli/migrazioni non risultano integralmente installati sul database live.
- ReputaAI Hospitality, LocalPost AI e AutoCare AI hanno workspace/prototipi e logiche locali; non vanno descritti come servizi AI cloud, multi-tenant, billing e integrazioni provider completi.
- CASHUP BRAIN: 550 profili/agent blueprint pianificati; non risultano agenti attivi validati nell'audit registrato. Nessun agente va attivato senza modelli, strumenti, autorizzazioni e costi approvati.
- Cataloghi opportunità: il totale documentale aggregato di 7.230 record-occurrence non equivale a 7.230 opportunità uniche validate, partner acquisiti o ricavi.

## 4. Supabase e sicurezza — baseline read-only già registrata

- Il progetto live è stato ispezionato in sola lettura. La history live riportava 16 migrazioni; il branch aveva 17 file migration e zero corrispondenze esatte versione/nome. Non applicare in blocco la directory migrations.
- Le tre RPC reward/engagement risultavano presenti con dipendenze e logica/grants coerenti con il file repository, ma con versione migration non registrata: non riapplicare alla cieca.
- La migration account-deletion non risultava applicata: le FK/colonne ispezionate non riflettevano ancora il comportamento SET NULL previsto.
- `player_game_progress` esisteva, ma `cashup_save_game_progress` non risultava presente live.
- Le tabelle social/club, registry, financial core, trust, commerce e content-governance progettate non risultavano tutte presenti live; alcune migrazioni dipendono da prerequisiti mancanti.
- Baseline precedente: 19 tabelle public con RLS attivo, zero senza RLS; 33 policy public; nessuna policy applicativa nello schema realtime. Le superfici social/realtime non sono pronte per l'uso live.
- Le tre funzioni SECURITY DEFINER esaminate erano eseguibili da authenticated ma non anon/PUBLIC e verificavano `auth.uid()`; restano da completare la revisione dei call-site/grants e degli advisor.
- Leaked-password protection risultava disabilitata (WARN); 13 indici erano segnalati come non usati (INFO), non rimossi.
- I tre test SQL Auth deletion-history, reward RPC security e game-progress RPC sono stati eseguiti con PASS in PostgreSQL 17 effimero CI. Questo non prova che le stesse migrazioni siano state applicate live né certifica RLS social.
- Nessuna DDL, migration, policy, grant, RPC, impostazione Auth/Realtime o dato è stato modificato sul Supabase live.

## 5. CI e QA — fotografia del commit 4cf6609

- `CASHUP Motorsport World checks`: push SUCCESS e pull_request SUCCESS sul commit `4cf6609d7e8bf809d1cefe67c4059e5e3957e580`.
- `cross-platform-check.yml`: run push `52138415801`, FAILURE.
- `product-workspaces.yml`: run push `52138414440`, FAILURE.
- `CASHUP native app validation`: run push `52138417354`; expo-check SUCCESS, android-release ancora IN_PROGRESS nella fotografia acquisita.
- Il connettore GitHub non ha restituito job/step detail per i due run falliti; la causa specifica non è quindi verificata e non è stata inventata. Questi due workflow restano bloccanti fino a recupero log e rerun.
- Il workflow cross-platform contiene un numero elevato di test seriali e il product-workspaces controlla helper condivisi, workspace verticali e i quattro mini-giochi. Serve individuare il primo step fallito nei log, correggere la causa e rilanciare sullo stesso head.
- Browser runtime QA e QA su dispositivo fisico per i quattro mini-giochi e i flussi core restano da documentare. La CI non li sostituisce.

## 6. Rischi e dipendenze che bloccano la certificazione

1. PR #32 non mergeable e PR #46 ancora draft: serve una riconciliazione ordinata dei rami, non un merge cieco.
2. Due workflow generali falliti e validazione Android non ancora conclusa.
3. Migration history Supabase non riconciliata con il branch; account deletion e game progress RPC assenti live.
4. Sicurezza social/club/realtime ancora design-only; hardening RLS e test PostgreSQL social mancanti.
5. Accuratezza Steps e antifrode non certificati; è già stato registrato un test fisico con overcount significativo.
6. Pagamenti, wallet monetario, cashback, payout e provider non attivati/certificati.
7. I quattro mini-giochi non sono ancora release-verified.
8. Privacy, minori, accessibilità, compliance internazionale, supporto, backup/restore, incident response, monitoraggio e QA store richiedono evidenze operative per i moduli effettivamente inclusi nel lancio.
9. I prototipi verticali richiedono test browser/dispositivo, integrazione backend, multi-tenant, ruoli e billing secondo lo scope di ciascun prodotto.

## 7. Correzioni applicate in questo checkpoint

- Corretto il testo impreciso nel README dei mini-giochi: la verifica si riferisce ai quattro titoli implementati.
- Aggiunto questo audit integrato con separazione esplicita tra dati di catalogo, implementazioni, test e stato live.
- Aggiornati indice di recupero, registro maestro e changelog append-only.

## 8. Prossimo ordine di lavoro

1. Recuperare i log dei due workflow falliti e concludere la validazione Android; correggere e rerun.
2. Eseguire la quality suite completa e salvare report per suite, commit, esito e durata.
3. Riconciliare PR #32, branch integration e PR #46; risolvere conflitti e non-mergeable state senza alterare main.
4. Recuperare/reconciliare le migrazioni live; predisporre test RLS PostgreSQL social/club e correggere account deletion/game progress solo dopo baseline affidabile.
5. Completare audit core Steps, Wallet/Rewards, pagamenti/monetizzazione e antifrode.
6. Verificare i quattro mini-giochi in browser e dispositivo.
7. Continuare gli audit verticali (commerce, seller, ReputaAI, LocalPost, AutoCare, AI agents, licensing, travel, creator, media, family, mobility e opportunità) senza eliminare scope.

## 9. Governance

Nessun merge, deploy production, modifica Supabase live, attivazione provider/pagamenti/premi, spesa, contratto o contatto commerciale è stato autorizzato o eseguito da questo checkpoint. Il documento è un audit parziale ma verificato sulle fonti indicate; non certifica che l'intero ecosistema sia concluso.


## Addendum 27/12/2026 — CI trigger reconciliation and verification
- Verificato head PR #46: `3ea285a4f7281f54cf865aa6556d1d4ab098f401`, branch feature/cashup-motorsport-world-foundation-2026-12-27, base integration/cashup-main-sync-2026-12-24; PR open/draft/non-merged, mergeable=true al controllo.
- Rilevata una lacuna concreta nei trigger: i workflow cross-platform e product-workspaces limitavano i pull_request alla base `main`, mentre PR #46 è diretta alla branch `integration/**`; product-workspaces limitava inoltre i push alle sole branch `integration/**`, escludendo `feature/**`.
- Correzione branch-only: entrambi i workflow ora includono `integration/**` nei target pull_request; product-workspaces include anche `feature/**` nei push. Nessuna modifica alle suite o ai gate di test.
- Le run push appena generate sul nuovo head per cross-platform (52139648002) e product-workspaces (52139646589) risultano FAILURE; l'API GitHub restituisce zero job per entrambe, quindi la causa tecnica del fallimento non è ancora visibile e non viene ipotizzata. I workflow non sono dichiarati verdi.
- Nuova run PR Motorsport 52139649388 in corso; al checkpoint, job PostgreSQL isolato IN_PROGRESS e job Motorsport queued. Attendere entrambi prima di attribuire PASS al nuovo head.
- Nessun merge, deploy production, modifica Supabase live, spesa o attivazione provider.


## Addendum 27/12/2026 — CASHUP Motorsport catalogue expansion
- Implementato nel garage Motorsport il catalogo UI con 61 veicoli fittizi originali, rispetto ai 24 precedenti; aggiornati contatore, README e test strutturale.
- Nuove discipline nel catalogo/filtro: drift, rallycross, rally raid, formula, endurance, oval, hill climb, kart, motorcycle, motocross, enduro, truck racing, tractor pull, construction, offshore, sailing e snowmobile.
- Verifica statica del branch: 61 record rilevati dal parser di controllo e 61 attesi; categorie nuove presenti nei filtri; parsing JavaScript OK per inline garage script, driving engine, circuit controller e due script di test.
- La verifica statica non sostituisce l'esecuzione CI o QA su dispositivi. Le categorie sono catalogo, non runtime dedicati: non instradare barche/vela, moto o mezzi pesanti nella fisica auto senza modelli di guida dedicati.
- Workflow Motorsport run 52143046951: job motoring test e PostgreSQL isolato IN_PROGRESS al checkpoint. Cross-platform run 52143045136 e product-workspaces 52143043965 risultano FAILURE con zero job esposti; cause non determinate. Nessun PASS CI dichiarato per l'espansione.
- Nessun multiplayer reale, matchmaking, social, club, chat, server results o online rewards attivati. Nessuna modifica Supabase live, merge o deploy produzione.


## Addendum 27/12/2026 — Motorsport expansion CI result
- Sul commit di codice `34a64ac159327996609dd7aad06f63f71f327362`, il workflow `CASHUP Motorsport World checks` run `52143046951` è COMPLETED/SUCCESS.
- Job `Motorsport syntax, driving-engine and contract tests`: SUCCESS; step `Validate Motorsport World and Supabase contracts`: SUCCESS.
- Job `Isolated PostgreSQL migration regression tests`: SUCCESS; Auth deletion-history, reward RPC security e atomic game-progress regressions: tutti SUCCESS in PostgreSQL isolato CI.
- Questo PASS copre test automatici e contratti presenti nel workflow, non QA su dispositivi, release readiness, multiplayer live, migrazioni live o completezza di tutte le discipline. Il branch è poi avanzato con soli aggiornamenti documentali.
- Cross-platform run `52143045136` e product-workspaces run `52143043965` rimangono FAILURE senza job/step esposti; la causa non è determinata e non viene mascherata.
- Native app validation run `52143046971` risulta CANCELLED; Android APK architecture build `52143046946` era QUEUED al checkpoint. Non dichiarare validazione Android/iOS completata.


## Addendum 27/12/2026 — latest validation snapshot
- Head PR #46 al controllo: `6127a19997641aa93bdfe7e2de4daa0f21748218`, base `integration/cashup-main-sync-2026-12-24`, open/draft/non-merged, mergeable=true; 30 file cambiati nel PR.
- Sul head, Motorsport syntax/engine/contracts job SUCCESS (run `52143169853`); PostgreSQL isolato era ancora IN_PROGRESS durante l'ultimo polling.
- Native app validation: `expo-check` SUCCESS (run `52143169783`); `android-release` QUEUED. Nessun APK installato o pubblicato in questo checkpoint.
- Cross-platform run `52143168335` e product-workspaces run `52143167125`: FAILURE e zero job restituiti dall'API; non è possibile attribuire una causa né dichiarare i relativi test eseguiti. Restano da investigare i workflow.
- PR #32 risulta open/draft/non-merged e mergeable=true nel controllo corrente; nessuna delle due PR è stata unita.


## Addendum 27/12/2026 — product-workspaces coverage and latest preview checks
- Aggiornati i trigger di `.github/workflows/product-workspaces.yml` per includere `games/motorsport/**`, README e i tre test dedicati Motorsport (garage/engine e social contract), sia su push feature/integration sia su pull request verso main/integration.
- Aggiunti al job product-workspaces due step espliciti: `npm run test:motorsport-world` e `npm run test:motorsport-social-contract`. La suite esegue quindi controlli dedicati quando il workflow viene effettivamente avviato.
- Sul commit `23833c06fec61aa48f57c648e069c0c6060e5e48`: Cloudflare Pages preview SUCCESS (`dc1ec377.cashup-859.pages.dev`); Expo check SUCCESS; Motorsport syntax/engine/contracts SUCCESS; PostgreSQL isolato regressions SUCCESS.
- Android release run `52143474225`: in corso al checkpoint; installazione dipendenze completata, generazione progetto/build APK/emulatore non ancora conclusi. Non dichiarare APK verificato.
- Cross-platform e product-workspaces hanno ancora run-level FAILURE con zero job registrati (`52143472551`, `52143471154`); i dettagli non sono disponibili tramite API. La causa non è determinata. Il nuovo test step Motorsport nel product-workspaces non è ancora stato eseguito da un job visibile.
- PR #46 rimane open/draft/non-merged. Nessuna modifica Supabase live, merge o deploy produzione; la preview Cloudflare è un ambiente di branch.


## Addendum 27/12/2026 — native Android release verified on emulator
- Commit testato: `d3360d7254240c9b054122a757d8e8587bee3b47`, branch `feature/cashup-motorsport-world-foundation-2026-12-27`.
- Native app validation run `52143765387`: COMPLETED/SUCCESS. Job `expo-check` SUCCESS; job `android-release` SUCCESS.
- Android release: build APK SUCCESS; embedded JS bundle verification SUCCESS; artifact upload SUCCESS; KVM SUCCESS; emulator boot SUCCESS; `adb install -r` ha restituito `Success`; avvio package `com.cashup.mobile` tramite `monkey` ha iniettato l'evento di lancio; dopo 30 secondi il controllo logcat non ha trovato `Unable to load script`, `Unable to load JS bundle`, `FATAL EXCEPTION` o errori ReactNativeJS. È una prova positiva su emulatore CI, non sostituisce test sul dispositivo fisico Xiaomi.
- APK nativo scaricato dall'artefatto run `52143765387`, archivio ZIP e APK verificati; include AndroidManifest.xml, DEX, `assets/index.android.bundle` e librerie `arm64-v8a`. SHA-256 APK: `c9fd5cc167b130cc674f08198aeb1b144aa9fbb43da7bfb93eeeac8d079de499`. Artifact GitHub: `17989717292`, nome `cashup-android-release`, scadenza 2027-03-27. Non è stata attestata in questo checkpoint una verifica indipendente della firma APK.
- Run ABI `52143765294`: build e upload SUCCESS per `armeabi-v7a`, `x86_64` e `arm64-v8a`; gli APK sono stati ispezionati e i rispettivi checksum embedded combaciano. Questi build ABI separati non sostituiscono il test di installazione/avvio appena eseguito sull'APK release arm64.
- Cloudflare Pages branch preview sul medesimo head: SUCCESS, `https://feature-cashup-motorsport-wo.cashup-859.pages.dev`; non è deploy di produzione.
- I workflow `cross-platform-check.yml` run `52143763805` e `product-workspaces.yml` run `52143762570` risultano ancora run-level FAILURE con zero job registrati. I file YAML sono stati recuperati e i trigger/job appaiono presenti, ma non è stata individuata una causa certa; non dichiarare eseguiti i test di quei workflow e non applicare correzioni speculative.
- PR #46 resta open/draft/non-merged. Nessuna modifica Supabase live, merge o deploy produzione.
