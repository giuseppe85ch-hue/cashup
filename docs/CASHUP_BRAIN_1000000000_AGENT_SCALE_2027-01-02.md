# CASHUP BRAIN — target capacità catalogo 1.000.000.000 profili
Data: 2 gennaio 2027

## Significato del target
Il target richiesto è un miliardo di definizioni sintetiche e deterministiche di profili specialistici, distribuite sulle 33 divisioni CASHUP. Il codice genera i profili lazy e produce un manifest compatto: non crea un miliardo di oggetti in memoria e non inserisce un miliardo di righe in Supabase. Non significa un miliardo di agenti AI distribuiti, attivi, autonomi o concorrenti.

## Distribuzione
- Totale: 1.000.000.000 definizioni virtuali.
- 33 divisioni: 30.303.030 o 30.303.031 profili per divisione.
- ID, ruolo e divisione sono assegnati deterministicamente.
- Tutti i profili: lifecycle designed, enabled=false, allowlist strumenti vuota, budget EUR 0.
- Il manifest descrive il totale senza materializzarlo; l'iteratore produce singole definizioni on demand.

## Verifiche automatizzate
- Il test esegue la validazione streaming completa dei campioni da 100.000 e 1.000.000.
- Verifica il target 100M e 1B con somme esatte, distribuzione su 33 divisioni, invarianti di sicurezza e ID campione deterministici.
- Non è un benchmark di throughput, concorrenza o capacità di modelli.

## Confine produzione
Ultima baseline Supabase verificata: 550 profili planned, zero task. Nessun record sintetico è stato scritto. Nessuna migration, deployment, attivazione provider/worker, spesa o modifica dell'autonomia è stata eseguita. Emergency stop resta attivo, autonomia disabilitata e tetto spesa automatica EUR 0.

## Passaggi necessari per agenti reali
1. Coda durevole con claim atomico, lease, heartbeat e completamento idempotente.
2. Identità worker e credenziali isolate server-side.
3. Scheduling equo e limiti globali/per divisione, rate, token e budget.
4. Staging con provider simulato, test di recupero e prove di carico misurate.
5. Approvazione esplicita di provider, regione dati, quote, concorrenza, budget e responsabile rollback.

Il miliardo è un target di catalogo/capacità progettuale, non un'affermazione che un miliardo di agenti sia in esecuzione.
