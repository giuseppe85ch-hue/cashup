# CASHUP — piano master di accelerazione e completamento dell'ecosistema
Data: 26/12/2026
Branch di riferimento: `integration/cashup-main-sync-2026-12-24`
PR di integrazione: #32 — aperta, draft, non merged
Stato del piano: attivo; avanzamento da dimostrare con prove per ogni workstream.

## 1. Obiettivo
Portare CASHUP e tutte le sue divisioni dalla situazione attuale a un ecosistema completo, verificato e rilasciabile, comprimendo i tempi tramite lavoro parallelo su attività indipendenti, mantenendo una sequenza rigorosa per dipendenze, sicurezza, QA, costi e autorizzazioni. Non ridurre la visione o i cataloghi per accelerare; ridurre attese, duplicazioni e lavoro ripetuto.

Questo piano non dichiara il progetto concluso e non crea una promessa di consegna impossibile da verificare. Ogni workstream deve produrre codice/documenti, test, prove runtime e stato di rilascio.

## 2. Snapshot verificato al 26/12/2026
- Repository: `giuseppe85ch-hue/cashup`; branch `integration/cashup-main-sync-2026-12-24`.
- PR #32: OPEN, DRAFT, NOT MERGED; mergeable true allo snapshot; 587 file modificati, 334.123 additions, 1.605 deletions; head `7f99c2029810244f5759b4cc508c17c14ec9be1f`.
- Sullo stesso head, 14 check runs rilevati: Cloudflare Pages, product workspaces, Expo, Web/PWA, test PostgreSQL (commerce security, financial ledger, account deletion, orders/returns/settlements, trust reports, game progress) e tile-game undo risultano SUCCESS; iOS project/bundle e Android release risultano IN_PROGRESS al momento del controllo.
- Non dichiarare CI complessiva verde né build mobile completate finché i due job in corso non hanno conclusione positiva e gli artefatti sono verificati.
- Issue #33: commento del 24/12 riporta la riconciliazione dei target: oltre 25.000.000 giochi principali completi distinti; 20.000 mini-giochi separati; nessun gate numerico di lancio dei giochi principali approvato; 16 prototipi arcade e 4 mini-game prototipi; zero release-verified per entrambi i cataloghi. Issue aperta in attesa di CI e scansione finale.
- Cataloghi: 20.000 concept principali indicizzati e 20.000 concept mini-game indicizzati non equivalgono a prodotti completi. Conteggi di prototipi e release vanno mantenuti separati.
- Supabase: audit del 25/12 documenta 16 migration live che non coincidono con le 17 migration presenti nel branch; sorgenti SQL originali delle migration live non recuperati. Nessun deploy o migration live autorizzato.
- App: il contapassi necessita ancora di validazione fisica su dispositivi reali; premi da passi non verificati restano sospesi.
- Pagamenti/provider: contratti e interfacce non equivalgono a provider attivi; checkout, refund, payout, settlement e riconciliazione live non vanno dichiarati disponibili senza prova.
- Prodotti secondari: AutoCare AI, ReputaAI e LocalPost AI hanno audit che distinguono prototipi locali da servizi AI/cloud multi-tenant e connettori reali.

## 3. Workstream paralleli

### WS-00 — Release engineering e PR #32 (P0)
Responsabile operativo: pipeline repository.
Attività:
1. Attendere e verificare i job Android e iOS sul medesimo head.
2. Scaricare/ispezionare gli artefatti e verificare firma, package ID, installazione e avvio; distinguere build CI da release store.
3. Eseguire la revisione patch-by-patch dei 587 file, concentrandosi prima su sicurezza, auth/RLS, pagamenti, premi, dati personali, native bridge e migration.
4. Verificare branch divergence, review, checks obbligatori, conflitti e stato mergeability aggiornato.
5. Mantenere PR draft fino a tutti i gate; merge su main solo dopo CI completa, review e approvazione esplicita.
Criterio di uscita: build verificate, CI verde sul medesimo head, revisione e approvazioni registrate; nessuna distribuzione automatica.

### WS-01 — Supabase, backend e sicurezza (P0)
Attività:
1. Ricostruire baseline schema live e mappa migration; non applicare in blocco le 17 migration branch-only.
2. Riconciliare le 16 migration live storiche mancanti con cataloghi, snapshot DDL e backup; non inventare SQL storico.
3. Verificare RLS/FORCE RLS, grants, RPC, trigger, funzioni SECURITY DEFINER, Edge Functions, secrets, webhook HMAC/replay, account deletion e FK.
4. Preparare migrazioni nuove e ordinate soltanto dopo diff revisionato, test locale/CI e advisors; deploy separato e autorizzato.
5. Verificare backup/restore e procedure di recovery.
Criterio di uscita: schema e codice coerenti, test di sicurezza e restore riusciti, nessuna divergenza non spiegata; live changes soltanto con autorizzazione.

### WS-02 — CASHUP STEPS, sensori e antifrode (P0)
Attività:
1. Riprodurre il test arm-only vs camminata reale su Xiaomi Poco M7 4G e un secondo Android; registrare source, baseline, reboot, midnight, background e force-stop.
2. Confrontare TYPE_STEP_COUNTER, Health Connect/Apple Health e sensori disponibili; scegliere una fonte primaria senza doppio conteggio.
3. Mantenere punti, premi e sincronizzazione sospesi finché la qualità del dato non è dimostrata.
4. Implementare idempotenza, replay protection, server-side qualification, risk signals, audit e appello; niente sanzioni automatiche basate solo su score.
Criterio di uscita: test fisici ripetibili, scarto accettabile definito e validato, sicurezza server-side e reward ledger verificati.

### WS-03 — Games/Arcade e cataloghi (P0/P1)
Attività:
1. Eseguire riconciliazione automatica delle 171 etichette categoria, alias, count e record mancanti; preservare raw data.
2. Integrare benchmark Arcadify a livello funzionale: discovery, player, preferiti, progressione, classifiche, raccomandazioni, moderazione, admin, SEO, multilingua e ad slots; implementazione originale CASHUP.
3. Distinguere giochi originali CASHUP, terzi con licenza, concept, prototipi, QA e release.
4. Portare i prototipi a gameplay completo, asset originali/licenziati, audio, salvataggi, accessibilità, performance, compatibilità, anti-cheat e QA.
5. Sviluppare i cataloghi in pipeline scalabile e verificabile; non spacciare concept, seed, reskin o varianti per giochi completi.
6. Mantenere target: oltre 25.000.000 giochi principali completi distinti; 20.000 mini-giochi distinti separati. Zero riduzione; nessun gioco esterno conteggiato come IP CASHUP.
Criterio di uscita: conteggi riproducibili, giochi effettivamente completi e QA per ogni release; gate di pubblicazione indipendenti dal volume dei concept.

### WS-04 — CASHUP PAY, wallet, ledger, commerce e settlement (P0)
Attività:
1. Completare modello ledger immutabile, idempotenza, double-entry dove applicabile, audit e riconciliazione.
2. Completare checkout, ordini, rimborsi, riserve stock, payout e settlement con stati transazionali e test di concorrenza.
3. Mantenere provider adapter-neutral finché provider, paese, KYC, fee, chargeback, sandbox e contratti non sono verificati.
4. Separare saldo utente, punti, XP, cashback partner-funded, fondi partner, ricavi, commissioni e fondi aziendali.
5. Verificare IVA, fatturazione, chargeback, frodi e protezione fondi con professionisti.
Criterio di uscita: test end-to-end in sandbox, riconciliazione e controlli di sicurezza; nessun denaro reale senza approvazione e setup legale.

### WS-05 — Monetizzazione, sponsor, affiliate e crescita (P1)
Attività:
1. Deduplicare i registri opportunità e verificare condizioni, geografie, commissioni, cookie, payout e requisiti.
2. Completare misurazione campagne, attribution, consenso, ad inventory, frequency cap e antifrode.
3. Completare pipeline commerciale, media kit basato solo su audience/metriche provate e modelli contrattuali da revisione.
4. Mantenere i prospect come candidati; nessun contatto, candidatura, campagna o proposta senza approvazione e readiness verificata.
5. Verificare che premi/cashback siano coperti da partner e segregati contabilmente.
Criterio di uscita: almeno un canale end-to-end testato in sandbox e un processo commerciale/legalmente pronto; ricavi reali soltanto dopo evidenza.

### WS-06 — Prodotti CASHUP e divisioni (P1)
Scope: ReputaAI Hospitality, AutoCare AI, LocalPost AI, CASHUP PROFUMI, CASHUP PAY, AI tools/agents, Everyday, Creator/Office, Travel/Local, Mobility, Kids/Family, Social, Sports, Fishing/Outdoor, Luxury, Live/Events e altri moduli registrati.
Attività:
1. Per ogni prodotto: specifica, implementazione reale, backend, auth/tenant isolation, AI provider o modello, connettori, billing, privacy, accessibilità, localizzazione e supporto.
2. Separare mock, prototipo, beta, production-ready e live.
3. Implementare in parallelo soltanto moduli con dipendenze indipendenti; condividere auth, billing, design system, observability e governance.
4. Non dichiarare AI reale quando il prodotto usa template o regole statiche.
Criterio di uscita: checklist prodotto completata e prova end-to-end per ogni prodotto, con stato e limitazioni pubbliche.

### WS-07 — Internazionalizzazione, piattaforme e distribuzione (P1)
Attività:
1. Verificare PWA, Android, iOS, Huawei e browser; testare installazione, notifiche, deep links, offline, accessibilità e aggiornamenti.
2. Completare lingue, RTL, valute, timezone, localizzazione e regole paese.
3. Verificare store assets, privacy labels, rating età, supporto e requisiti per ogni store.
4. Non dichiarare pubblicazione iOS/Huawei senza account, build e approvazione store verificati.
Criterio di uscita: test dispositivo e store readiness per ciascun canale, separati dal semplice bundle build.

### WS-08 — Legal, IP, fiscalità, governance e operations (P0)
Attività:
1. Verificare titolarità IP, contributor agreements, asset/font/audio/game licenses, marchi e domini.
2. Verificare privacy, GDPR, minori, cookie, DSA e ruoli/responsabilità per ciascun servizio/paese.
3. Verificare struttura aziendale, IVA, INPS, compensi, dividendi, pensione e obblighi con professionisti qualificati.
4. Completare contratti partner, condizioni utenti, refund, dispute, supporto, retention e incident response.
5. Proteggere il capitale: nessun costo fisso, acquisto, abbonamento, contratto o spesa non approvati.
Criterio di uscita: pareri/documenti professionali e approvazioni, registri IP e governance completi.

### WS-09 — Osservabilità, backup, QA e supporto trasversale (P0/P1)
Attività:
1. Test automatici unit, integration, e2e, security, accessibility, performance e device.
2. Logging strutturato, error tracking, health checks, metriche, alerting e incident response.
3. Backup, restore drill, retention, data export e account deletion.
4. Support desk, report/appeals, knowledge base, SLA e gestione reclami.
Criterio di uscita: test di recupero e operatività dimostrati, non solo documentati.

## 4. Regole per lavorare in parallelo
- Parallelizzare analisi, UI isolata, test, documentazione, catalogo, localizzazione e moduli senza dipendenze condivise.
- Serializzare modifiche a schema DB, contratti API condivisi, auth/RLS, ledger, migration history e release branch.
- Un solo owner per ogni file/contratto condiviso; merge frequenti di piccoli cambi, CI mirata e full suite sui checkpoint.
- Nessun deploy, merge, spesa, contratto, account, provider, pagamento, pubblicazione o attivazione esterna senza autorizzazione specifica.
- Non usare la velocità per saltare QA, sicurezza, privacy, legal review o verifica reale.
- Ogni claim di completamento deve puntare a commit, test run, artifact, device proof o evidenza live.

## 5. Sequenza critica e gate
1. P0: concludere CI Android/iOS attualmente in esecuzione e ispezionare artefatti.
2. P0: audit PR #32, sicurezza, migrazioni e release gates; mantenere main protetto.
3. P0: test fisici contapassi e reward security.
4. P0: schema/backend/ledger e test end-to-end in ambiente non produttivo.
5. P0: IP/legal/fiscalità/privacy/minori.
6. P1: completamento verticale dei prodotti e dei giochi effettivamente pubblicabili.
7. P1: partner, monetizzazione, localizzazione e distribuzione.
8. Release: pilot controllato solo dopo gate, senza confondere beta, store submission e lancio internazionale.

## 6. Stato e prossima azione
Il controllo corrente ha già una pipeline CI in corso sullo stesso head: iOS e Android non hanno ancora concluso. Il prossimo checkpoint deve aggiornare gli esiti e avviare immediatamente la correzione di eventuali failure. Le attività live/finanziarie restano bloccate dalle autorizzazioni e dalle dipendenze legali/tecniche.

## 7. Definizione di completamento dell'intero ecosistema
Un prodotto/modulo è concluso solo se:
- implementato e integrato nel percorso utente reale;
- backend e dati persistenti corretti, isolati e protetti;
- test automatici e manuali pertinenti superati;
- accessibilità, localizzazione, performance e compatibilità verificate;
- costi, ricavi, licenze, privacy, sicurezza e compliance controllati;
- supporto, backup, monitoring e recovery disponibili;
- release evidence e approvazioni registrate.

L'ecosistema è concluso solo quando ogni divisione e prodotto nell'ambito approvato ha uno stato verificato e i gate trasversali sono chiusi. Un documento, un mock, un concept o una CI parzialmente verde non sono prova di completamento.


## Addendum operativo — checkpoint repository 26/12/2026

Questo addendum prevale sui numeri/head dello snapshot iniziale nella sezione 2, senza cancellarne la cronologia.

- PR #32: OPEN, DRAFT, NOT MERGED; head verificato dopo le correzioni append-only: `5d6760083aa7f57e96ddeb0aecb74c2d62a6e81f`; 588 file modificati; 2.324 commit ahead e 2 behind rispetto a `main`; stato compare `diverged`. Nessun merge eseguito.
- Quattro workflow sul nuovo head sono stati avviati: dependency security verification e product workspace checks IN_PROGRESS; native app validation IN_PROGRESS (job expo-check); cross-platform checks PENDING al momento del controllo. Non dichiarare la CI verde.
- Il commit di correzione policy giochi `45a7d7c61a20608ea61c004e2f1d3356f8962ce3` ha aggiunto un addendum in `games/FACTORY.md` che ritira le soglie storiche errate 20M main launch e 6,5M mini-games. La fonte attiva resta `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md` e `games/catalog-policy.json`.
- La documentazione di recovery e il changelog sono stati aggiornati con l'evento `CASHUP-20261226-006`.
- La ricerca nel repository per i tre titoli del pacchetto HTML (Atelier Chef Express, Orbital Lab, Studio & Loft) e per i due nomi file non ha restituito corrispondenze. Non è stato possibile integrare quei sorgenti HTML nel codice repository in questo passaggio: il pacchetto ZIP deve essere disponibile come file sorgente effettivamente leggibile.
- Parallelizzazione consentita: audit e test indipendenti, documentazione, UI isolate, catalogo e localizzazione. Serializzare schema/RLS, contratti API, ledger, migration history e release branch. Nessuna attività live, spesa o provider senza autorizzazione.


## Addendum successivo — esito CI parziale e riallineamento PR (26/12/2026)

- Il head documentale PR #32 è ora `a9a677b8a958645167cd71e13b1986cd71570b7e`; il head di codice con workflow rilevati è `5d6760083aa7f57e96ddeb0aecb74c2d62a6e81f`.
- Sul head di codice: security e product-workspaces SUCCESS; Expo-check SUCCESS; Android release CANCELLED; cross-platform non conclusa, con alcuni job in corso e test finanziario, ordini/resi/settlement e iOS project/bundle cancellati. La CI completa non è verde.
- PR #32 e PR #41/#42/#43 risultano OPEN/DRAFT/non merged e `mergeable=false` allo snapshot. Prima di ogni merge occorre riallineare le basi e verificare conflitti/checks sullo stesso head.
- Questo stato sostituisce il precedente “in progress” generico dell'addendum operativo; non costituisce release o approvazione al merge.
