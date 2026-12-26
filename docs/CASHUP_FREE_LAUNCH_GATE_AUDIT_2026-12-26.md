# CASHUP — audit del perimetro gratuito e dei gate di lancio
**Data:** 26 dicembre 2026  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Riferimento codice verificato:** commit `229d9d6baa7ba4e3ea35d5af401a98c470ecd97c`  
**Tipo:** verifica repository e Supabase in sola lettura; nessuna modifica a produzione.

## 1. Superficie visibile del primo rilascio
- La home mostra il saldo come dimostrativo e dichiara che i premi non sono attivi.
- CASHUP Steps espone il conteggio, ma i punti risultano esplicitamente **SOSPESI** finché i passi non sono verificati; la sezione Steps indica che i premi collegati restano sospesi.
- La sezione Rewards presenta buoni regalo e sconti come disponibilità futura e cashback come non attivo.
- Il Wallet dichiara saldo dimostrativo, nessun denaro e nessuna transazione.
- La scheda CASHUP GAMES è stata rimossa dal percorso di accesso del primo rilascio e sostituita da una descrizione che la conserva nella roadmap.
- Nella versione di `index.html` esaminata non è stato trovato un riferimento testuale a checkout, pagamento o SDK pubblicitario. Questo controllo è limitato a tale file e non certifica ogni asset o dipendenza del repository.

## 2. Verifica Supabase live
Progetto `fzcricigqqpzcujrenkf`:
- `cashup-account-delete`: ACTIVE v1, `verify_jwt=true`. La funzione usa JWT, verifica che l'utente autenticato corrisponda allo user_id confermato, revoca le sessioni e poi elimina l'account. Il test statico esiste; il test runtime con account usa-e-getta resta da eseguire. Nessun account reale è stato eliminato.
- `cashup-ad-reward-verify`: ACTIVE v1, `verify_jwt=false`; il sorgente richiede una firma HMAC del provider e valida provider/evento/utente/placement/punti. Il callback pubblico non equivale a un SDK pubblicitario nell'app. Nessun SDK pubblicitario è stato rilevato nel file home esaminato.
- Tre funzioni `SECURITY DEFINER` risultano eseguibili da `authenticated`: `cashup_claim_verified_ad_reward`, `cashup_claim_verified_mission`, `cashup_record_app_visit`. La revisione delle definizioni mostra controlli su `auth.uid()`; le prime due richiedono un evento/verifica con stato `verified`, non ancora reclamato, e bloccano la riga durante il claim. La funzione di visita restituisce esplicitamente zero punti. I warning Supabase restano da chiudere con test e revisione ACL; non sono stati revocati grants alla cieca.
- Conteggi live al momento della verifica: `cashup_ad_reward_events` = 0 righe; `cashup_mission_verifications` = 0; `points_ledger` = 0. Nessun premio o punto risulta registrato in queste tabelle nello snapshot.
- Warning Auth: leaked-password protection disabilitata. Non è stata modificata la configurazione.

## 3. Documenti legali e privacy
- `privacy.html` è esplicitamente una bozza. Mancano identità e recapiti del titolare, indirizzo privacy, tabella di conservazione, basi giuridiche definitive, verifica dei fornitori/ruoli, trasferimenti e conferma delle effettive raccolte.
- `terms.html` è esplicitamente una bozza. Mancano identità e recapiti del gestore, legge applicabile, foro/ADR e revisione legale.
- Non è corretto trasformare queste pagine in documenti definitivi senza dati del titolare e verifica professionale. Sono quindi un gate P0 prima della pubblicazione pubblica/Play Store.

## 4. Gate ancora aperti
1. Test runtime cancellazione account con account usa-e-getta e verifica delle righe collegate/foreign key.
2. Decisione e correzione della leaked-password protection, dopo aver verificato l'impatto sul flusso di autenticazione.
3. Revisione ACL delle tre funzioni SECURITY DEFINER e test di isolamento; nessuna revoca automatica.
4. Privacy e termini completati con dati reali, inventario dati/fornitori e verifica legale.
5. QA fisico del contapassi e continuità in background/riavvio; nessun punto o premio deve dipendere da un totale client non verificato.
6. Build Android AAB firmata e verificata, test Play interno/chiuso, scheda store e dichiarazioni Data safety coerenti.
7. Verifica finale che funzioni commerciali, ads, acquisti, cashback e payout siano assenti o disattivati nel pacchetto di rilascio.

## 5. Vincoli rispettati
- Nessuna migrazione o modifica Supabase live.
- Nessun deploy aggiuntivo, provider, pagamento, payout, cashback, acquisto, spesa o contratto.
- Nessun merge in main, invio in review o pubblicazione.
- CASHUP GAMES resta nella roadmap e fuori dal percorso critico iniziale.
- Questa verifica è un audit tecnico, non una certificazione legale, fiscale o di sicurezza completa.
