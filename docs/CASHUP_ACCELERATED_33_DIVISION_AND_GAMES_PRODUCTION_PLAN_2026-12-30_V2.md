# CASHUP — piano accelerato V2: 33 divisioni e produzione Games immediata

**Versione:** V2 — 30 dicembre 2026  
**Decorrenza:** 30 dicembre 2026; primo giorno completo 31 dicembre 2026  
**Orizzonte:** 30 giugno 2027  
**Stato:** impostazione approvata dall'utente; date come target, non come risultati già ottenuti.

## 1. Decisione

L'utente conferma organizzazione parallela, obiettivo complessivo di sei mesi e programma Games dedicato, chiedendo accelerazione massima e avvio immediato della costruzione di tutte le divisioni e della produzione effettiva dei giochi.

Questa V2 supera, per la produzione Games, la precedente sospensione dell'espansione catalogo fino al completamento del resto dell'ecosistema. Da subito:
- tutte le 33 divisioni entrano in lavorazione con attività parallele di specifica esecutiva, UX, architettura, dipendenze e primo incremento implementabile;
- Games avvia produzione reale: gameplay, codice, asset originali, livelli/contenuti, audio, salvataggi, accessibilità e QA, non soltanto concept o tassonomie;
- mini-games e giochi principali restano conteggiati separatamente;
- le date di divisione indicano il target per la prima versione operativa verificata; espansioni di catalogo e attivazioni con gate esterni continuano oltre il rilascio iniziale;
- componenti condivisi (identità, API, design system, dati, sicurezza, wallet e osservabilità) devono avere contratti e ownership chiari, evitando duplicazioni.

## 2. Vincoli non derogabili

- Nessuna spesa, licenza, abbonamento, assunzione, provider a pagamento, contratto, pubblicazione, migrazione live, deploy o merge su main senza autorizzazione specifica.
- Cashback e premi monetari solo con copertura partner effettiva e riconciliata; mai anticipati da CASHUP.
- Costi sconosciuti non sono zero; margini positivi non si dichiarano senza preventivi e misurazioni.
- Pagamenti, fondi, payout e premi reali restano disabilitati finché sicurezza, segregazione fondi, riconciliazione e verifiche legali applicabili non sono superate.
- Concept, prototipi non giocabili, reskin e varianti procedurali non contano come giochi completi.
- Nessuna divisione viene cancellata, accorpata o ridotta per rispettare le date. Un gate esterno blocca solo la funzione interessata e deve essere dichiarato.

## 3. Calendario accelerato — 33 divisioni

| ID | Divisione | Avvio | Target V1 verificata | Evidenza minima di uscita |
|---|---|---|---|---|
| 01 | Core platform, accounts & identity | 30/12/2026 | 15/01/2027 | account lifecycle, profilo, sessioni, MFA/consensi e test web/device |
| 02 | Steps, movement & health integrations | 30/12/2026 | 15/02/2027 | test su dispositivo reale, tracce sensori, falsi positivi/negativi misurati, antifrode e limiti documentati |
| 03 | Rewards, wallet & loyalty | 30/12/2026 | 28/02/2027 | ledger append-only, stati punti/reward, riconciliazione e sandbox |
| 04 | Games — main catalogue | 30/12/2026 | 30/06/2027 | produzione effettiva di titoli originali giocabili, QA per titolo e registro di produzione; catalogo in espansione |
| 05 | Mini-games — separate catalogue | 30/12/2026 | 30/06/2027 | catalogo separato, pipeline e batch giocabili testati; obiettivo 20.000 mantenuto, non promesso come totale entro giugno |
| 06 | Arcade, tournaments & Competition Network | 30/12/2026 | 31/05/2027 | scoring riproducibile, classifiche, anti-cheat, moderazione, reclami e modalità iniziali senza premi cash non coperti |
| 07 | Market, Seller, Deals & Auctions | 30/12/2026 | 15/03/2027 | listing, onboarding seller sandbox, moderazione, ordini e rimborsi/settlement simulati |
| 08 | Luxury & collectibles | 30/12/2026 | 15/04/2027 | schede e seller workflow, evidenze autenticità, contestazioni e disclosure |
| 09 | Live, events & experiences | 30/12/2026 | 15/04/2027 | gestione eventi, ruoli, moderazione, diritti e flussi ticket/refund simulati |
| 10 | Social, Community & messaging | 30/12/2026 | 15/03/2027 | profili, community, blocco/segnalazione, privacy, moderazione e test abuso |
| 11 | Creator, Media & publishing | 30/12/2026 | 31/03/2027 | flussi creator/media utilizzabili, upload/gestione contenuti, diritti, consenso e limiti storage |
| 12 | AI, Brain, Labs, Studio, Translate & Agents | 30/12/2026 | 30/04/2027 | strumenti utilizzabili, permessi, valutazioni, human oversight e costi per task; nessuna attivazione automatica dei 550 agenti |
| 13 | Motor, Auto & Motorsports | 30/12/2026 | 30/04/2027 | cataloghi e flussi auto/motore utilizzabili, contenuti, schede, sicurezza e diritti |
| 14 | Fishing & Outdoor | 30/12/2026 | 31/03/2027 | guide, schede e discovery, regole locali/sicurezza e disclosure affiliate |
| 15 | Kids & Family | 30/12/2026 | 15/05/2027 | fasce età, parental controls, privacy minori, moderazione e test dedicati |
| 16 | Sports & Performance | 30/12/2026 | 15/04/2027 | discipline, profili/attività e flussi sportivi, diritti e safeguarding |
| 17 | Simulation & education | 30/12/2026 | 15/04/2027 | primi simulatori/percorso didattico completi, valutazioni, accessibilità e revisione contenuti |
| 18 | Travel & Local services | 30/12/2026 | 31/03/2027 | discovery e workflow locali, schede provider, richieste e disclosure |
| 19 | Food & restaurants | 30/12/2026 | 31/03/2027 | schede, discovery e workflow commerciali/partner con policy verificate |
| 20 | Home, living & energy | 30/12/2026 | 15/04/2027 | catalogo e flussi servizi/prodotti, comparazione e schede verificabili |
| 21 | Jobs & opportunities | 30/12/2026 | 31/03/2027 | ricerca, schede, candidatura/contatto e controlli anti-frode |
| 22 | Finance & payments | 30/12/2026 | 15/03/2027 | contratti provider-neutral, sandbox, ledger e riconciliazione; gate legali/provider separati |
| 23 | Education & skills | 30/12/2026 | 30/04/2027 | percorsi, lezioni, progressi e valutazioni utilizzabili e accessibili |
| 24 | Fragrance & daily-use products | 30/12/2026 | 30/04/2027 | catalogo, discovery, schede prodotto e flussi seller/affiliate senza stock CASHUP |
| 25 | Machines & Mobility World | 30/12/2026 | 15/05/2027 | catalogo strutturato, schede e workflow discovery/servizi con diritti e sicurezza |
| 26 | Electronics & Technology | 30/12/2026 | 15/05/2027 | catalogo, comparazione, schede tecniche e referral/affiliate tracciabili |
| 27 | Electric Motors & Powertrain | 30/12/2026 | 31/05/2027 | tassonomia tecnica, schede e strumenti comparazione con fonti documentate |
| 28 | Advertising & publisher network | 30/12/2026 | 15/03/2027 | inventario placement, policy, tracking e reporting; campagne live solo con approvazione |
| 29 | Affiliate & partner commerce | 30/12/2026 | 15/03/2027 | link/feed tracking, disclosure, attribuzione e riconciliazione; partner solo se confermati |
| 30 | Internationalization & localization | 30/12/2026 | 30/04/2027 | framework locale, stringhe esternalizzate, formati valuta/data e primo pacchetto lingue verificato |
| 31 | Trust, safety, legal & operations | 30/12/2026 | 30/04/2027 | reporting, moderazione, incident response, checklist privacy/security e registro gate legali |
| 32 | Universal customization & creator workshop | 30/12/2026 | 31/05/2027 | editor/workshop utilizzabile, preset, validazione, salvataggio e permessi |
| 33 | Maps, discovery & recommendations | 30/12/2026 | 30/04/2027 | mappe/discovery, ranking spiegabile, preferenze/consensi e test qualità |

## 4. Milestone trasversali verificabili

| Data | Milestone | Prova richiesta |
|---|---|---|
| 30/12/2026 | Kick-off immediato | task iniziali per tutti i 33 ID; branch/head e dipendenze fotografati; sprint Games aperto |
| 03/01/2027 | Baseline eseguibile | backlog, owner per workstream, Definition of Done, rischi e dipendenze |
| 10/01/2027 | Primo incremento parallelo | almeno un incremento di codice/configurazione/test per gruppo; report per divisione |
| 15/01/2027 | Core V1 | evidenze Core e primo controllo integrato build/test |
| 31/01/2027 | Vertical slice Games | almeno un titolo principale in build giocabile interna, loop completo e test registrati |
| 15/02/2027 | Steps e prime divisioni | report test fisici Steps; prime V1 verificabili |
| 28/02/2027 | Wallet/Rewards e Games sprint 2 | ledger sandbox testato; incremento Games giocabile e QA per titolo |
| 15/03/2027 | Prima ondata commerce | Market, Finance, Advertising, Affiliate, Social e altri target marzo con prove funzionali |
| 31/03/2027 | Seconda ondata | Creator, Travel, Food, Jobs, Fishing e dipendenze verificate |
| 30/04/2027 | Terza ondata | AI, localizzazione, Trust, Maps e prodotti con report test/compliance |
| 31/05/2027 | Quarta ondata | divisioni con target maggio; audit integrato e blocchi residui |
| 30/06/2027 | Chiusura programma V2 | 33 schede accettazione, test, costi, gate, documentazione e report finale |

## 5. CASHUP GAMES — produzione reale immediata

### Avvio dal 30 dicembre 2026
Si avviano in parallelo:
1. produzione di almeno un gioco principale originale come vertical slice completa;
2. sviluppo e completamento di mini-games in batch separati;
3. sistemi comuni riutilizzabili: input, audio, scene, progressione, salvataggi, accessibilità e test;
4. strumenti interni per build, catalogazione, QA e rilascio;
5. integrazione graduale con account, profili, progressi e classifiche, mantenendo isolati i sistemi non ancora sicuri.

### Gate e conteggio
- Un gioco principale conta solo dopo loop, controlli, progressione, contenuti, asset originali/licenziati, audio, salvataggi, accessibilità, sicurezza/multiplayer ove applicabile, device QA e approvazione release.
- Mini-games esclusi dal conteggio principale e conteggiati singolarmente dopo QA.
- Target principale superiore a 25.000.000 di giochi distinti completi e 20.000 mini-games separati restano ambizioni di catalogo a lungo termine. Non si promette il completamento integrale entro sei mesi senza capacità produttiva e throughput misurati.
- Nessuna produzione esterna a pagamento; usare sviluppo interno e strumenti disponibili. Ogni nuovo costo richiede approvazione.

### Milestone Games
- 30/12: selezione del primo titolo principale e apertura sprint implementativo; selezione primo batch mini-games.
- 03/01: specifiche esecutive, loop, asset list, test plan e criteri accettazione.
- 10/01: primo gameplay implementato, non solo mockup.
- 31/01: vertical slice completa giocabile internamente.
- 28/02: primo titolo in QA funzionale/device, secondo titolo in produzione, primo batch mini-games in QA.
- 31/03: catalogo, build pipeline e batch production con controlli per titolo.
- 30/04: sistemi comuni, accessibilità, performance, sicurezza e strumenti pubblicazione.
- 31/05: release candidate dei titoli che hanno superato i gate.
- 30/06: report produzione, titoli completi effettivamente verificati, throughput reale e piano espansione.

## 6. Cadenza e stato

- Daily: blocchi e integrazioni; nessun progresso dichiarato senza prova.
- Settimanale: report per ognuna delle 33 divisioni con commit/PR, test, demo/evidenza, rischio, dipendenza e prossima consegna.
- Fine mese: gate formale, scostamenti e piano di recupero.
- Stati: non avviata / in lavorazione / in verifica / completata / bloccata da gate esterno.
- "Completata" richiede tutte le prove della Definition of Done. Le date sono target aggressivi: non si abbassano qualità, sicurezza, privacy o legalità per salvarle.

## 7. Stato reale all'atto della registrazione

Il programma precedente registra 89 moduli: 1 active, 10 beta, 78 planned (stato di registro, non QA). Il registro mini-games documenta quattro implementazioni standalone: Memory Grid, Reflex Arena, Number Sprint e Brick Orbit, non certificate per release. La precedente policy Games conteneva una sospensione dell'espansione catalogo: la decisione utente del 30/12/2026 la supera e autorizza la produzione immediata, senza rendere retroattivamente completi i titoli né certificare i test.

Questo documento non dichiara che task produttivi, test fisici, rilasci, attivazioni provider, spese o deployment siano già stati eseguiti. L'avvio effettivo è riconosciuto solo con commit, PR, build, test o altra evidenza.

## 8. Fonti

- docs/CASHUP_RECOVERY_INDEX.md
- docs/CASHUP_RECOVERY_MASTER_LEDGER_2026-12-24.md
- docs/CASHUP_33_DIVISION_PARALLEL_COMPLETION_PROGRAM_2026-12-30.md
- ecosystem/modules.json
- ecosystem/cost-funding-matrix.json
- games/catalog-policy.json
- games/catalog-index.json
- games/mini-games/README.md
- Decisione utente in conversazione del 30/12/2026.
