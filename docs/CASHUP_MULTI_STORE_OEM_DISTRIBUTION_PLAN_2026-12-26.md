# CASHUP — piano distribuzione Android OEM, store e Apple
Data: 26/12/2026
Branch: `integration/cashup-main-sync-2026-12-24`
Stato: piano operativo e gap audit; non equivale a iscrizione store, approvazione o pubblicazione.

## 1. Obiettivo di copertura
Preparare CASHUP per Android multi-OEM, iOS/iPadOS e Web/PWA, senza creare build o applicazioni separate per ogni marca quando la stessa app Android è compatibile. La distribuzione effettiva dipende da account sviluppatore, policy, test, firma, disponibilità geografica e revisione di ciascuno store.

## 2. Canali da presidiare
| Canale | Dispositivi/mercati | Azione e prerequisiti |
|---|---|---|
| Google Play | Android globale; include normalmente Motorola, Samsung, Xiaomi/Redmi/POCO, OPPO/OnePlus/realme, vivo, Sony, ASUS e altri dispositivi certificati | Account Play Console, scheda, dichiarazioni, target API/policy correnti, AAB firmato, Play App Signing, test e review. |
| HUAWEI AppGallery | Huawei/Honor secondo compatibilità e mercati | Account HUAWEI Developer verificato, AppGallery Connect, scheda/localizzazioni, firma e test APK/AAB. Verificare universal APK e split APK generati dall'AAB. Auditare dipendenze Google Play Services; integrare HMS solo per servizi che CASHUP decide davvero di usare. |
| Samsung Galaxy Store | Dispositivi Samsung compatibili | Samsung account, Seller Portal e status commerciale richiesto per la distribuzione; scheda, test, firma e review. Canale secondario rispetto a Play. |
| Xiaomi GetApps | Mercati/dispositivi Xiaomi, Redmi e POCO dove disponibile | Verificare onboarding publisher, disponibilità per paese, requisiti e formato accettato; non presumere che la presenza su Play sostituisca la pubblicazione OEM. |
| OPPO App Market / OPPO Open Platform | OPPO e mercati regionali | Verificare account sviluppatore, disponibilità internazionale, requisiti tecnici, privacy e review regionali. |
| vivo App Store / vivo Open Platform | vivo e mercati regionali | Verificare onboarding e paesi supportati, pacchetto, firma e review. |
| Honor App Market | Dispositivi Honor e mercati supportati | Verificare portale developer e requisiti correnti; valutare separatamente dipendenze Google/HMS in base ai dispositivi/mercati. |
| Mercati Android regionali (es. Tencent MyApp e altri store cinesi) | Cina e mercati specifici | Workstream separato: localizzazione completa, ICP/obblighi locali ove applicabili, privacy/data residency, licenze, contenuti, pagamento locale e onboarding publisher. Non attivare senza due diligence normativa. |
| Apple App Store | iPhone e iPad | Apple Developer Program, App Store Connect, bundle ID, certificati/provisioning, build iOS firmata, TestFlight, privacy nutrition labels, metadata, screenshot, review. |
| Web/PWA CASHUP | Browser desktop/tablet/mobile, anche dove gli store OEM non sono disponibili | Dominio, HTTPS, manifest/service worker, installabilità, fallback browser, privacy/cookie, monitoraggio e supporto. |

## 3. Chiarimento Motorola e Amazon
- Motorola non richiede un'app distinta né uno store Motorola universale: la via ordinaria è la stessa app Android distribuita su Google Play, con QA su dispositivi Motorola reali. Altri canali sono eventuali e dipendono dal mercato.
- Amazon Appstore per dispositivi Android mobili è stato dismesso il 20 agosto 2025 e non è un canale da pianificare per nuovi rilasci CASHUP su smartphone Android. L'ecosistema Amazon per Fire TV/Vega è un percorso distinto e non va confuso con la distribuzione Android mobile.

## 4. Evidenze repository rilevate il 26/12/2026
- `app.json`: Expo app CASHUP, versione 1.0.0, Android package e iOS bundle ID `com.cashup.mobile`, iPad support dichiarato.
- `eas.json`: profilo Android preview produce APK; profilo production configura Android App Bundle (AAB) e auto-increment.
- `.github/workflows/native-app-check.yml`: `expo-check` e build Android release APK con verifica bundle, artifact e installazione/avvio su emulatore Pixel 2. Non contiene un job iOS build/TestFlight né test OEM Huawei/Samsung/Motorola.
- `.github/workflows/android-apk-matrix.yml`: matrix APK per arm64-v8a, armeabi-v7a e x86_64; workflow limitato ai push su branch `feature/**`, non è prova di AAB firmato pronto per gli store.
- `package.json`: dipendenze Expo/React Native e plugin health/Health Connect; non risulta una dipendenza HMS esplicita nella sezione dependencies esaminata. Va verificato il funzionamento dei percorsi core senza Google Play Services, specialmente su Huawei.
- Snapshot CI: run native `51983518132`; `expo-check` SUCCESS, `android-release` IN_PROGRESS durante il controllo. Launch-core `51983518103` SUCCESS; dependency security `51983518118` SUCCESS. Non dichiarare la build completata finché il job e l'artifact non sono verificati.

## 5. Gap P0/P1 per chiudere la distribuzione
1. Produrre AAB Android production firmato, verificare certificato/keystore e conservazione sicura delle credenziali; non committare segreti.
2. Aggiungere pipeline store AAB separata dall'APK di test; verificare package ID, versionCode, min/target SDK, ABI, permessi, manifest, simboli e checksum.
3. Testare AAB su Google Play internal/closed testing; verificare install/update, deep link, login, account deletion, notifiche, WebView, sensore passi, background e ripristino sessione.
4. Testare Huawei AppGallery: AAB e universal/split APK, avvio senza GMS, login, push e Steps; decidere se integrare HMS e per quali servizi. Non sostituire i provider di pagamento senza una decisione separata.
5. Eseguire matrice fisica OEM con almeno un Huawei recente senza GMS, un Samsung, un Motorola, uno Xiaomi/POCO e un OPPO/vivo; coprire versioni Android supportate, RAM bassa, permessi negati, battery optimization e aggiornamento.
6. Creare pipeline iOS reale: macOS/Xcode, bundle signing, archive IPA, upload TestFlight e smoke test su iPhone/iPad. La validazione Expo/JS non equivale a build iOS.
7. Preparare schede store riusabili e localizzate: nome, descrizione breve/lunga, categorie, icona, screenshot per form factor, feature graphic ove richiesta, support URL, privacy policy, contatti, content rating, data safety/privacy declarations, age rating e release notes.
8. Completare policy e conformità: GDPR/cookie, account deletion, permessi Health/Steps, tracking/ads, minori, pagamenti/IAP e disclosure affiliate. Dichiarare solo funzioni effettivamente operative.
9. Registrare account publisher e verifiche identità per ciascun portale; controllare titolarità del package/bundle ID e coerenza del nome sviluppatore.
10. Web/PWA: test browser/device, manifest, service worker, offline fallback, accessibilità, performance, canonical domain e pagina di supporto.
11. Rilasciare per ondate: internal QA → closed/beta → review store → rollout graduale → monitoraggio crash/ANR e rollback. Ogni store ha submission e review indipendenti.

## 6. Gate e limiti
- Nessuna pubblicazione o invio in review è stato effettuato con questo audit.
- Nessun account developer, costo, contratto, acquisto SDK o servizio è stato attivato.
- Il proprietario deve completare personalmente registrazioni, verifica identità, accettazione contratti e pagamenti degli account, oltre alle approvazioni esplicitamente richieste dai portali.
- Nessuna build è definita pronta solo perché la CI compila un APK: servono firma di distribuzione, AAB/IPA appropriato, test sui dispositivi e conformità.
- Amazon Appstore Android mobile è escluso dal piano attuale per cessazione del servizio.
- Priorità: Google Play + Huawei AppGallery + Web/PWA; Samsung Galaxy Store e altri OEM in parallelo dopo i prerequisiti; iOS in parallelo non appena account/certificati Apple sono disponibili.

## 7. Fonti ufficiali consultate
- Google Play: https://support.google.com/googleplay/android-developer/answer/9859152
- Android App Bundle / Play upload: https://developer.android.com/studio/publish/upload-bundle
- Huawei AppGallery create app: https://developer.huawei.com/consumer/en/doc/doccenter-distribution/agc-help-createapk-0000001912873100/
- Huawei AppGallery release: https://developer.huawei.com/consumer/en/doc/agc-release_app
- Huawei AAB test: https://developer.huawei.com/consumer/en/doc/AppGallery-connect-Guides/agc-appsigning-aabtest-0000001059321484
- Samsung Galaxy Store: https://developer.samsung.com/galaxy-store/prepare.html
- Apple App Store submission: https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app/
- Apple App Store Connect workflow/TestFlight: https://developer.apple.com/help/app-store-connect/get-started/app-store-connect-workflow/
- Amazon Android Appstore discontinuation: https://developer.amazon.com/apps-and-games/blogs/2025/02/upcoming-changes-to-amazon-appstore-for-android-devices-and-coins-program
