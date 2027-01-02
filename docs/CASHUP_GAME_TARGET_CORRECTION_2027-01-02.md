# CASHUP — correzione vincolante dei target giochi
Data: 2 gennaio 2027
Stato: correzione append-only dei target di catalogo; non è una dichiarazione di produzione completata.

## Target corretti
- Catalogo principale: **30.000.000 giochi completi** come obiettivo esplicito corrente.
- Catalogo mini-games: **25.000 mini-giochi**, separati dal catalogo principale.
- Entrambi i cataloghi restano espandibili: i target sono soglie minime, non limiti massimi.

## Regola di conteggio
Un elemento conta come gioco completo soltanto quando:
1. è un gioco distinto, non una variante duplicata o una scheda descrittiva;
2. è implementato e realmente giocabile;
3. supera i test funzionali e i controlli QA pertinenti;
4. ha evidenza verificabile collegata alla versione consegnata.

Concept, backlog, prompt, template, mockup e prototipi non verificati devono restare conteggiati separatamente. Non vanno sommati ai giochi completi.

## Assegnazione
I target restano assegnati alle divisioni 04 (Games — main catalogue) e 05 (Mini-games — separate catalogue), con supervisione trasversale T0, T1, T2, T4 e T6. La produzione deve procedere per pipeline parallele indipendenti, con integrazione e QA per lotto.

## Stato operativo e limiti
Il piano delle 33 divisioni e il planner dry-run sono presenti nel branch `feature/brain-15000-agent-expansion-2027-01-02`. Il planner genera incarichi e template, ma non avvia worker né accoda task. Al momento di questa correzione non risultano agenti AI autonomi effettivamente attivi; non dichiarare lavoro in background o quantità prodotte senza log, commit, test e prove verificabili.

Nessun provider AI, costo, secret, worker live, migration Supabase o deploy produzione viene attivato da questa correzione. Tali attivazioni richiedono i gate e le autorizzazioni già definiti.

## Append-only note
Questa nota corregge le precedenti indicazioni numeriche di 25.000.000 / 20.000 mini-games. Per il lavoro corrente prevalgono 30.000.000 giochi principali e 25.000 mini-games, con conteggi separati fra concept, prototipi, giocabili e release-verified.
