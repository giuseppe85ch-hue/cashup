# CASHUP — Fabbrica interna dei giochi: piano operativo

## Decisione vincolante
CASHUP progetta, programma, realizza, testa e mantiene internamente i propri giochi. Non acquistare produzione di giochi da studi, freelance o creator. Nessun costo, abbonamento, asset pack, servizio cloud o contratto ricorrente viene attivato senza approvazione esplicita del fondatore.

Decisione aggiornata e vincolante al 24 dicembre 2026: catalogo principale di 25.000.000 di giochi CASHUP distinti e completi; gate di lancio di almeno 20.000.000 di giochi principali completi, funzionanti, testati e approvati; tutti i mini-giochi completi e collaudati al lancio in una sezione separata, esclusi dal conteggio principale. Il target numerico di 6.500.000 mini-giochi è provvisorio perché la sua conferma primaria diretta non è stata recuperata. Questi sono obiettivi approvati, non risultati raggiunti. La precedente cifra di 2.000.000 di schede e 1.000 giochi al lancio è superata e resta soltanto nella cronologia. Fonte normativa: `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md` e `games/catalog-policy.json`.

## Regole per non confondere quantità e qualità
- Un gioco conta nei target di lancio solo quando è installabile/eseguibile, giocabile dall'inizio alla fine, salvabile dove previsto, testato e approvato. Concept, prototipi, scaffold e varianti procedurali non contano.
- Una variazione di colore, titolo, velocità o parametro non è un gioco distinto.
- I giochi devono avere meccaniche, obiettivi, livelli, contenuti o modalità sostanzialmente differenti.
- Ogni gioco deve superare controlli funzionali, accessibilità dichiarata, prestazioni, sicurezza, privacy, compatibilità e diritti sui contenuti.
- Se un lotto non supera i test, si corregge e non si pubblica per rispettare artificialmente una scadenza.

## Fabbrica interna: componenti comuni
Costruire gradualmente una base condivisa, senza scegliere o pagare nuove piattaforme prima di aver verificato ciò che il repository già usa:
1. Scheda standard del gioco: ID, nome, descrizione, genere, età, durata, piattaforme, lingua, controlli, accessibilità, stato, versione e test.
2. Runtime comune: avvio, pausa, riavvio, schermata istruzioni, stato partita, punteggio e gestione errori.
3. Componenti riutilizzabili: timer, livelli, griglie, carte, quiz, parole, obiettivi, inventario, progressi, classifiche e salvataggi.
4. Sistema grafico coerente CASHUP e asset originali creati internamente; usare solo audio/font/asset con diritti verificati.
5. Strumenti di authoring per configurare livelli e contenuti senza copiare codice in ogni gioco.
6. Test automatici per regole, punteggi, salvataggi, dimensioni schermo, input e regressioni.
7. Catalogo e dashboard con contatori separati: idea, concept, prototipo, sviluppo, QA, pronto, pubblicato.

## Ordine di produzione
### Fase 0 — Verifica tecnica
- Esaminare struttura attuale di app, Arcade, framework, routing, componenti, test e pipeline CI.
- Identificare i quattro prototipi esistenti e distinguere ciò che è riutilizzabile da ciò che è solo dimostrativo.
- Verificare che ogni gioco sia raggiungibile dall'app e funzioni su schermi piccoli.
- Non riscrivere il motore prima di aver verificato il codice esistente.

### Fase 1 — Primo lotto interno
Portare i prototipi esistenti a qualità di gioco e costruire un primo lotto di 20 esperienze distinte:
1. Reflex: reazione con difficoltà regolabile.
2. Memory: memoria visiva con griglie e modalità accessibile.
3. Math: sfide matematiche per fasce di difficoltà.
4. Quiz: quiz a categorie, con contenuti verificati.
5. Parole: trova-parole e vocabolario.
6. Anagrammi: ricomposizione di parole.
7. Sudoku: puzzle numerici con aiuti opzionali.
8. Nonogram: puzzle logico a griglia.
9. Sequenze: riconoscimento di schemi.
10. Tangram: composizione di figure.
11. Carte: memoria e abbinamento.
12. Scacchi: esercitazione e puzzle, senza premi in denaro.
13. Dama: partite e livelli.
14. Labirinti: percorsi generati e verificati.
15. Pianeta: quiz e missioni scientifiche.
16. Geografia: mappe, capitali e bandiere con modalità inclusive.
17. Musica: ritmo e riconoscimento di pattern originali/licenziati.
18. Cucina: gestione ricette e sequenze di preparazione simulate.
19. Città: mini-gestionale di costruzione e risorse.
20. Corse: prova a tempo arcade con controlli semplici.

Questo elenco è un backlog di sviluppo, non una dichiarazione che i 20 giochi siano già implementati. Prima si completa e testa un gioco, poi si passa al successivo.

### Fase 2 — Lotti per famiglie
- Lotto A: puzzle, parole, quiz e logica.
- Lotto B: arcade, abilità e ritmo.
- Lotto C: tavolo, carte e strategia.
- Lotto D: creatività, educazione e scienza.
- Lotto E: simulatori e gestionali.
- Lotto F: motori, sport e attività outdoor.
- Lotto G: avventura, narrazione e giochi di ruolo.
- Lotto H: cooperativi, social e multiplayer, dopo aver verificato moderazione, sicurezza e costi server.
- Lotto I: esperienze accessibili, offline e a basso consumo dati.
- Lotto L: giochi lunghi con campagne, progressione e salvataggi.

## Scheda minima di accettazione per ogni gioco
- Si avvia e non presenta blocchi o errori critici.
- Istruzioni comprensibili e tutorial completabile.
- Regole, punteggi, vittoria/sconfitta e riavvio verificati.
- Si può mettere in pausa quando appropriato; nessuna penalità per pause normali.
- Interfaccia adattabile a telefoni piccoli e grandi.
- Controlli alternativi, testo leggibile e opzioni di accessibilità pertinenti.
- Salvataggi e progressi coerenti, se previsti.
- Nessun asset o contenuto senza diritti verificati.
- Nessuna chat aperta o interazione non moderata nei giochi per minori.
- Nessuna pubblicità comportamentale rivolta ai minori; acquisti e monetizzazione conformi.
- Test automatici e prova manuale documentati.
- Solo dopo l'approvazione lo stato diventa "pronto".

## Controllo dei costi
- Preferire prima strumenti e infrastruttura già presenti nel progetto.
- Non attivare piani a pagamento, servizi di AI a consumo, server multiplayer, marketplace di asset o licenze commerciali senza preventivo e autorizzazione.
- Le funzioni online in tempo reale si sviluppano solo dopo una stima del costo per utente e un piano anti-abuso.
- Preferire single-player e asincrono per i primi lotti, quando ciò riduce costi e rischi senza peggiorare l'esperienza.
- Tenere un registro delle spese previste, una tantum e ricorrenti.

## Prossimo passo tecnico
Prima di scrivere nuovi giochi, eseguire un audit del codice attuale e della pipeline. Il primo intervento deve essere piccolo e verificabile: rendere solido un gioco già presente, aggiungere test automatici e documentare il modello riutilizzabile. Non dichiarare completato un gioco finché la build e i test non lo dimostrano.

## Stato
Piano operativo interno. Le quantità dei lotti descritti nelle fasi sono backlog e non risultati realizzati. I target quantitativi vigenti sono esclusivamente quelli riportati nella sezione Decisione vincolante e in `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md`. Ogni avanzamento va registrato con commit, test e stato effettivo.
