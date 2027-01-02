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
