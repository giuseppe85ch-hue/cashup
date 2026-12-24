# CASHUP GAMES — registro decisioni consolidato
Data di consolidamento: 24 dicembre 2026
Ambito: requisiti di catalogo, lancio, mini-giochi, tassonomia, proprietà intellettuale e criteri di conteggio.

## 1. Decisione quantitativa vigente
- Catalogo principale: **25.000.000** di giochi distinti e completi. Non attribuire all'utente una regola di crescita illimitata o un tetto massimo che non sia stato confermato direttamente.
- Gate obbligatorio di lancio: almeno **20.000.000** di giochi principali individualmente completi, funzionanti, testati, collaudati e approvati.
- Mini-giochi: l'utente richiede tutti i mini-giochi completi al lancio, in una sezione autonoma, esclusi dal conteggio principale. Il valore numerico **6.500.000** compare nella documentazione/ricostruzione precedente dell'assistente, ma la fonte primaria diretta dell'utente non è stata rintracciata nel recupero: mantenerlo come target operativo provvisorio documentato, non attribuirlo come citazione o approvazione primaria certa.
- I target sono requisiti approvati, non risultati di produzione già raggiunti.

## 2. Cronologia e risoluzione dei conflitti
Le precedenti quantità (100, 200, 600, 1.000 giochi al lancio; cataloghi da 2M, 10M, 60M e altre cifre) restano nella cronologia storica e non sovrascrivono questa decisione.
Il 24 dicembre 2026 l'utente ha esplicitamente aggiornato il catalogo principale a **25.000.000**, sostituendo il precedente obiettivo di 2.000.000. La specifica più recente associata fissa 20.000.000 di giochi principali completi al lancio. L'utente richiede tutti i mini-giochi completi al lancio; il numero 6.500.000 resta un target numerico provvisorio documentato in precedenti ricostruzioni dell'assistente, senza conferma primaria diretta recuperata. Le vecchie indicazioni di 2.000.000 schede e 1.000 giochi al lancio presenti in documenti precedenti sono obsolete.
Nessuna quantità proposta o generata dall'assistente prevale su una decisione esplicita più recente dell'utente.

## 3. Stato effettivo rilevato nel repository
- Catalogo principale indicizzato: 20.000 concept; non sono 20.000 giochi completi.
- Registro arcade: 16 prototipi giocabili documentati; non sono release certificate.
- Mini-giochi indicizzati: 20.000 concept.
- Mini-giochi autonomi implementati: 4 (Memory Grid, Reflex Arena, Number Sprint, Brick Orbit); non sono release certificate.
- Giochi principali release-verified: 0 nel registro consultato.
- Mini-giochi release-verified: 0 nel registro consultato.
Questi conteggi sono una fotografia del branch e devono essere aggiornati solo con prove di codice, test e QA. Il conteggio dei prototipi non deve essere confuso con il conteggio dei prodotti pronti.

## 4. Tassonomia
- 345 famiglie di giochi censite.
- 100 categorie generali redatte.
- Piano di espansione approvato fino a 600 categorie: le ulteriori 500 sono pianificate e non vanno descritte come già redatte se non esistono schede approvate.
- 400 ulteriori voci sono proposte non approvate.
- L'indice di scoperta da 1.000 record è un insieme di livelli diversi (categorie redatte, pianificate e proposte), non 1.000 categorie approvate.
- La vecchia fotografia di 350 categorie è storica e non prevale sull'indice aggiornato.

## 5. Cosa conta come gioco completo
Un prodotto conta soltanto se possiede un'identità ludica e un'esperienza sostanzialmente distinta, con:
1. loop di gioco implementato, regole, controlli, obiettivi e stati terminali;
2. contenuti e asset originali CASHUP o diritti/licenze documentati;
3. progressione, livelli/modalità e salvataggi dove pertinenti;
4. UX completa, tutorial, accessibilità verificata e localizzazione dichiarata;
5. compatibilità delle piattaforme dichiarate e QA su dispositivi reali;
6. sicurezza, privacy, anti-cheat e moderazione dove pertinenti;
7. test automatici, regressione, prova manuale e approvazione di rilascio.
Concept, schede, scaffold, prototipi, seed, reskin, cambio di colore/nome, difficoltà, rotazioni mappa e variazioni procedurali non contano come giochi completi distinti.

## 6. Proprietà intellettuale e sviluppo
CASHUP progetta, programma, realizza, testa e mantiene internamente i propri giochi. Non acquistare produzione da studi, freelance o creator esterni. Non usare IP di terzi senza licenza. Strumenti, servizi, asset pack, abbonamenti, cloud a pagamento, licenze, contratti o spese richiedono approvazione esplicita del fondatore. L'automazione può assistere scaffolding e test, ma non trasforma automaticamente una variazione generata in un gioco distinto.

## 7. Pubblico e varietà
Progettare per bambini, adolescenti, giovani adulti, adulti, anziani e persone con disabilità, con protezioni per minori e accessibilità verificata. Il catalogo deve includere giochi brevi e sessioni profonde/di lunga durata; single-player, cooperativi, competitivi, gestionali, simulativi, educativi, creativi, offline e online dove sostenibile. Nessun premio in denaro o cashback basato su punteggi non verificati; nessun pay-to-win nelle competizioni cash.

## 8. Famiglie e contenuti da preservare
Preservare giochi da tavolo e carte (dama, bocce, dadi, scacchi, domino, mahjong e giochi regionali); arcade e sale giochi; tornei e sfide; caccia esclusivamente simulata con cani, gruppi e prove; addestramento e cura responsabile degli animali; tiro al piattello e tiro con arco simulati; equitazione, Palio di Siena, salto, trotto, galoppo, carri e polo; pallanuoto, nuoto, gare in mare, vela, canoa e sport acquatici; motorsport, pesca, avventura, strategia, RPG, creatività, educazione, scienza, simulatori, gestionali, social e multiplayer. Conservare inoltre tutte le famiglie e categorie registrate nel catalogo, senza restringere il perimetro a questo elenco esemplificativo.

## 9. Regole di governance del catalogo
- Un'unica policy quantitativa: `games/catalog-policy.json`.
- Registro dei prototipi: `games/PLAYABLE_GAMES.md`.
- Regole e fabbrica interna: `games/FACTORY.md`.
- Questa decisione è il riferimento cronologico e normativo: `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md`.
- Roadmap operativa: `docs/CASHUP-INTERNAL-GAME-FACTORY-ROADMAP.md`.
- Ogni aggiornamento deve riportare data, commit, test eseguiti e conteggi separati. Se un dato non è verificato, dichiararlo non verificato, non stimarlo.
- Non dichiarare raggiunto alcun target sulla base del solo indice o del numero di file.

## 10. Criterio di completamento
La sezione giochi è documentalmente allineata quando i file di governance concordano sui target e sui criteri. La produzione dei milioni di giochi, il QA individuale e la certificazione di lancio sono attività distinte: non possono essere dichiarate completate da un aggiornamento documentale.
