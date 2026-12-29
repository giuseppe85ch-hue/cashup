# CASHUP — audit differenziale webhook rewarded ads
**Data:** 26 dicembre 2026  
**Ambito:** confronto read-only tra Edge Function live e sorgente del branch.

## Evidenze
- Supabase live: `cashup-ad-reward-verify` ACTIVE v1, `verify_jwt=false`.
- Il sorgente live usa una firma HMAC del provider, ma non controlla un timestamp firmato né una finestra temporale anti-replay.
- Sorgente branch `supabase/functions/cashup-ad-reward-verify/index.ts`, blob SHA `63f7390d947504810582b275094405d9b666ebb1`: richiede header `x-cashup-timestamp`, include il timestamp nella stringa canonica HMAC, limita la validità a 300 secondi, limita il payload a 16 KB e tratta gli errori DB come 500.
- Il branch è quindi più restrittivo del webhook live. La funzione live non è stata aggiornata durante questo audit.
- L'app home esaminata non contiene un SDK ads rilevato; la schermata Rewards dichiara le disponibilità future e i punti Steps sono sospesi. Le tabelle live degli eventi ads, verifiche missione e ledger punti avevano zero righe nello snapshot.

## Decisione di sicurezza
- Nessuna monetizzazione/ads deve essere attivata nel primo rilascio gratuito.
- Non inviare callback rewarded ads e non concedere punti da eventi ads finché provider, integrazione, test anti-replay e gate commerciali non sono autorizzati e verificati.
- Prima di un futuro uso, allineare la funzione live alla versione branch, eseguire test positivi/negativi (firma errata, timestamp scaduto/futuro, replay, duplicato, payload eccessivo) e verificare la configurazione dei segreti. Ogni deploy resta soggetto ad autorizzazione esplicita.
- Nessun deploy, secret read/write, provider o modifica live è stata effettuata.
