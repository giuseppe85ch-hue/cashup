# CASHUP — Audit tecnico 360° e gate di lancio
Data verifica: 14 dicembre 2026
Branch verificato: feature/cashup-200k-games-200-launch
Commit verificato: 0a1c90392114c6c183be8abd232be1bbbe2cb294
Ambito: repository GitHub, CI GitHub Actions, schema e controlli Supabase, documentazione e build/configurazione applicativa.

## Esito sintetico
CASHUP è un prototipo web/PWA con backend Supabase e shell mobile Expo. Non è ancora pronto per un lancio commerciale completo né per promettere premi, cashback o pagamenti. Il controllo web/PWA del commit esaminato è riuscito; Expo Doctor e il controllo compatibilità dipendenze sono riusciti. Il job Android release è stato annullato durante setup-android e iOS project/bundle risulta ancora in coda. Nessun test su dispositivi fisici o approvazione degli store è dimostrato da questi risultati.

## Problemi e azioni prioritarie

### P0 — Bloccanti prima di premi, pagamenti e lancio commerciale
1. **Contapassi e anti-frode non convalidati end-to-end.** È già stato osservato un falso conteggio di movimenti del braccio. La documentazione NATIVE_STEPS dichiara che il valore letto da Health Connect/HealthKit non è prova anti-manomissione e che i punti sono sospesi. Azione: mantenere premi e riscatti disabilitati; testare la fonte dati reale su più dispositivi e verificare duplicazioni, aggregazioni, data locale, permessi, revoche e aggiornamenti. Non considerare sufficiente la sola lettura dell'aggregato.
2. **Ricompense e wallet sono dimostrativi/non attivi.** La UI stessa dichiara saldo dimostrativo, premi non attivi e wallet senza transazioni. Azione: nessuna promessa economica o saldo spendibile prima di ledger, riconciliazione, limiti, antifrode, termini e test end-to-end.
3. **Privacy e conformità pre-lancio da completare.** Nel tree principale esaminato non risultano pagine pubbliche dedicate a privacy policy, termini, contatto/supporto e richiesta/cancellazione account. La UI contiene registrazione email, dati profilo, preferenze, passi e funzioni native. Azione: inventario dati/SDK e flussi reali, policy coerente, diritti e retention, cancellazione account e dati, consenso e dichiarazioni Play/App Store. Richiede revisione legale/privacy qualificata prima della distribuzione.
4. **iOS e Android non ancora provati come release candidate su dispositivi fisici.** I job osservati sono: Web/PWA success; Expo check success; Android release cancelled durante setup-android (i passaggi successivi sono stati saltati); iOS bundle queued. Azione: completare build, installazione pulita, test su device, test permessi, aggiornamenti, offline e crash prima della submission.

### P1 — Correzioni tecniche e coerenza necessarie
5. **Conteggi catalogo discordanti.** README e pagina web descrivono 10.000 concept, il validator verifica 20.000 concept e il catalog-index riporta 10.000; il piano categorie indica 600 categorie ma solo 100 con contenuti. Alcuni metadati dichiarano 7.000 titoli. Azione: una sola fonte di verità generata automaticamente; separare concept, prototipi, giochi completi QA e giochi pubblicati. I 1.000 giochi completi al lancio restano un obiettivo, non uno stato dimostrato.
6. **Catalogo giochi non equivale a giochi giocabili.** README e UI dichiarano quattro prototipi giocabili; il catalogo è composto da concept. Azione: registro per gioco con stato, build, piattaforme, licenze, test e QA; contare al lancio soltanto giochi completi e verificati.
7. **Dipendenze non riproducibili in modo rigoroso.** Nel tree esaminato non compare un package-lock.json; package.json usa range semver caret per Supabase JS. I workflow eseguono npm install. Azione: generare e committare lockfile, preferire npm ci in CI, verificare audit dipendenze e aggiornamenti controllati.
8. **PWA da completare per esperienza di produzione.** Il manifest ha un solo asset icona e non risultano nel markup esaminato i metadati iOS dedicati/apple-touch-icon, pagina offline dedicata, flusso di aggiornamento visibile e test documentati di ripristino cache. Azione: completare icone e metadati, fallback offline, strategia cache/versioning, avviso aggiornamento e matrice dispositivi.
9. **Esperienza web ancora ridotta.** Home mostra funzioni future o dimostrative (negozi, premi, wallet, inviti); le notifiche sono preferenze salvate, mentre l'invio effettivo è dichiarato non attivo nel testo UI. Azione: etichettare con precisione funzioni disponibili/in sviluppo e non mostrare aree vuote come servizi già lanciati.
10. **Identificatori app.** app.json usa com.cashup.mobile per Android e iOS. Il TWA storico usa un package distinto. Azione: inventario definitivo di package/bundle ID, dominio, assetlinks e proprietà degli account store prima della pubblicazione; non cambiare identificatori dopo la pubblicazione senza piano.

### P2 — Sicurezza e qualità da monitorare
11. **Supabase Auth leaked-password protection disattivata.** Attivare il controllo delle password compromesse e definire una policy password appropriata.
12. **Tre funzioni SECURITY DEFINER segnalate dal linter.** Verifica SQL effettuata: le funzioni richiedono auth.uid() non nullo, limitano le righe all'utente autenticato e hanno search_path fissato a pg_catalog, auth, pg_temp. ACL attuale mostra EXECUTE a postgres e authenticated, non ad anon/PUBLIC. Le funzioni sembrano endpoint intenzionali per claim atomico di ricompense già verificate e conteggio visite. Non revocare alla cieca: mantenere test di ownership, idempotenza, transazioni e MFA dove necessario; riesaminare ogni modifica.
13. **Tredici indici segnalati come non usati.** Non eliminarli solo sulla base dell'attuale basso traffico. Raccogliere statistiche dopo il lancio e verificare piani query, vincoli e carico.
14. **Webhook ad reward.** La Edge Function usa verify_jwt=false ma verifica una firma HMAC SHA-256 prima di inserire l'evento; questa è una configurazione webhook possibile, non prova da sola che l'integrazione sia pronta. Verificare segreto configurato senza esporlo, provider reale, firma sul payload canonico, replay protection/unique constraint, limiti e test di duplicazione. Nessun provider deve essere considerato attivo finché la verifica end-to-end non è conclusa.

## Controlli positivi osservati
- Tutte le tabelle pubbliche restituite da list_tables hanno RLS abilitato.
- Il controllo CI Web/PWA del commit esaminato è passato.
- Il job Android release è stato annullato durante setup-android; il job iOS bundle risulta ancora in coda.
- Expo Doctor e controllo dipendenze Expo sono passati.
- Le funzioni SECURITY DEFINER esaminate hanno search_path fissato e controlli auth.uid() / ownership.
- Le funzioni di ricompensa attualmente scrivono punti solo dopo verifica server-side; i punti non sono comunque convertibili in denaro o premi attivi.

## Piano di chiusura
1. Congelare premi, wallet e claim economici.
2. Chiudere i P0: contapassi, privacy/cancellazione, sicurezza auth e test device.
3. Correggere coerenza catalogo, lockfile, PWA e UX.
4. Completare build Android/iOS e test automatici + manuali su dispositivi.
5. Validare un MVP commerciale reale con partner/cliente e costi variabili documentati.
6. Preparare store listing, screenshot, classificazione età, dichiarazioni privacy e supporto.
7. Rilascio progressivo, monitoraggio, backup e rollback verificato.
8. Solo dopo i gate, rendere la PR pronta per revisione e richiedere approvazione separata per merge e pubblicazione.

## Regole di controllo
- Nessuna spesa, canone, contratto, esclusiva o garanzia minima senza approvazione specifica.
- Nessun premio in denaro finanziato da CASHUP; eventuali premi solo partner-finanziati e sostenibili.
- Nessuna affermazione di 1.000 giochi pronti finché non esistono 1.000 build complete con QA.
- Nessuna pubblicazione o merge automatico come conseguenza di un'approvazione generica.
- Ogni correzione deve avere test e prova verificabile.

## Correzioni applicate nel branch dopo l'audit
- Aggiornato `.github/workflows/native-app-check.yml`: Android SDK action da v3 a v4 e `cancel-in-progress: false`, così i controlli nativi non vengono annullati automaticamente da un nuovo commit sullo stesso branch.
- Allineato `games/catalog-index.json` a 20.000 concept in 19 file effettivi; escluso dal conteggio l'archivio legacy `catalog-1000.json`.
- Allineato `games/catalog-350-categories-plan.json` a 20.000 concept attuali, 600 categorie e obiettivo separato di 1.000 giochi completi/QA al lancio.
- Aggiornato README con il numero corretto di concept, file e tipo di build Android.
- Rafforzato `scripts/validate-games.mjs`: oltre a ID univoci e 20.000 concept, ora verifica coerenza del catalog index, conteggi per file, intervalli ID e metadati del piano categorie.
- Aggiunta diagnostica locale delle origini Health Connect/HealthKit nella schermata Steps: raggruppa i campioni per origine dati e non invia il dettaglio al backend. È diagnostica, non un filtro automatico né una soluzione anti-frode; serve a identificare la fonte che genera falsi passi su un dispositivo reale.
- Aggiornata `NATIVE_STEPS.md` con le modalità di verifica e le limitazioni della diagnostica.

## Limiti di configurazione che non posso cambiare senza piano/permessi
- Supabase documenta la protezione contro password compromesse come disponibile dal piano Pro in su. Il progetto è sul piano Free: non è stata attivata e non verrà avviato un upgrade o un costo senza consenso. Fonte: https://supabase.com/docs/guides/auth/password-security
- Le tre funzioni SECURITY DEFINER sono mantenute perché sono RPC intenzionali per claim verificati e visite, con controllo dell'utente autenticato e search_path fissato. Il linter le segnala perché gli utenti autenticati possono eseguirle: serve mantenere test di ownership, idempotenza e replay prima di aprire i premi; non revocarle senza sostituire i flussi.

## Verifica aggiuntiva 360° — catalogo, contapassi e Supabase
- Controllati i 19 file elencati nell'indice: i due lotti verificati contengono 9.000 e 11.000 record; ciascun file ha il numero di record e il primo/ultimo ID coerenti con l'indice. L'indice totalizza 20.000 concept e 600 categorie.
- Il piano categorie dichiara 100 categorie già popolate e 500 pianificate; l'obiettivo di 1.000 giochi giocabili al lancio resta un obiettivo, non un risultato raggiunto.
- La diagnostica HealthKit/Health Connect usa `queryQuantitySamples`, API presente nella versione `@appeeky/expo-healthkit 0.4.2`; la query ora non impone un limite artificiale di 5.000 campioni, per non troncare le origini giornaliere. La schermata mostra nome e identificativo origine.
- Verificati i tre RPC SECURITY DEFINER: `anon` non può eseguirli; `authenticated` può eseguirli intenzionalmente. Le funzioni controllano `auth.uid()`, limitano la lettura alla riga dell'utente, richiedono stato `verified` e `claimed_at IS NULL` per i claim, e hanno `search_path` fissato a `pg_catalog, auth, pg_temp`. Le tabelle di verifica concedono agli utenti autenticati soltanto SELECT con policy per proprietario; non hanno INSERT/UPDATE per l'utente. Il RPC visite limita i conteggi e assegna zero punti. Non revocare questi RPC senza sostituire i flussi CASHUP.
- Supabase Issues restituisce due avvisi di sicurezza: protezione password compromesse disattivata e tre funzioni SECURITY DEFINER eseguibili da utenti autenticati. Il secondo avviso è intenzionale e documentato sopra, ma va mantenuto sotto revisione; il primo richiede una funzione di piano non disponibile nel piano Free, nessun upgrade è stato effettuato.
- I 13 avvisi sugli indici non utilizzati non sono stati rimossi: l'uso è basso/inesistente nella fase iniziale e la rimozione richiede misurazioni di carico reali, non un'eliminazione indiscriminata.

## Blocco rilascio privacy e cancellazione account — confermato
- Il repository non contiene ancora una privacy policy pubblica, termini/condizioni o una pagina/azione per la cancellazione account. La schermata Profilo offre registrazione, accesso e logout, ma non cancellazione.
- Tutte le 19 tabelle dello schema `public` restituite da Supabase hanno RLS attivo.
- La cancellazione Auth non è ancora pronta: diverse relazioni verso `auth.users` usano `NO ACTION` e bloccherebbero la cancellazione finché esistono dati in `brain_approvals`, `brain_audit_log`, `brain_memory`, `brain_settings` o `brain_tasks`. Altre tabelle usano CASCADE o SET NULL.
- Prima di aggiungere il flusso definitivo occorre definire e testare la politica di eliminazione/anonymizzazione per dati BRAIN e audit, commissioni e click affiliati, progressi, punti, preferenze, MFA e sessioni. Non ho cancellato dati né modificato vincoli in produzione.
- Gate obbligatorio: endpoint server-side autenticato e recente ri-autenticazione, conferma esplicita dell'utente, cancellazione/anonymizzazione transazionale e verifica end-to-end; pagina web esterna di richiesta cancellazione; policy privacy con titolare, contatti, finalità, basi giuridiche, fornitori, trasferimenti e tempi di conservazione verificati. Non pubblicare documenti legali con dati inventati o segnaposto.
- La presenza di RLS su tutte le tabelle è positiva, ma non sostituisce la revisione delle policy per ogni tabella e dei flussi di cancellazione.
