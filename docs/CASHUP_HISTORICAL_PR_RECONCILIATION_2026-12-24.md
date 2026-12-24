# CASHUP — riconciliazione PR storiche e lacune di integrazione
**Data:** 24 dicembre 2026  
**Ramo esaminato:** `integration/cashup-main-sync-2026-12-24`  
**Scopo:** evitare perdita di lavoro e distinguere codice presente, codice assente, migrazioni storiche e funzioni non verificate. Nessun merge, deploy o migrazione live.

## 1. PR #1 — CASHUP BRAIN
- Branch sorgente: `cashup-brain-setup`; 41 file modificati nella PR storica.
- Il controllo dell'albero del ramo d'integrazione mostra che la directory `brain/` e i relativi file non sono presenti nel ramo PR #32. Non considerare BRAIN integrato nel repository di lavoro solo perché i moduli AI/BRAIN compaiono nel registro ecosistema.
- La PR sorgente contiene console fondatore, architettura runtime, catalogo 550 agenti, threat model, piano IP, release gates, 15 migrazioni SQL e query di verifica.
- La documentazione della PR #1 riferisce migrazioni 0001–0015 applicate sul progetto Supabase e 550 ruoli planned/550 specifiche designed; si tratta di evidenza storica del 19 novembre, da riconciliare con schema e migration history live attuali prima di qualunque nuova migrazione.
- Il runtime agenti non risulta distribuito: 0 attivi, provider/modelli non assegnati, strumenti consentiti vuoti, budget 0 €. La console e i file BRAIN non devono essere pubblicati senza protezione Access/MFA AAL2, header verificati e test.
- Decisione tecnica: preservare integralmente la PR #1 come fonte storica separata; preparare una portatura selettiva dei documenti e della dashboard nel ramo principale solo dopo review di sicurezza e confronto con la configurazione Cloudflare. Non cherry-pickare alla cieca `app.js`, `index.html`, `package.json`, `sw.js`, `_headers` o le migrazioni.

## 2. PR #3 — Steps nativo e progressi giochi/media
- Branch sorgente: `cashup-native-steps`; 9 file modificati.
- Sette percorsi sono già presenti nell'albero PR #32; due file restano assenti: `GAME_PROGRESS.md` e `database/player_progress_saves.sql`.
- La documentazione storica dichiara che le tabelle `player_game_progress` e `player_content_progress` furono applicate a Supabase il 19 novembre, con RLS/FORCE RLS e policy owner-scoped. L'interfaccia non era ancora collegata alle API.
- Prima di portare lo SQL nella struttura attuale: verificare se le tabelle esistono ancora, confrontare migration history e definizioni live, controllare duplicazioni con `games/cloud-progress.js` e migrazioni in `supabase/migrations`, quindi testare RLS. Non rieseguire la DDL in produzione.
- Il progresso client non è prova di punteggio competitivo né autorizza premi o pagamenti.

## 3. PR #25 — Diagnostica contapassi
- Branch sorgente: `diagnostic/native-pedometer-sensor`; 6 file modificati.
- Il workflow storico `.github/workflows/pedometer-diagnostic.yml` non è presente nel ramo PR #32; il suo scopo è in parte coperto dal workflow nativo attuale, da `NATIVE_STEPS.md` e da `test:native-steps`.
- Il workflow storico usa Node 20, `npm install` e APK debug; non copiarlo senza aggiornamento a Node 22, `npm ci`, URL preview corretta e protezione degli artifact.
- La diagnostica hardware resta non risolta sul Poco M7: campione 20 passi reali → 38 conteggiati. Occorrono prove fisiche; premi disattivati.

## 4. PR #26 e #19 — Gate unificato storico
- PR #26 contiene il workflow `.github/workflows/unified-release-gate.yml`, non presente nel ramo PR #32.
- La struttura corrente usa workflow separati: `native-app-check.yml`, `cross-platform-check.yml` e `dependency-security-verification.yml`. Questi eseguono già test distinti e più specifici.
- Non aggiungere il vecchio gate in parallelo: rischierebbe doppie build, installazioni non riproducibili (`npm install` invece di `npm ci`) e conflitti di concorrenza. Usarlo come riferimento per verificare che nessun controllo utile sia andato perso.
- PR #26 e #19 hanno un file workflow ciascuna non presente nel ramo, ma la loro funzione è parzialmente sostituita dalla pipeline corrente.

## 5. PR #7 e #6 — Compilazione iOS Simulator
- Il workflow storico `.github/workflows/ios-simulator-build.yml` non è presente nel ramo PR #32.
- La pipeline corrente `cross-platform-check.yml` esegue prebuild iOS ed export del bundle JavaScript, ma non compila il target nativo Xcode Simulator né produce un artefatto .app.
- Lacuna identificata: aggiungere un controllo nativo simulator non firmato, usando Node 22, `npm ci`, workspace/scheme rilevati dal progetto e `CODE_SIGNING_ALLOWED=NO`. Questo non equivale a IPA firmato, TestFlight o pubblicazione App Store e non richiede dichiarare conclusa l'iscrizione Apple Developer.
- Il vecchio workflow Node 20/ `npm install` non va ripristinato tale e quale; il controllo va portato nella pipeline attuale e testato.

## 6. PR #10 — Monetizzazione e lancio internazionale
- La riconciliazione è in `docs/CASHUP_PR10_INTERNATIONAL_COMMERCIAL_RECONCILIATION_2026-12-24.md`.
- I documenti sorgente sono preservati sotto `docs/archive/pr10-source/`, inclusa la pagina partner HTML. Le copie archiviate sono storiche e non pubblicate.
- La PR #10 resta aperta e non unita; il suo contenuto non va perso né trattato come partner/ricavi attivi.

## 7. Stato generale delle PR
- PR #32 è la sola integrazione principale corrente, ancora draft e non unita.
- PR #28: 433/434 file si sovrappongono a PR #32; il solo file non sovrapposto è il registro 120 monetizzazioni, che è già nel ramo PR #32. PR #28 non è mergeable; non unirla separatamente.
- PR #27: tutti i 13 percorsi modificati sono già presenti nel ramo PR #32; mantenere distinti concept e giochi completi.
- PR #29, #16, #15, #13, #12, #8 e #5: i percorsi modificati risultano presenti nell'albero PR #32; controllare i contenuti correnti prima di chiudere le PR storiche.
- PR #10: 7 percorsi unici oltre al registro di sviluppo sovrapposto; fonti preservate in archivio.
- PR #1 e PR #3 contengono lacune specifiche da riconciliare; PR #25/#26/#7 hanno workflow storici non presenti, ma sostituiti solo in parte.

## 8. Ordine di completamento
1. Chiudere la pipeline CI sul commit finale stabile; non generare nuovi commit durante la build.
2. Integrare nella pipeline iOS la compilazione nativa simulator non firmata e conservare l'artefatto.
3. Verificare in sola lettura schema Supabase live e migration history per BRAIN e progressi giochi; confrontare con gli SQL storici.
4. Portare i file BRAIN come archivio/documentazione prima, e solo dopo la review integrare console e codice attivo con Cloudflare Access/MFA.
5. Confrontare le tabelle progressi giochi e collegare le API in modo owner-scoped, senza usarle per premi o ranking finanziari.
6. Completare i test fisici del contapassi sul Poco M7.
7. Aggiornare privacy/termini e cancellazione account; test E2E su account sacrificabile.
8. Richiedere revisione PR e approvazione del titolare prima di qualsiasi merge, deploy o migrazione live.

## 9. Confini
Questo audit non esegue merge, cherry-pick, deploy, migrazioni live, account deletion, attivazione di agenti, contatti commerciali, spese o contratti. La presenza di una migrazione in un branch non dimostra che debba essere riapplicata al progetto live.
