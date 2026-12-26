# CASHUP — recupero archivi Library e decisioni storiche iniziali
Data: 25 dicembre 2026  
Origine: archivio Library CASHUP, pacchetti ZIP caricati 17–18 novembre 2026 e varianti duplicate caricate 9 dicembre.

## 1. Perimetro ZIP ispezionati
Sono stati elencati e ispezionati tutti i 15 ZIP della Library:
- `CASHUP_Android_Project.zip`
- `CASHUP_Android_Source.zip`
- `CASHUP_backend_starter.zip` e `CASHUP_backend_starter(1).zip`
- `CASHUP_mobile_supabase_v2.zip` e variante `(1)`
- `CASHUP_mobile_v1.zip` e variante `(1)`
- `CASHUP_pacchetto_completo_avvio.zip`
- `CASHUP_piano_lancio_globale.zip` e variante `(1)`
- `CASHUP_v2_prototipo.zip` e variante `(1)`
- `CASHUP_web_prototype.zip` e variante `(1)`

Risultato: gli archivi sono starter app, sorgenti Android/Expo, prototipi web, documenti di avvio e piani. Non contengono le 16 migration SQL applicate al database tra 19/11 e 14/12. Gli archivi mobile e i prototipi non contengono una directory migrations. Il backend starter e il pacchetto completo contengono soltanto schemi iniziali.

## 2. SQL iniziali recuperati — non sono la baseline live
### 2.1 `CASHUP_backend_starter/schema.sql` (17/11)
Schema iniziale per profiles, affiliate_clicks, commissions, reward_budget, points_ledger, daily_steps e reward_redemptions, con RLS/policies e trigger profilo. Il README precisa che non è backend operativo, non importa commissioni e non gestisce premi/pagamenti reali.

### 2.2 `CASHUP_pacchetto_completo/database/schema_iniziale.sql` (17/11)
Schema iniziale per profiles, points_ledger, daily_steps, affiliate_clicks e commissions, con policy iniziali. Non contiene le migrazioni successive, i 550 agenti BRAIN, le tabelle reward/engagement attuali o il modello commerce/financial.

Questi due SQL sono artefatti storici utili per ricostruire l'evoluzione, ma **non** devono essere applicati al progetto live né presentati come dump/migration baseline.

## 3. Decisioni e roadmap del 17/11 — fotografia storica
Il pacchetto completo iniziale conserva:
- piattaforme Android e iOS;
- CASHUP STEPS e soglie 1.000/3.000/5.000/8.000/10.000 passi → 10/30/50/80/100 punti, massimo 100 punti al giorno;
- premi previsti: cashback, gift card e sconti;
- ricavi ipotizzati: affiliate, pubblicità premiata, offerte locali, sponsorizzazioni;
- nessuna partnership considerata attiva senza accordo approvato;
- nessun rapporto punti/euro fissato;
- dati salute da raccogliere con permessi/consenso e minimizzazione;
- roadmap storica MVP → passi reali → ricavi/premi → conformità/lancio.
Queste sono decisioni e piani storici, non la definizione completa dell'attuale CASHUP.

## 4. Piano lancio globale iniziale — fotografia storica
`CASHUP_piano_lancio_globale.zip` conserva:
- interfaccia multilingua, valuta/Paese/fuso orario, offerte filtrate per Paese;
- attivazione partner/premi solo dopo approvazione locale;
- piano operativo iniziale con pilota Italia e espansione country-by-country;
- checklist privacy, RLS, sicurezza, account deletion, HealthKit/Health Connect, contratti affiliate e copertura premi;
- obiettivo economico ipotetico di 25.000 € netti personali/mese e scenari di margine per utente, esplicitamente non garantiti e non dati di mercato.
La successiva visione utente di CASHUP è diventata più ampia: ecosistema completo e ambizione globale, senza limitarsi a MVP o a un solo Paese. Restano comunque necessari controlli normativi, fiscali, pagamenti, pubblicità e partner per ogni giurisdizione prima di attivare operazioni commerciali locali. L'obiettivo economico da 25.000 € è conservato come storico, non assunto come target attuale senza nuova conferma.

## 5. Altri archivi
- Android Project: progetto Gradle/Java iniziale e workflow APK; non è il build Android attuale.
- Android Source: starter Expo/React Native.
- Mobile Supabase v2: app mobile, servizi account/wallet/steps e client Supabase; non include migration SQL.
- Mobile v1: app demo precedente.
- CASHUP v2 e web prototype: prototipi HTML.
- Le varianti con suffisso `(1)` sono duplicati/ri-upload successivi da non confondere con nuove versioni funzionali senza confronto contenuti.

## 6. Conclusione di recupero archivistico
- 15 ZIP elencati e ispezionati.
- Due SQL iniziali recuperati e conservati come storia.
- Nessun archivio ZIP Library contiene le 16 migration SQL applicate al database live.
- Nessun backup completo del database è stato trovato.
- Nessun file storico è stato cancellato o sovrascritto.
