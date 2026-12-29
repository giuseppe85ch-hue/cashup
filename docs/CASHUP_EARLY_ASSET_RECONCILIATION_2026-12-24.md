# CASHUP — riconciliazione degli asset iniziali e dei pacchetti sorgente
**Data di ispezione:** 24 dicembre 2026  
**Fonti:** Library CASHUP ZIP, XLSX e HTML; pacchetti materializzati e aperti nel runtime.  
**Stato:** audit documentale dei file elencati; non equivale a verifica dell'intera Library o del codice live.

## 1. Pacchetto di lancio globale
`CASHUP_piano_lancio_globale(1).zip` contiene README, requisiti MVP, modello economico, piano di lancio globale e checklist.
- Descrive un prototipo/pacchetto di pianificazione, non app pubblicata né servizio operativo.
- Propone strategia "global-ready, country-by-country", Italia come primo mercato pilota, attivazione commerciale per Paese dopo verifiche legali/fiscali/tecniche/partner.
- Questa è una raccomandazione storica contenuta nel pacchetto, non una sostituzione della visione dell'utente di un ecosistema globale completo. Le verifiche legali e la disponibilità dei partner restano obbligatorie in ogni Paese; non autorizzano a restringere arbitrariamente il perimetro di prodotto.
- Il documento riporta 1.000 passi=10 punti, 10.000=100 e limite 100 punti/giorno, con rapporto punti/euro non definito. È una regola iniziale/prototipale, non una conversione monetaria approvata.
- La checklist copre login, cancellazione, ledger, RLS, scritture server-side atomiche/idempotenti, privacy/salute, partner, finanziamento premi, supporto e pubblicazione: sono gate, non funzioni dichiarate completate.

## 2. Modello economico XLSX
`CASHUP_piano_economico(1).xlsx` contiene tre fogli:
- **Simulazione:** 10.000 utenti attivi mensili, ricavo medio 0,50 €/utente/mese, 40% ricavi destinati ai premi, 500 € costi operativi, 300 € marketing, 100 € altri costi/commissioni. Le formule calcolano incasso, budget premi, costi e risultato pre-imposte.
- **Scenari:** prudente 1.000 utenti × 0,20 €; base 10.000 × 0,50 €; crescita 50.000 × 0,70 €, con costi mensili ipotetici 250/900/3.000 €.
- **Assunzioni:** tutti i valori sono esempi modificabili, non ricavi garantiti né previsioni; il budget premi è limitato agli importi incassati; risultato pre-imposte non equivale al netto personale.
**Classificazione:** simulazione storica non approvata come budget o previsione corrente. La quota premi del 40% non è una decisione vigente e non deve autorizzare cashback finanziato da CASHUP. La regola attuale è che premi/cashback devono essere coperti da partner e fondi effettivamente incassati e riconciliati. La ripartizione 30/25/20/15/10 si applica agli utili distribuibili dopo costi, imposte e riserve obbligatorie, non ai ricavi.

## 3. Android WebView wrapper iniziale
`CASHUP_Android_Project.zip` è un wrapper Android nativo minimale che apre `https://cashup-859.pages.dev/` in WebView.
- package `com.cashup.app`, minimo Android 8 / API 26.
- Non include sensori passi, notifiche push, premi offline o funzioni native; l'APK doveva essere prodotto da GitHub Actions e non era incluso.
- Non confonderlo con una app Android completa né con la successiva PWA/TWA o con gli APK debug successivamente caricati.

## 4. Mobile v1 Expo
`CASHUP_mobile_v1(1).zip` è uno scheletro Expo / React Native con schermate Home, Steps, Negozi, Premi, Profilo.
- README dichiara esplicitamente assenti account/backend, database, passi reali, Apple Health, Health Connect, pagamenti, affiliate e premi riscattabili.
- `app.json` usa `it.cashup.app`; SDK e dipendenze dichiarate in quel pacchetto sono storiche e vanno verificate prima di ogni build.
- È sorgente iniziale, non binario installabile.

## 5. Mobile v2 con Supabase
`CASHUP_mobile_supabase_v2(1).zip` contiene Expo SDK 54 / React Native 0.81.4, Supabase JS 2.57.0, Auth email/password, lettura profilo e ledger.
- `steps.js` restituisce `steps:null`, `source:not_connected`: non legge sensori, HealthKit o Health Connect.
- Supabase Auth configura `persistSession:false`; README richiede persistenza sicura con SecureStore prima del rilascio.
- Il client wallet legge `points_delta` e `reason`; il backend starter SQL usa `points` ed `entry_type`: mismatch schema/client da riconciliare prima dell'uso.
- Nessuna scrittura finanziaria dal client; niente service_role key nell'app; nessun payout, partner o cashback attivo.

## 6. Backend starter
`CASHUP_backend_starter(1).zip` contiene schema per profiles, affiliate_clicks, commissions, reward_budget, points_ledger, daily_steps e reward_redemptions, con RLS.
- Le scritture finanziarie devono passare da funzioni server protette.
- Solo commissioni effettivamente pagate possono finanziare il budget premi; pending/approved non sono fondi disponibili.
- 100 punti/die e rapporto punti/euro non definito sono parametri iniziali.
- Mancano funzioni server, webhook firmati, idempotenza, audit completo, backup, hardening, integrazione app e revisione legale/fiscale.

## 7. Prototipo web e V2
`CASHUP_web_prototype(1).zip` e `CASHUP_v2_prototipo(1).zip` sono prototipi HTML responsive.
- Steps simulato; saldo wallet dimostrativo; negozi/offerte illustrative.
- Non leggono sensori né Apple Health/Health Connect; non hanno backend/auth/commissioni/pagamenti reali nel pacchetto.
- Le schermate non dimostrano l'esistenza di un sistema economico operativo.

## 8. Incongruenze da mantenere tracciate
1. Le prime regole demo 1.000 passi=10 punti e massimo 100 punti/giorno non definiscono valore in euro.
2. Il modello XLSX ipotizza premi pari al 40% dei ricavi; non è approvato e confligge con il vincolo attuale di non finanziare premi a carico CASHUP.
3. Il mobile v2 wallet usa campi diversi dallo schema SQL starter; non usare insieme senza migrazione/revisione.
4. Le versioni mobile v1/v2, wrapper WebView, prototipo web e PWA/TWA sono generazioni diverse. Non sono un'unica build coerente.
5. Le indicazioni "MVP" e pilota Italia sono raccomandazioni/documenti storici; non sostituiscono la richiesta dell'utente di preservare l'ecosistema completo. Le attivazioni per Paese devono comunque rispettare leggi, valute, dati, pagamenti, promozioni e partner locali.

## 9. Stato di completamento dell'audit asset
Aperti e analizzati in questa tranche: piano lancio globale ZIP, mobile v1 ZIP, mobile Supabase v2 ZIP, backend starter ZIP, prototipo V2 ZIP, web prototype ZIP, Android wrapper ZIP, pacchetto avvio ZIP e XLSX economico. Restano da confrontare integralmente le copie/varianti duplicate, gli APK debug, i prototipi HTML singoli, le immagini brand e gli altri file Library con i file del repository. Non dichiarare l'intero archivio storico riconciliato.


## 10. Stato Supabase storico e riconciliazione con audit live successivo
- La scheda tecnica Library del 19/11/2026 registrava Supabase Free, 550 profili agenti pianificati, nessuna Edge Function installata e nessun fattore MFA TOTP verificato in quel momento; segnalava inoltre assenza di backup automatici sul piano Free e impossibilità di produrre un dump completo dal solo telefono.
- L'audit live del 24/12/2026 è più recente: 20 tabelle applicative, RLS su tutte, 16 anche FORCE RLS, quattro senza FORCE RLS; 16 migrazioni nella history, con divergenza sulle migrazioni BRAIN iniziali; quattro Edge Functions live (BRAIN status, AI review, free planner, ad reward verify). Il webhook ad reward usa HMAC ma secret/provider non verificati e nessun evento live osservato. Non è corretto dire che nessuna Edge Function esista oggi: la nota 19/11 è uno snapshot storico superato.
- Le funzioni SQL `cashup_claim_verified_ad_reward`, `cashup_claim_verified_mission` e `cashup_record_app_visit` esistono; i warning SECURITY DEFINER vanno coperti da test. Il webhook pubblicitario non prova che il provider o le campagne siano attivi.
- MFA: la scheda 19/11 non vedeva TOTP; l'audit 24/12 elenca una migrazione MFA AAL2 ma non certifica l'effettivo fattore TOTP registrato sull'account. Stato account MFA da verificare live; non inferire.
- Backup: la scheda 19/11 dichiara che il piano Free non aveva backup automatici e che non era stato prodotto dump completo. Non esiste in questa tranche prova di un backup/restore verificato successivo.


## Addendum Library e binari (24/12/2026)

L'inventario paginato completo della Library ha restituito 102 file. Sono presenti 15 ZIP (9 contenuti unici; 6 copie identiche), 7 HTML (una coppia identica), 4 APK debug (3 contenuti unici; `app-debug.apk` e `cashup-steps-debug.apk` identici), 32 PNG, 36 JPEG, 2 PDF, 2 XLSX, 3 TXT e 1 JSON. I 9 contenuti ZIP unici sono stati ispezionati; il pacchetto `CASHUP_Android_Source.zip` contiene solo una schermata/demo Expo e placeholder Steps/rewards/payments, senza Health Connect. `tap-rush.html` è un mini-game locale di 30 secondi con localStorage e senza backend/anti-cheat/premi, quindi non è release-verified. SHA-256 e lista file in `docs/CASHUP_LIBRARY_INVENTORY_2026-12-24.md`. Gli APK restano debug artifacts, non release certificate.
