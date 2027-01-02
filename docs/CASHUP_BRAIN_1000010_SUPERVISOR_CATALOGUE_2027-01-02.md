# CASHUP BRAIN — catalogo supervisori virtuali

Data: 2 gennaio 2027

## Obiettivo
Aggiungere **1.000.010 profili supervisore virtuali** al disegno BRAIN, separati dal catalogo specialistico da 990 miliardi. Distribuzione deterministica sulle 33 divisioni: 30.304 profili per le prime 11 divisioni e 30.303 per le restanti 22.

## Compiti previsti
I profili rappresentano ruoli di supervisione e controllo: coordinamento divisionale, qualità, sicurezza, integrazione, compliance, release, affidabilità, audit, rischio e performance. Sono ruoli di governance e non esecutori autonomi.

## Gerarchia logica
- Supervisori di divisione: controllano coerenza, backlog, dipendenze e criteri di accettazione della propria divisione.
- Supervisori trasversali: controllano integrazione, sicurezza, privacy, release, dati, costi e QA tra divisioni.
- Coordinamento: segnala conflitti e prepara report; non approva spese, deploy, migrazioni live, pagamenti o attivazioni.

## Salvaguardie e limiti
Tutti i profili sono designed, disabled, senza strumenti, con budget EUR 0. Il catalogo è generato lazy e non materializza un milione di righe né crea record Supabase. Ogni profilo dichiara di supervisionare esclusivamente profili sintetici. Nessun provider AI, worker, queue persistente o autonomia è stato attivato. La supervisione reale richiede infrastruttura, identità worker, autorizzazioni, code persistenti, test di sicurezza e approvazioni esplicite.

## Verifica
Il test controlla manifest, somma e distribuzione esatta, ID campione e invarianti di disabilitazione/assenza strumenti/budget zero. La CI sul commit finale deve essere eseguita prima di dichiarare PASS.
