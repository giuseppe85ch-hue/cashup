# CASHUP — Addendum di avanzamento verificato: CI, BRAIN e sicurezza
**Data:** 15 dicembre 2026  
**Riferimento applicativo:** PR #28, commit `b53df3bb938b0f28a3b206ee3927dcd83ed294c2`  
**Riferimento archivio:** PR #29, branch `archive/master-history-2026-12-15`.

## 1. WebView e preview: correzione confermata nel branch
- `App.js` usa `EXPO_PUBLIC_CASHUP_URL` se valorizzata; in assenza mantiene `https://cashup-859.pages.dev/` come origine di produzione.
- La whitelist e il controllo di navigazione della WebView derivano dall'origine configurata.
- Il workflow Android QA imposta la preview del branch e attende il marker `cashup-native-steps-bridge=v2` prima di generare l'APK.
- La preview Cloudflare del branch è stata costruita con successo; Web/PWA validation è passata.
- Questo elimina il disallineamento precedente tra APK QA e sito preview. Non dimostra ancora il funzionamento sul telefono fisico e non è un deploy di produzione.

## 2. CI — risultati associati ai run corretti
Commit: `b53df3bb938b0f28a3b206ee3927dcd83ed294c2`.
- Run `49431798065`, CASHUP native app validation:
  - Expo check: SUCCESS.
  - Catalog validator, sintassi plugin nativo, mini-giochi, modulo cloud progress, compatibilità Expo e Expo Doctor: SUCCESS.
  - Android release: in esecuzione all'ultimo controllo, fase `Build release APK`; verifica bundle, upload artifact e avvio emulatore ancora pendenti.
  - Nessun artifact APK disponibile all'ultimo controllo.
- Run `49431798063`, CASHUP cross-platform checks:
  - Web/PWA validation: SUCCESS.
  - iOS project/bundle validation: in esecuzione all'ultimo controllo, dipendenze in installazione; esito finale non disponibile.
- Non confondere questi risultati con test fisici Android/iOS, certificazione store o deploy produzione.

## 3. BRAIN — revisione live delle istruzioni
Progetto Supabase `fzcricigqqpzcujrenkf`, regione `eu-west-1`, stato `ACTIVE_HEALTHY`.
- 550 record `public.brain_agents`; 550 specifiche `private.brain_agent_specs`.
- 287 profili `approval_required`, 263 `read_only`; tutti ancora `planned` / `designed`.
- Tutti i 550 hanno input contract, output contract, confini e acceptance test; tutti hanno allowlist strumenti vuota, spesa massima 0 EUR e nessun provider/modello assegnato.
- Le 27 missioni core più brevi sono state ampliate alla versione 2.
- Verifica successiva: 550 missioni sopra la soglia minima; zero missioni, confini o test di accettazione brevi; 550 profili designed, zero validated/staged/operational.
- Aggiunta la carta `docs/CASHUP_BRAIN_AGENT_OPERATING_CHARTER_2026-12-15.md` con mandato universale, input/output, limiti, divieti, regole di reparto e rollout graduale.
- Autonomia disattivata, emergency stop attivo, spesa automatica 0 EUR, approvazione umana per attività finanziarie e ad alto rischio. Il pilota AI consultivo resta disabilitato senza autorizzazione di budget e provider.

## 4. Audit sicurezza Supabase — interpretazione dei warning
- Tutte le 20 tabelle rilevate mantengono RLS attivo; le policy su `public.brain_agents` limitano l'accesso al founder autenticato e la tabella privata delle specifiche nega l'accesso diretto ai ruoli API.
- I tre RPC `cashup_claim_verified_ad_reward`, `cashup_claim_verified_mission` e `cashup_record_app_visit` sono SECURITY DEFINER e compaiono nell'advisor. L'ispezione mostra `auth.uid()` obbligatorio, dati vincolati all'utente autenticato, `search_path` fisso e grants espliciti solo a `authenticated` (anon non può eseguirli). Il warning è documentato; non revocare alla cieca funzioni necessarie al flusso app.
- Il claim reward usa row lock e `claimed_at` per impedire doppi accrediti; il webhook verifica HMAC e gestisce duplicati tramite chiave evento univoca.
- Restano da eseguire test end-to-end con provider reale/secret configurato, replay, idempotenza e ledger. Non dichiarare rewarded ads o premi operativi prima di tali test.
- Leaked-password protection Auth risulta disattivata; nessun upgrade è stato eseguito. Verificare disponibilità sul piano attuale prima di qualsiasi modifica.

## 5. Riproducibilità dipendenze — nuovo difetto da chiudere
- Nel branch esaminato `package-lock.json` non è presente.
- Il workflow usa `npm install`; versioni con range semver possono risolversi diversamente tra run.
- Prima della release: generare e committare un lockfile coerente, controllare le dipendenze, passare a `npm ci` in CI e verificare una build pulita. Non inventare a mano il lockfile.

## 6. Gate ancora aperti
- APK QA e test su emulatore; installazione e test fisico su Xiaomi Poco M7.
- Test contapassi reale, falsi positivi, background, batteria, force-stop, reboot, cambio giorno/fuso e permessi.
- iOS validation e successivi test fisici; iscrizione Apple Developer e store submission restano separati.
- Privacy policy, termini, export/cancellazione account e strategia per FK `NO ACTION`.
- HMAC/reward end-to-end, backup/restore e revisione policy RLS continuativa.
- 1.000 giochi completi QA-passed: obiettivo non raggiunto; 10 prototipi e 20.000 concept non equivalgono a 1.000 giochi completi.
- Nessun merge, deploy produzione, spesa, upgrade o contratto autorizzato/eseguito in questo aggiornamento.
