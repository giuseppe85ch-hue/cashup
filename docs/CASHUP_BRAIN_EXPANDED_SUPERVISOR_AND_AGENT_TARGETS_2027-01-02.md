# CASHUP BRAIN — espansione profili specialistici e supervisori

Data: 2 gennaio 2027

## Nuovi target richiesti
- Supervisori virtuali: **1.000.000.000.000.000.000**.
- Incremento specialisti richiesto: **1.000.000.000.000.000.000.010** aggiuntivi rispetto al precedente target di 990.000.000.000; target specialistico complessivo risultante: **1.000.000.000.000.000.990.010**.

## Precisione numerica
Questi valori superano Number.MAX_SAFE_INTEGER di JavaScript. Il codice li rappresenta quindi come stringhe decimali canoniche e usa BigInt solo per i calcoli aritmetici del manifest. Nessun conteggio viene convertito in Number per i totali o per la distribuzione. Gli iteratori di campionamento accettano solo quantità entro Number.MAX_SAFE_INTEGER; non tentano di iterare materialmente l'intero target.

## Distribuzione e salvaguardie
I manifest ripartiscono matematicamente i profili sulle 33 divisioni, con resto distribuito in ordine deterministico. Tutti i profili sono designed/disabled, senza strumenti, budget EUR 0 e non materializzati. I supervisori hanno ruoli di governance e dichiarano di supervisionare profili sintetici soltanto.

## Limite operativo
Sono cataloghi virtuali e manifest aritmetici, non agenti AI attivi, supervisori in esecuzione o worker concorrenti. Nessuna scrittura Supabase, migrazione, deploy, provider AI, autonomia o spesa è stata attivata. Il sistema reale richiede una coda durevole, worker autenticati, limiti di concorrenza, budget e autorizzazioni.

## Test
Test aggiunti per i totali esatti tramite BigInt, somma delle 33 quote, campionamento limitato e invarianti di disabilitazione/assenza strumenti/budget zero. La CI sull'head finale deve essere verificata.


## Append-only update — target identico richiesto il 2 gennaio 2027
- Target specialisti virtuali: `900000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000` (9 seguito da 500 zeri; 501 cifre).
- Target supervisori virtuali: `900000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000` (identico, 9 seguito da 500 zeri; 501 cifre).
- I due valori sono mantenuti come stringhe decimali e convertiti in BigInt soltanto per i calcoli esatti delle quote sulle 33 divisioni.
- Questo aggiornamento modifica il target di catalogo, non crea processi agentici né avvia worker. I profili restano virtuali, disabled, senza strumenti e con budget EUR 0.
- Esecuzione parallela: il piano delle 33 divisioni e dei 7 track trasversali resta la matrice di assegnazione; il worker attuale gestisce soltanto task deterministici allowlisted, batch massimo 5. La coda SQL e il secret worker non sono attivati in produzione; non risultano task reali inseriti né worker in esecuzione.
- Nessun deploy, migrazione live, provider AI, spesa o autonomia è autorizzato da questo aggiornamento. La validazione CI sull'head risultante è necessaria prima di ogni ulteriore gate.


## Append-only update — target simbolico 9 seguito da 100 miliardi di zeri (2 gennaio 2027)
- Target agenti specialistici e target supervisori: **identici**, entrambi rappresentati in forma compatta come `9e100000000000`, cioè esattamente (9 \times 10^{100.000.000.000}), equivalente a 9 seguito da 100.000.000.000 zeri.
- Non viene generata una stringa fisica con 100 miliardi di zeri e non vengono materializzati record o processi a tale scala. La forma compatta è la rappresentazione canonica del target.
- Distribuzione esatta sulle 33 divisioni: poiché (10^N \equiv 1 \pmod{33}) per (N=100.000.000.000), il resto è 9. Le prime 9 divisioni ricevono simbolicamente (q+1), le altre 24 ricevono (q), dove (q=3(10^N-1)/11). Le espressioni sono conservate come stringhe, senza tentare di espanderle.
- Il codice e i test verificano l'uguaglianza dei due target, le 33 quote simboliche e le salvaguardie: profili disabled, nessuno strumento, budget EUR 0, non materializzati.
- Questo aggiornamento riguarda esclusivamente la scala del catalogo. Non avvia agenti AI o supervisori reali, non crea worker, non inserisce task e non avvia esecuzione concorrente. Il worker disponibile resta limitato ai task deterministici allowlisted e a batch massimi di 5.
- Nessuna migrazione Supabase, secret, provider AI, autonomia, spesa o deploy è stata attivata. L'esecuzione effettiva in parallelo richiede ancora queue/worker configurati e autorizzazione esplicita per l'ambiente.
