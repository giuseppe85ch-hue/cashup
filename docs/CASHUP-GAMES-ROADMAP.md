# CASHUP GAMES — riepilogo idee e roadmap

## Obiettivi correnti e stato verificabile — 22 dicembre 2026

- **Catalogo principale:** ambizione aperta oltre 25.000.000 di giochi completi originali, senza limite massimo prefissato.
- **Gate di lancio principale:** almeno 20.000.000 di giochi completi, realmente giocabili, testati e approvati singolarmente prima del lancio.
- **Mini-giochi:** catalogo separato, escluso dal conteggio principale; obiettivo di lancio 6.500.000 mini-giochi completi e testati.
- **Stato attuale catalogo principale:** 20.000 concept indicizzati; non sono 20.000 giochi completi.
- **Stato attuale prototipi:** 16 prototipi giocabili censiti; non sono certificati come release di produzione.
- **Stato attuale mini-giochi:** 20.000 concept indicizzati e 0 mini-giochi verificati come giocabili.
- **Tassonomia di famiglia:** 100 categorie ampie che classificano 345 famiglie di gioco.
- **Indice di scoperta dettagliato:** 1.000 record distinti: 100 categorie esistenti/autoriali, 500 pianificate nel piano approvato da 600 record e 400 proposte aggiuntive non approvate né autoriali.
- **Piano storico:** `games/catalog-350-categories-plan.json` conserva lo snapshot delle 600 categorie e non definisce gli obiettivi attuali di giochi o mini-giochi.
- I vecchi target di 2.000.000 concept e 1.000 giochi completi al lancio sono ritirati.
- Concept, famiglia, categoria, prototipo, gioco completo e gioco pubblicato sono stati distinti e non vanno conteggiati come sinonimi.
- I giochi CASHUP sono sviluppati internamente; non si acquistano produzioni esterne o IP di terzi per riempire il catalogo.

## Idee e generi da preservare

1. Arcade, abilità, riflessi, puzzle, logica, memoria, quiz, matematica, parole, strategia e giochi casual.
2. Giochi da tavolo, carte, scacchi, dama, bocce, dadi, sale giochi e giochi social/party.
3. Giochi per bambini, famiglie e accessibilità.
4. Motori: guida, auto, moto, kart, rally, fuoristrada, camion, autobus, aerei, elicotteri, mezzi agricoli e simulatori di veicoli.
5. Ippica: trotto, galoppo, ostacoli, salto ostacoli, dressage, completo, corse di cavalli, gestione/allevamento cavalli e Palio di Siena.
6. Pesca, caccia simulata responsabile, addestramento animali e attività acquatiche.
7. Sport: calcio, basket, baseball, pallavolo, tennis, golf, nuoto, pallanuoto, atletica, ciclismo, sport invernali, sport estremi e discipline olimpiche.
8. Animali, fattorie, allevamenti e gestione di scuderie.
9. Simulazioni e gestionali: pizzerie, bar, ristoranti, piscine, parchi divertimento, città, imprese e attività commerciali.
10. Avventura, esplorazione, fantasy, mistero, fantascienza, sopravvivenza, costruzione, gestione e creatività.
11. Multiplayer, amici, squadre, gruppi, tornei, campionati, classifiche, cooperazione e competizioni online.

## Modalità richieste o approvate

- Modalità carriera e progressione nel tempo.
- Campionati, stagioni, tornei, classifiche e competizioni.
- Multiplayer e gioco con amici/squadre.
- Esperienze in mondi ampi e modalità libera.
- Controlli adattati a smartphone, tablet, web e, dove opportuno, PC/controller/volante e pedaliera.
- Ecosistema condiviso CASHUP su Android, iOS e Web.

## Regola di qualità per il rilascio

Un gioco può essere dichiarato completo e pronto solo quando dispone di:
- gameplay originale implementato, controlli, regole, progressione e stati terminali funzionanti;
- contenuti, asset e audio con diritti CASHUP o licenze documentate;
- salvataggio/recupero, accessibilità, localizzazione e compatibilità dispositivo;
- sicurezza, privacy, moderazione e integrità multiplayer dove applicabili;
- test automatici, regressione e QA su dispositivi reali;
- approvazione di rilascio e piano di supporto/rollback.

Un prototipo non è un gioco completo. Una scheda concept, una variante procedurale, uno skin o una rotazione di mappa non costituiscono un prodotto distinto. Nessun premio in denaro o cashback va abilitato sulla base di punteggi non verificati.

## Registri e validazione

- Inventario: `games/catalog-index.json`.
- Regole e livelli tassonomici: `games/catalog-policy.json`.
- Registro prototipi: `games/PLAYABLE_GAMES.md`.
- Fabbrica interna: `games/FACTORY.md`.
- Validazione catalogo: `npm run test:game-catalog`.
- Test tassonomia: `npm run test:game-taxonomy-expansion`.

I conteggi sopra descrivono lo stato dei file nel branch e non certificano la disponibilità in produzione, né il superamento di QA su tutti i dispositivi.
