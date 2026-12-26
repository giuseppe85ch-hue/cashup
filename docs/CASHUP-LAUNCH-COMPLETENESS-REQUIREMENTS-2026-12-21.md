# CASHUP — Requisiti vincolanti di completezza al lancio
**Versione:** 21 dicembre 2026  
**Stato:** requisiti approvati dall'utente; non rappresentano risultati già conseguiti.

## 1. Soglie giochi
| Perimetro | Target totale | Pronti al lancio | Regola di conteggio |
|---|---:|---:|---|
| Catalogo principale | 25.000.000 giochi completi | almeno 20.000.000 | Solo giochi distinti, implementati e QA pass |
| Mini-giochi (sezione separata) | 6.500.000 | 6.500.000 | Conteggio separato, non duplicare giochi principali |

Ogni titolo conteggiato deve avere un'esperienza realmente distinta, build eseguibile, contenuti, loop completo, onboarding, stati terminali, salvataggi, gestione errori, accessibilità dichiarata, localizzazione dichiarata, licenze verificate, sicurezza, performance e report di regressione. Reskin, duplicati, schede, prompt, concept e prototipi non contano.

## 2. Gate ecosistema
Nessun lancio dichiarato completo finché tutti i moduli previsti nel master plan non sono implementati e funzionanti: account, profili, passi, missioni, punti, premi, wallet, pagamenti, cashback finanziato da partner, Market, Luxury, Seller, Deals, aste, Live, Social, Creator, Media, Travel, Food, Home, Motor, Fishing, Kids, Sports, Sim, Jobs, AI/BRAIN, strumenti di creazione, ricerca, traduzione, supporto, notifiche, privacy, sicurezza, moderazione, assistenza e strumenti amministrativi.

Per ogni modulo sono richiesti: specifica funzionale, UI completa, backend e schema live ove necessario, autorizzazioni minime, RLS, audit, gestione errori, logging, test automatici, test end-to-end, accessibilità, localizzazione, documentazione operativa e prova su piattaforme dichiarate.

## 3. Piattaforme
Android, iOS e Web devono avere release candidate separate, build riproducibili, firma dove necessaria, test su dispositivi reali, gestione aggiornamenti, deep link, notifiche, login, sessioni, offline/online e recupero errori. Huawei e ulteriori store/ambienti sono inclusi nel perimetro di compatibilità richiesto solo dopo verifica tecnica e policy specifiche; non dichiarare compatibilità universale senza test.

## 4. Evidenze richieste
- Registro univoco di ogni gioco e modulo, con ID, versione, hash della build, piattaforme, dipendenze, licenze e stato.
- Report test automatici e manuali associati a una versione immutabile.
- Deduplicazione semantica e tecnica, controlli anti-clone e verifica dei diritti.
- Dashboard che separa idea, concept, prototipo, sviluppo, QA, pronto e pubblicato.
- Conteggi calcolati dalle evidenze, mai inseriti manualmente come dichiarazioni.
- Gate globale bloccante: se anche un requisito obbligatorio è incompleto, il lancio completo non è autorizzato.

## 5. Sequenza di lavoro e vincoli
Lo sviluppo interno può procedere in lotti e con automazione riutilizzabile, ma non si riducono le soglie e non si sposta lavoro essenziale a dopo il lancio. Nessun costo, assunzione, contratto, acquisto licenza, provider a pagamento, pubblicazione, deploy di produzione, merge o movimento di denaro viene autorizzato da questo documento: occorre approvazione specifica.

## 6. Stato reale iniziale
Alla data di questo aggiornamento il repository registra circa 20.000 concept nel catalogo principale e un numero molto limitato di prototipi arcade. Non esistono prove di 20 milioni di giochi principali pronti né di 6,5 milioni di mini-giochi completi. Pagamenti, wallet monetario, premi riscattabili, numerosi moduli e build native certificate restano gate aperti. Il requisito è quindi **non raggiunto** e il lancio completo resta bloccato.


## 7. Espansione tassonomia e copertura
La tassonomia di progetto viene ampliata da 600 a 1.000 categorie pianificate. Le 400 nuove proposte sono registrate in `games/catalog-expansion-2026-12-21.json` (601–1000): sport specialistici, filiere agroalimentari, artigianato, casa, logistica, aviazione, scienza, professioni, lingue, musica, culture, accessibilità e nuovi formati. Le categorie sono proposte da validare: non sono giochi pronti e non aumentano i conteggi di produzione.

## 8. Gate di qualità per le nuove categorie
Ogni nuova famiglia deve indicare pubblico e rating, loop e obiettivi, modalità breve/media/lunga, accessibilità, requisiti di rete/dispositivo, contenuti e diritti, moderazione, salvataggi, sicurezza, monetizzazione conforme e test. I contenuti educativi o professionali non devono presentare simulazioni come consulenza o addestramento certificato.


---

## Addendum di supersessione — 24 dicembre 2026

Questo documento conserva una fotografia storica dei requisiti registrati il 21 dicembre, ma la tabella quantitativa della sezione 1 **non è più la policy attiva**. La provenienza è stata ricontrollata contro le decisioni dirette dell'utente e il registro aggiornato `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md`:

- Catalogo principale: requisito attivo **oltre 25.000.000 di giochi distinti e completi**; il totale finale esatto e l'eventuale tetto superiore non sono specificati.
- Giochi principali al lancio: **nessuna soglia numerica primaria recuperata**. Ogni gioco effettivamente incluso nel lancio deve essere completo, funzionante, testato e approvato.
- Mini-giochi: **20.000** nella sezione separata, esclusi dal totale principale. Il precedente valore 6.500.000 non è una decisione numerica approvata dall'utente.
- Il precedente gate di 20.000.000 giochi principali al lancio e 6.500.000 mini-giochi resta qui soltanto come dato storico superato; non va usato in policy, validator, dashboard o comunicazioni correnti.

La tabella storica non è stata cancellata per preservare la cronologia. Per lo stato effettivo consultare policy/cataloghi e registro decisioni: concept, prototipi, giochi completi e release-verified sono conteggi distinti.
