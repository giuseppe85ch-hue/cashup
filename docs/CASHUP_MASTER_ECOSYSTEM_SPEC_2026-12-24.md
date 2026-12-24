# CASHUP — DOCUMENTO MAESTRO DELL’ECOSISTEMA
## Ricostruzione storica, visione, requisiti, idee e stato verificabile
Versione 1.0 — 24 dicembre 2026  
Repository: giuseppe85ch-hue/cashup  
Ramo: integration/cashup-main-sync-2026-12-24  
Stato: specifica interna di consolidamento; non è una dichiarazione di completamento operativo né un documento legale o finanziario.

---

## 0. Scopo e metodo

Questo documento riunisce le informazioni recuperabili dalle decisioni, dai materiali conservati e dalle verifiche tecniche disponibili. La ricostruzione non deve cancellare idee precedenti: una nuova idea si aggiunge al perimetro, salvo decisione esplicita che la sostituisca. Le differenze tra obiettivi storici e più recenti sono registrate, non risolte inventando numeri.

Livelli da usare per ogni voce:
1. Visione/idea: ambito che CASHUP intende includere.
2. Approvato: direzione o requisito approvato dal fondatore.
3. Progettato/in sviluppo: presente in documenti, cataloghi, specifiche o codice.
4. Operativo/verificato: provato in ambiente reale con evidenze ripetibili.

La presenza di un modulo nel registro, una schermata, un prototipo, una migrazione nel repository o un test statico non dimostra da sola che il servizio sia pronto per utenti o per il mercato.

### Regole non negoziabili
- CASHUP è un ecosistema internazionale unitario, non una semplice app contapassi.
- Nessuna divisione, funzionalità, idea o ambizione già approvata viene eliminata per ragioni di budget o velocità. Le risorse determinano sequenza, ritmo e condizioni di attivazione, non la riduzione della visione.
- Il fondatore vuole mantenere il controllo dell'impresa nel lungo periodo; la vendita dell'ecosistema non è un obiettivo.
- Sviluppo interno delle proprietà intellettuali CASHUP, soprattutto giochi e prodotti digitali. Non acquistare sviluppo esterno, studi, giochi, licenze o asset proprietari come scorciatoia. Collaborazioni distributive, promozionali o commerciali sono valutabili solo alle condizioni approvate e senza trasferire la proprietà delle creazioni.
- Non assumere dipendenti come presupposto del modello.
- Nessuna spesa, upgrade, contratto, firma, merge in main, deploy di produzione, migrazione Supabase live, attivazione di pagamenti/premi o azione finanziaria automatizzata senza autorizzazione esplicita.
- Non promettere premi, cashback o rendimenti finanziati da CASHUP senza copertura reale. Il cashback deve essere finanziato dal partner e pagato secondo accordi e fondi effettivamente disponibili.
- Nessun pay-to-win nelle competizioni con premi monetari.
- Non presentare ricavi ipotetici, saldi demo, utenti simulati, cataloghi concettuali o agenti pianificati come risultati reali.

## 1. Identità, posizionamento e marchio

Nome: CASHUP.  
Slogan principale: “IL MOVIMENTO PREMIA”.  
Descrizione breve già utilizzata: “CASHUP – Passi, premi e cashback.”  
Posizionamento: ecosistema digitale globale che collega movimento, giochi, commercio, offerte, contenuti, servizi, community, strumenti creativi e intelligenza artificiale.

### Identità visiva
- Colori guida: verde smeraldo, verde notte/nero, oro premium, bianco; accenti cyan/teal dove utili.
- Valori cromatici ricorrenti nei materiali: verde notte #08110C; verde smeraldo in varianti intorno a #00D693/#00C896; oro premium in varianti #F4D03F/#D4AF37; bianco #FFFFFF. La palette definitiva va normalizzata in un unico sistema di token.
- Marchio principale con emblema “C” e freccia/orbita ascendente, lettering CASHUP e slogan.
- Varianti: logo completo, orizzontale, verticale, icona app, icona social, icone di divisione.
- Icona launcher: semplice, leggibile e riconoscibile anche in piccolo; non deve dipendere da testo o da un globo complesso.
- Materiali grafici archiviati mostrano una griglia di divisioni e icone 3D/neon. Sono riferimenti visivi, non prova che ogni schermata sia implementata.

## 2. Visione di prodotto e architettura

CASHUP deve presentarsi come un unico accesso digitale con aree specializzate, identità condivisa, account, wallet, pagamenti, ricerca, profilo, notifiche, sicurezza e servizi comuni. Le aree possono essere divisioni, prodotti, app dedicate o moduli interni, ma devono restare collegate nell'ecosistema.

### Funzioni trasversali
- Account, registrazione, login, recupero account e gestione sessioni.
- Profilo personale e preferenze.
- Localizzazione facoltativa e controllata per negozi, mappe, eventi e offerte vicine.
- Wallet/registro movimenti, punti, premi e pagamenti con separazione rigorosa tra punti, crediti promozionali e denaro.
- Sistema punti, livelli, progressione, obiettivi e badge.
- Missioni, sfide a tempo, visite, attività e ricompense.
- Amici, inviti, referral, gruppi, squadre, community e classifiche.
- Calendario, eventi globali, tornei, Hall of Fame e notifiche.
- Mystery box e ricompense solo con regole trasparenti, odds e disponibilità legittime.
- Ricerca, filtri, preferiti, cronologia e personalizzazione.
- Moderazione, segnalazioni, blocchi, sicurezza e anti-frode.
- Accessibilità, supporto a persone con disabilità e interfacce adattabili.
- Multilingua e multivaluta; prezzi, tasse, pagamenti e disponibilità localizzati.
- Pannelli per utenti, partner, venditori, creatori e amministrazione.
- CASHUP AI come livello di assistenza e automazione governata, non come autorità autonoma su denaro o contratti.

L'app deve essere utile anche a chi non usa il contapassi: commercio, giochi, contenuti, strumenti, servizi e community devono avere valore autonomo. Il movimento è un pilastro di CASHUP, non una condizione che blocca l'intero ecosistema.

## 3. Divisioni e linee di business

L'elenco è cumulativo: le divisioni sotto indicate restano nel perimetro. Nomi e confini tecnici possono essere raffinati, senza cancellare l'ambito.

### 3.1 CASHUP MARKET
Marketplace e commercio: scoperta prodotti, categorie, schede, ricerca, comparazione, carrelli, ordini, pagamenti, tracking fornito dal venditore, resi, rimborsi, recensioni, promozioni e assistenza. CASHUP punta a non gestire direttamente magazzino e spedizioni quando il modello partner/merchant consente che siano i venditori a spedire. Ricavi possibili: commissioni, fee trasparenti, promozione sponsorizzata e servizi ai venditori.

### 3.2 CASHUP LUXURY
Sezione premium per prodotti e servizi di fascia alta: lusso, accessori, moda, orologi, gioielli, esperienze e offerte esclusive. Richiede autenticità, verifica venditori, trasparenza, gestione frodi e standard di servizio elevati.

### 3.3 CASHUP DEALS e DEAL VIP
Offerte, coupon, sconti, offerte lampo, campagne a tempo, occasioni locali e internazionali, selezioni VIP e visibilità premium. Le aziende possono pagare per campagne, inserzioni, posizionamento o visibilità, con etichettatura chiara della sponsorizzazione.

### 3.4 CASHUP SELLER
Strumenti per negozi e imprese: onboarding, catalogo, prezzi, disponibilità, ordini, campagne, coupon, statistiche, gestione clienti, commissioni e pagamenti/settlement. Accesso per venditori con verifica e livelli di servizio.

### 3.5 CASHUP LIVE
Dirette, eventi dal vivo, streaming, presentazioni prodotto, eventi sportivi e community live. Monetizzazione possibile tramite sponsor, inserzioni, visibilità, eventi e funzioni premium. Richiede moderazione, diritti sui contenuti, sicurezza utenti e controlli minori.

### 3.6 CASHUP ARCADE / GAMES
Divisione giochi proprietari: arcade, casual, strategia, simulazione, giochi profondi e titoli di lunga durata. Include catalogo, profili giocatore, progressione, salvataggi cloud, eventi, tornei, classifiche, sfide, team, stagioni, premi e acquisti in-app. I giochi devono essere sviluppati internamente e posseduti da CASHUP.

### 3.7 CASHUP MOTOR
Universo auto e motori: veicoli storici e moderni di tutte le tipologie, restauro, recupero, personalizzazione, tuning, gare, campionati e simulazione. La visione comprende modalità circuito, montagna, strada, rally, cronometro, eliminazione, carriera, tornei, classifiche, sfide con amici e live. Sottosezioni richieste: Motor Classic, Rally, 4x4, moto, motocross, enduro, offshore e sailing. Le marche reali e i campionati con nomi protetti richiedono licenze; la proprietà intellettuale CASHUP deve poter funzionare anche con veicoli e marchi originali.

### 3.8 CASHUP FISHING
Pesca sportiva e ricreativa: pesca in mare, lago, fiume e acque diverse; attrezzature, tecniche, ambienti, specie, stagioni, simulazioni, competizioni, tornei, club, squadre, classifiche, eventi e contenuti didattici. Le regole reali, le specie protette, le licenze locali e la sicurezza devono essere rispettate.

### 3.9 CASHUP KIDS
Area per bambini e famiglie, con mascotte e personaggi originali, giochi adatti per fascia d'età, creatività, apprendimento, attività familiari e controlli parentali. Prima dell'attivazione servono verifica età, consenso genitoriale ove richiesto, moderazione, privacy minori, limiti alle comunicazioni e pubblicità conforme.

### 3.10 CASHUP SPORTS
Sport, attività fisica, discipline individuali e di squadra, sfide, tornei, eventi, classifiche, community e contenuti. La parte sportiva informativa deve distinguere dati ufficiali, risultati live e contenuti generati dagli utenti.

### 3.11 CASHUP SIM
Simulazioni e giochi gestionali: costruzione, guida, gestione, professioni, attività, economia virtuale e scenari. Separare sempre simulazione e denaro reale.

### 3.12 CASHUP SOCIAL
Profili, amici, gruppi, chat, community, feed, eventi, condivisione, team, reputazione e strumenti di moderazione. Sicurezza, segnalazioni, blocchi, anti-spam e tutela minori sono requisiti di base.

### 3.13 CASHUP CREATOR
Strumenti per creatori e creator economy: profili, portfolio, pubblicazione, campagne, collaborazioni, statistiche, monetizzazione e promozione. Diritti, licenze e proprietà dei contenuti devono essere definiti in modo esplicito.

### 3.14 CASHUP MEDIA
Video, contenuti, intrattenimento, canali, raccolte, musica e media. Un identificatore musicale simile per funzione a Shazam deve usare fonti, licenze e servizi autorizzati; non copiare marchi, database o implementazioni proprietarie.

### 3.15 CASHUP MUSIC
Area musica e scoperta musicale, con identificazione/ricerca brani, librerie, playlist, contenuti e strumenti per artisti, subordinata ai diritti e agli accordi necessari. Non riprodurre musica protetta senza licenza.

### 3.16 CASHUP TRAVEL
Viaggi, soggiorni, trasporti, esperienze, attività, itinerari, offerte, prenotazioni tramite partner, guide e contenuti. Ricavi potenziali da affiliazioni e commissioni partner; condizioni e responsabilità di prenotazione devono essere trasparenti.

### 3.17 CASHUP FOOD
Cibo, ristorazione, consegna tramite partner, offerte, prenotazioni, prodotti alimentari, esperienze gastronomiche e promozioni. Allergeni, sicurezza alimentare e responsabilità del venditore devono essere gestiti correttamente.

### 3.18 CASHUP HOME
Casa e vita quotidiana: arredo, manutenzione, elettrodomestici, prodotti essenziali, servizi domestici, energia e soluzioni per abitazione. Valutare cataloghi utili e ricorrenti, con fornitori affidabili.

### 3.19 CASHUP JOBS
Lavoro, opportunità professionali, annunci, matching, profili, formazione, freelance e servizi per imprese. Verificare annunci e prevenire truffe, discriminazioni e richieste di pagamento illegittime ai candidati.

### 3.20 CASHUP CONNECT
Servizi e collegamenti tra utenti, imprese, professionisti, partner e strumenti digitali. La funzione specifica va dettagliata per servizio e non deve diventare una categoria indistinta.

### 3.21 CASHUP STUDIO
Laboratorio creativo: creazione immagini, grafiche, documenti, presentazioni, PDF, Word, video personalizzati e contenuti. Esportazione e modifica dei file, proprietà dei risultati, moderazione e costi di elaborazione devono essere definiti.

### 3.22 CASHUP TRANSLATE
Traduzione multilingue di testi, documenti, contenuti e interfacce, con supporto alle lingue dei mercati target. Distinguere traduzioni automatiche da traduzioni professionali certificate.

### 3.23 CASHUP AI / BRAIN / LABS / AGENTS
Piattaforma AI e strumenti intelligenti: assistenza, ricerca, analisi, creazione, automazione e agenti specialistici. I 550 agenti iniziali sono profili/ruoli pianificati, non agenti attivi. Attivazione graduale, con permessi minimi, audit, budget massimo zero finché non autorizzato, arresto di emergenza e approvazione umana per azioni finanziarie e ad alto rischio.

### 3.24 CASHUP MACHINES & MOBILITY
Grande divisione permanente approvata, con 16 aree progettuali e possibilità di espansione: kart e micromobilità; buggy/UTV; veicoli storici e speciali; spazio e rover; robotica e macchine autonome; mongolfiere/dirigibili/volo alternativo; e gli ulteriori ambiti approvati nei materiali della divisione. La divisione comprende progettazione, simulazione, giochi, contenuti, prototipi e opportunità commerciali, ma non autorizza spese industriali o produzione fisica senza business case e approvazione.

### 3.25 Nuove opportunità di prodotto
- Profumeria e fragranze, con studio di prodotti, fornitori, marchi, private label e margini.
- Prodotti di uso quotidiano e beni utili con domanda ricorrente.
- Analisi sistematica di portali e store Android, iOS, Huawei e altri ecosistemi per opportunità, bisogni non soddisfatti e categorie commerciali.
- Strumenti digitali per immagini, video, documenti, PDF, Word, produttività e AI.
- Nuovi servizi internazionali, purché ogni iniziativa abbia costi, ricavi, responsabilità e sostenibilità verificabili.

## 4. CASHUP STEPS, movimento e ricompense

Funzioni desiderate: conteggio passi e attività fisica; obiettivi giornalieri e periodici, livelli e punti; missioni, serie di attività, sfide individuali e di gruppo; visite e coinvolgimento presso partner con consenso alla localizzazione; collegamento a fonti salute/attività supportate, mantenendo minimizzazione e separazione dei dati; ricompense, badge, classifiche e campagne sponsorizzate; anti-frode contro anomalie, doppio conteggio, replay, spoofing e manipolazione.

Il contapassi ha avuto falsi positivi da movimento del braccio. Sullo Xiaomi Poco M7 4G sono stati osservati conteggi discordanti tra passi reali, movimento del telefono e fonte nativa. Non modificare la logica di conteggio sulla base di test statici: serve un protocollo fisico ripetibile, confronto con conteggio manuale e più prove in condizioni diverse. I dati salute non vanno usati per pubblicità né condivisi con partner.

Punti, premi, cashback, crediti promozionali, saldo wallet e denaro sono entità distinte. Nessun saldo demo rappresenta denaro. I premi si attivano soltanto quando finanziamento, disponibilità, regole, fiscalità, antifrode e condizioni di riscatto sono verificati.

## 5. CASHUP ARCADE — catalogo e requisiti giochi

### Principi
- Giochi originali CASHUP, sviluppati internamente.
- Non copiare codice, asset, nomi, personaggi, mappe, livelli, testi o proprietà intellettuale di concorrenti.
- Studiare sistematicamente il mercato e i produttori/editori, inclusi Zynga e altri, per comprendere generi, loop di gioco, progressione, socialità, live operations, monetizzazione e lacune; usare lo studio per progettare alternative originali.
- Includere giochi brevi e giochi profondi, con sessioni lunghe e progressione nel tempo.
- Pubblico: bambini, adolescenti, giovani adulti, adulti, persone con disabilità e pubblico generale, con accessibilità e controlli appropriati.
- Nessun pay-to-win nelle competizioni con premi monetari.

### Generi e aree già richiesti
- Giochi da tavolo, carte e tavolino: carte tradizionali, giochi di presa, solitari, dama, bocce, dadi e varianti.
- Arcade classici e moderni, abilità, riflessi, puzzle, logica, parole, memoria e casual.
- Strategia, tattica, gestione, costruzione, simulazione, avventura, esplorazione, ruolo, narrazione e giochi di lunga durata.
- Sfide, tornei, campionati, classifiche, stagioni, eventi live, squadre e competizioni.
- Caccia come tema di gioco, con cani, fauna, gruppi, squadre, battute simulate, tornei e modalità gestionali; contenuti reali da trattare nel rispetto delle leggi e senza promuovere attività illegali o dannose.
- Addestramento e cura animali, cinofilia e attività sportive con animali.
- Tiro a volo simulato, tiro con l'arco e discipline di precisione.
- Sport equestri: corse, trotto, galoppo, salto, carrozze, polo e Palio di Siena in forma originale e rispettosa dei diritti.
- Pallanuoto, gare acquatiche, mare, vela, offshore e sport nautici.
- Universo motoristico: auto, moto, rally, motocross, enduro, 4x4, gare in circuito, montagna e strada, restauro, tuning, carriera, campionati e multiplayer.
- Giochi sportivi, sociali, educativi, familiari, musicali e creativi.

### Numeri: registro storico e stato
Nel tempo sono stati espressi obiettivi diversi: 100, 200, 600, 1.000 giochi al lancio; cataloghi da 1,5 milioni, 2 milioni, 10 milioni, 25 milioni e oltre; mini-giochi separati da 1.500, 3.000, 20.000 fino a 6,5 milioni. Questi valori sono conservati come cronologia, ma la decisione utente più recente recuperata è: catalogo principale **oltre 25.000.000** di giochi distinti e completi (25 milioni esatti non sono più sufficienti); totale esatto e tetto superiore non specificati; nessuna soglia numerica primaria per il lancio principale recuperata; **20.000 mini-giochi** in una sezione separata, esclusi dal conteggio principale. I precedenti valori 20.000.000 come gate del catalogo principale e 6.500.000 mini-giochi erano riepiloghi dell'assistente, non decisioni numeriche dell'utente. La precedente indicazione di 2.000.000 schede e 1.000 giochi al lancio è superata. Sono requisiti approvati, non quantità realizzate. Stato rilevato nel repository: 20.000 concept principali, 16 prototipi arcade, 20.000 concept mini-giochi, quattro implementazioni mini-game autonome; zero giochi release-verified nei registri consultati. La tassonomia distingue 345 famiglie, 100 categorie redatte, piano di espansione fino a 600 e 400 proposte non approvate. Concept e prototipi non contano come titoli completi. Fonte normativa: `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md` e `games/catalog-policy.json`.

Sono stati documentati 16 prototipi arcade giocabili in una fase successiva; in audit precedenti risultavano 10. La differenza riflette evoluzione nel tempo. I prototipi non equivalgono a giochi commerciali completi. Esistono cataloghi, tassonomie, factory e test di progressione; non esistono milioni di giochi finiti e testati.

Per ogni gioco: scheda concept; genere e pubblico; regole; loop principale; controlli; livelli/contenuti; progressione; accessibilità; grafica/audio originali; bilanciamento; monetizzazione; privacy; anti-cheat; test; build; compatibilità dispositivi; telemetria minima; QA; approvazione release. Ogni asset e sorgente deve essere tracciato come proprietà CASHUP o materiale autorizzato.

## 6. Modello economico e monetizzazione

Ogni modulo deve avere un modello di ricavo plausibile e un costo noto. Ricavi ipotetici non sono incassi. I costi non noti non si considerano zero. Ogni divisione deve dimostrare margine, costi variabili, costi ricorrenti, break-even e liquidità.

### Canali già considerati
- Acquisti in-app e pacchetti di gioco.
- Abbonamenti e livelli VIP.
- Cosmetici, personalizzazioni, booster non pay-to-win e contenuti premium.
- Pubblicità, incluse reti come AdMob o Unity Ads, solo dopo verifica di requisiti, consenso e costi.
- Rewarded ads e offerwall, senza promesse ingannevoli.
- Affiliazioni: il partner vende/spedisce e CASHUP riceve commissione attribuita.
- Cashback finanziato dal partner e non dal bilancio CASHUP.
- Missioni sponsorizzate, eventi, campagne e premi finanziati da sponsor.
- Inserzioni, posizionamenti e visibilità a pagamento per imprese.
- Sponsorizzazioni locali, nazionali e internazionali.
- Commissioni marketplace, seller tools e servizi per aziende.
- Commissioni/fee sui pagamenti soltanto se contrattualmente e legalmente ammesse e comunicate.
- Licenze e vendita di proprietà intellettuale, strumenti e idee sviluppate da CASHUP a terzi, mantenendo proprietà e controllo secondo contratti approvati.

### Pagamenti
I pagamenti sono un pilastro: valutare carte, wallet e opzioni rateali o provider comparabili a PayPal/Scalapay, in base a paese, disponibilità, costi, chargeback, KYC, AML, settlement e contratti. Nessuna integrazione live prima di scegliere provider, definire flussi, testare rimborsi, resi, dispute, commissioni e riconciliazioni. Non custodire denaro degli utenti senza aver definito correttamente il ruolo regolamentare.

### Sponsorizzazioni e pubblicità
Sono state ipotizzate fasce commerciali indicative, da campagne di centinaia/migliaia di euro a Global Partner di fascia superiore, ma non sono prezzi convalidati né ricavi acquisiti. Prezzi e pacchetti vanno testati con domanda reale, deliverable, audience, misurazione e margini.

### Allocazione degli utili
Sull'utile distribuibile dopo costi, imposte e accantonamenti obbligatori, ultima ripartizione indicata:
- 30% compenso del fondatore;
- 25% reinvestimento e sviluppo;
- 20% riserva aziendale;
- 15% marketing e acquisizione;
- 10% innovazione e tecnologia.
È una regola di allocazione degli utili distribuibili, non una ripartizione del fatturato e non sostituisce gli obblighi legali e fiscali.

### Simulazione economica storica
Un foglio economico conservato conteneva ipotesi modificabili: 10.000 utenti attivi mensili, ricavo medio 0,50 €/utente/mese, 40% dei ricavi come limite di budget premi, 500 € costi operativi, 300 € marketing, 100 € altri costi/commissioni. Scenari aggiuntivi: prudente 1.000 utenti × 0,20 €; base 10.000 × 0,50 €; crescita 50.000 × 0,70 €. Tutti i valori sono esempi storici, non previsioni, contratti o risultati. Il 40% premi non prevale sulla regola successiva: premi solo coperti da incassi effettivi e disponibili, senza finanziamento CASHUP non sostenibile.

### Disciplina di spesa
Budget iniziale indicato: 2.000 € complessivi, inclusi eventuali costi di costituzione, da non considerare automaticamente spendibili. Nessun costo ricorrente non necessario, nessun upgrade o acquisto senza analisi di necessità, importo, beneficio, alternativa gratuita e impatto sul break-even. Il fondatore è disposto a reinvestire e lasciare gli utili in azienda anche per circa due anni, iniziando a prelevare compensi importanti solo quando liquidità e utili lo consentono.

## 7. Strategia internazionale

La visione è mondiale e multilingue, non limitata all'Italia. Mercati citati espressamente: Europa, Cina, Giappone, Singapore, Medio Oriente, Emirati Arabi Uniti, Arabia Saudita e Kuwait, oltre a mercati ad alto valore in altre regioni.

Per ogni paese occorre un dossier specifico: domanda e concorrenti; lingue e localizzazione culturale; valute, prezzi, imposte e fatturazione; provider di pagamento e payout; regole marketplace, pubblicità, cashback, concorsi e premi; privacy, protezione minori, consumatori e dati salute; diritti d'autore, marchi, licenze e contenuti; store e canali distributivi (Google Play, Apple App Store, Huawei AppGallery, web e altri canali consentiti); assistenza, moderazione, frodi e partner locali. Non presumere che un'unica configurazione legale o di pagamento sia valida in tutti i paesi.

## 8. Proprietà intellettuale, partnership e concorrenza

- Ogni gioco, brand, codice, asset, contenuto, strumento e prodotto originale sviluppato per CASHUP deve essere inventariato e protetto.
- Analisi competitiva: osservare prodotti e modelli di mercato, inclusi Zynga e altri operatori, senza copiare.
- CASHUP deve poter vendere a terzi idee, sviluppo, strumenti, consulenza e licenze delle proprie creazioni, quando conveniente e approvato.
- Le collaborazioni esterne sono ammesse come canali di distribuzione, promozione, fornitura o partnership commerciale solo se non impongono costi di sviluppo non approvati e se la proprietà intellettuale è tutelata.
- L'autorizzazione del fondatore a condurre trattative commerciali è limitata a interlocuzioni e negoziazioni non vincolanti quando CASHUP è sufficientemente pronto e le informazioni sono verificate. Nessuna firma, accettazione o impegno vincolante senza approvazione esplicita.

## 9. Tecnologia, piattaforme e infrastruttura

### Piattaforme richieste
Android, iOS, web/PWA, Huawei e altri canali/dispositivi compatibili. La strategia deve essere integrata: non creare esperienze separate e incoerenti. L'iscrizione Apple Developer non risultava completata nell'ultimo contesto disponibile.

### Infrastruttura nota
- Sito pubblicato: https://cashup-859.pages.dev/
- Repository: https://github.com/giuseppe85ch-hue/cashup
- Supabase project reference: fzcricigqqpzcujrenkf; piano Free.
- Supabase Auth e tabella profiles; RLS applicata.
- Tabelle CASHUP BRAIN per tasks, agents, memory, founders, settings, approvals e audit log.
- PWABuilder manifest/service worker precedentemente validati; package Android TWA dev.pages.cashup_859.twa presente in una fase precedente.
- Dispositivo di prova dell'utente: Xiaomi Poco M7 4G; nessun emulatore locale disponibile nel contesto registrato.

### Sicurezza e governance
- RLS e least privilege per i dati.
- Segreti esclusivamente server-side.
- MFA e autorizzazioni umane prima di attivare agenti e operazioni sensibili.
- Log di audit non falsificabili dal client.
- Account deletion con autenticazione e conferma esplicita, test end-to-end prima di abilitarla.
- Separazione tra account/guest per progressi di gioco e code di eventi.
- Protezione origin/trusted navigation per bridge nativo.
- Nessuna migrazione live senza backup, piano, approvazione e verifica.
- Nessun upgrade del piano Free senza autorizzazione.

### Backup
Una scheda tecnica archiviata il 19 novembre 2026 avvertiva che il piano Free non includeva backup automatici e che non era stato creato un dump completo. La scheda non è un backup ripristinabile. Occorre un backup reale e verificato prima di operazioni ad alto rischio; non condividere segreti in chat.

## 10. CASHUP BRAIN e agenti

Visione: un sistema interno di agenti specialistici per ricerca, catalogazione, supporto alle divisioni, analisi, QA, documentazione e attività operative controllate.

- Obiettivo più recente registrato: 550 agenti iniziali.
- I 550 profili/ruoli sono stati catalogati; non equivalgono a runtime o agenti autonomi funzionanti.
- Nessuna spesa automatica autorizzata; limite automatico spesa 0 €.
- Autonomia disattivata, emergency stop attivo, approvazione umana richiesta per azioni finanziarie e ad alto rischio.
- Prima dell'attivazione: MFA verificata, tool allowlist, permessi minimi, sandbox, logging, limiti, test avversariali, rollback e autorizzazioni per singola categoria di azione.
- Gli agenti non possono firmare contratti, spendere, attivare pagamenti, pubblicare in produzione o modificare dati critici senza autorizzazione.

## 11. Privacy, sicurezza utenti e conformità

Prima del lancio commerciale: definire titolare, contatti e ruoli privacy reali; inventario dati e fornitori verificato; basi giuridiche e finalità per ogni trattamento; retention concreta e cancellazione; trasferimenti internazionali; cookie/consenso e pubblicità; dati salute separati e mai condivisi per pubblicità; protezione minori e consenso genitoriale dove richiesto; termini di servizio, regole community, marketplace, pagamenti, resi e reclami; accessibilità e tutela consumatori; verifica legale per ogni mercato. I documenti privacy e termini esistenti sono bozze di lavoro, non testi pronti per la pubblicazione. Non inventare titolare, indirizzo, contatti, fornitori o retention.

## 12. Stato verificabile al 24 dicembre 2026

### Elementi presenti nel repository/ramo di integrazione
- PR #32 aperta in draft sul ramo integration/cashup-main-sync-2026-12-24.
- Registro di 84 moduli e matrice economica collegata a 33 divisioni.
- Tracciabilità economica dei moduli: costi mancanti non assunti pari a zero; modelli di ricavo ipotesi fino a incasso; nessuna attivazione/spesa autorizzata; nessuna riduzione dello scope.
- 16 prototipi arcade giocabili documentati in una fase recente; non titoli completi.
- Cataloghi/tassonomie giochi, factory e test.
- Moduli e idee Machines & Mobility.
- Bozza privacy/termini e inventario dati, da completare e sottoporre a revisione.
- Protezione origin del bridge nativo e test statici.
- Separazione progressi giochi tra guest e account; salvataggio cloud tramite RPC server-side.
- Migrazioni SQL nel branch non applicate al database live.
- 84 aree registrate non significano 84 servizi operativi.

### CI e test
I risultati dei workflow vanno associati esattamente al commit. Un successo su un commit precedente non certifica un commit successivo. Test statici e unitari non sostituiscono test su dispositivi reali, test end-to-end, verifiche legali o prove commerciali.

### Elementi non ancora dimostrati come pronti al lancio
- contapassi con accuratezza validata sul dispositivo reale;
- pagamenti reali, payout, settlement, rimborsi e riconciliazioni;
- premi e cashback reali;
- account deletion end-to-end in ambiente controllato;
- release iOS firmata e verificata su dispositivo;
- privacy e termini definitivi;
- catalogo giochi completo e QA commerciale;
- 550 agenti runtime attivi e autorizzati;
- accordi commerciali e ricavi partner effettivamente incassati;
- sostenibilità economica e break-even provati.

## 13. Criteri di completamento per ogni modulo

Un modulo è:
- Idea: descritto e classificato.
- Specificato: requisiti, flussi, dipendenze, rischi e ricavi definiti.
- Sviluppato: codice e asset presenti.
- Testato: test automatici e manuali pertinenti superati.
- Collaudato: prova end-to-end in ambiente e dispositivo rappresentativi.
- Pronto alla distribuzione: sicurezza, privacy, accessibilità, contenuti, supporto e store compliance completati.
- Operativo: servizio pubblicato e monitorato.
- Sostenibile: ricavi, margini, costi, liquidità e assistenza dimostrati.

Ogni scheda modulo deve contenere: owner/responsabile, stato, dipendenze, costi una tantum, costi ricorrenti, costi variabili, fonti di ricavo, margine, rischi, dati trattati, requisiti legali, test e prove, condizioni di attivazione e rollback.

## 14. Sequenza di lavoro senza ridurre l'ecosistema

La sequenza ordina il lavoro e protegge il capitale; non elimina o rinvia dalla visione nessuna divisione.
1. Consolidare archivio, inventario delle idee e riconciliazione dei PR; eliminare duplicazioni documentali senza eliminare contenuti.
2. Chiudere audit tecnico del ramo di integrazione e ottenere CI verde sul commit corrente.
3. Risolvere e misurare contapassi con prove reali; mantenere premi disattivati fino a validazione anti-frode.
4. Completare sicurezza account, cancellazione e recupero dati; creare backup ripristinabile.
5. Definire architettura wallet e pagamenti, testare sandbox, settlement, resi, rimborsi e riconciliazioni.
6. Completare privacy, termini, minori, cookie e dossier paese.
7. Portare i giochi da concept/prototipo a titoli completi tramite pipeline interna e QA.
8. Completare i moduli commerciali e i pannelli partner/seller con un modello economico per ciascuno.
9. Preparare release Android, iOS, web e canali alternativi con test reali e requisiti store.
10. Attivare BRAIN e automazioni solo dopo governance, MFA, sandbox, limiti e approvazioni.
11. Avviare partner e campagne solo con materiali verificati, condizioni non vincolanti e successiva approvazione dei contratti.
12. Misurare utenti attivi, ricavi incassati, margine per utente/divisione, costi, churn, conversione, liquidità e break-even.

## 15. Registro delle discrepanze storiche da non appiattire

- Giochi al lancio/catalogo: nel tempo sono comparsi obiettivi diversi (100, 200, 600, 1.000; cataloghi 1,5M, 2M, 10M, 25M e oltre). Conservare la cronologia e non trattare nessun numero come risultato realizzato.
- Mini-giochi: obiettivi diversi (1.500, 3.000, 20.000, 6,5M); sezione separata dal catalogo principale.
- Categorie giochi: richiesta di 100 categorie, con successivi conteggi storici di categorie popolate più elevati. Mantenere obiettivo di ampiezza e fare inventario effettivo.
- Prototipi: audit precedenti riportavano 10; aggiornamenti successivi 16. Verificare elenco e build.
- Agenti: il target più recente noto è 550; non attivi.
- Colori: esistono più valori storici di verde/oro; normalizzare senza perdere il carattere emerald/gold/black/cyan.
- Piano economico storico: percentuale premi del foglio (40%) è solo ipotesi e non prevale sulla regola attuale del cashback partner-funded e dei premi coperti da fondi reali disponibili.
- MFA: una scheda del 19 novembre segnalava nessun TOTP verificato; successivi aggiornamenti di progetto hanno riportato MFA attivo. Verificare lo stato live attuale prima di qualsiasi attivazione, non assumere che la vecchia scheda sia ancora aggiornata.

## 16. Glossario e controllo qualità

- Punti: unità interna non monetaria.
- Cashback: restituzione finanziata dal partner secondo contratto.
- Premio: bene/servizio/beneficio con disponibilità e regole verificate.
- Wallet: interfaccia e registro; non implica automaticamente custodia di fondi.
- Ricavo: somma effettivamente riconosciuta secondo contratto e contabilità.
- Incasso: denaro effettivamente ricevuto e disponibile.
- Utile: risultato dopo costi e imposte secondo contabilità.
- Prototipo: dimostrazione di una meccanica, non gioco completo.
- Agente pianificato: profilo/ruolo, non processo autonomo attivo.
- Modulo registrato: voce di catalogo, non servizio operativo.

Regola finale di qualità: ogni affermazione sullo stato deve indicare data, ambiente, commit/versione, prova eseguita ed esito. Quando manca una prova, scrivere “da verificare”. Nessuna ambizione viene cancellata, ma nessuna funzione viene dichiarata pronta senza evidenza.

---

# APPENDICE A — INVENTARIO TECNICO PUNTUALE (fonte repository, 24 dicembre 2026)

Questa appendice integra il riepilogo con gli inventari letti direttamente dal ramo `integration/cashup-main-sync-2026-12-24`. È più precisa della descrizione narrativa, ma lo stato è quello dichiarato nei file e non certifica l'operatività commerciale.

## A1. Registro effettivo degli 84 moduli

Fonte: `ecosystem/modules.json`, schemaVersion 1, moduleCount 84. Categorie tecniche registrate: ai, business, commerce, community, core, creator, events, family, finance, games, global, hobbies, learning, media, mobility, movement, productivity, rewards, services, sports, technology, travel. Distribuzione degli stati: beta: 10; active: 1; planned: 73.

steps — CASHUP Steps [movement; beta]: Activity tracking adapter; rewards remain disabled until anti-fraud validation.
games — CASHUP Games [games; beta]: Playable prototypes and expanding internally-developed catalogue.
account — Account & Profile [core; active]: Email authentication and personal profile.
wallet — Wallet [finance; planned]: Wallet interface foundation; no stored value or payouts are enabled.
rewards — Rewards [rewards; planned]: Partner-funded rewards and verified points, pending compliance and antifraud gates.
market — Market [commerce; planned]: Marketplace storefront and listing foundation.
luxury — Luxury [commerce; planned]: Curated premium offers and brand partnerships.
deals-auctions — Deals & Auctions [commerce; planned]: Deals, sponsored offers and auction workflow foundation.
seller — Seller & Business [commerce; planned]: Seller stores, business accounts and paid visibility workflows.
social — Social & Community [community; planned]: Profiles, follows, posts, reporting and moderation foundation.
creator — Creator Studio [media; planned]: Creator publishing and monetization workflows.
live — Live [media; planned]: Live event and broadcast integration layer.
media — Media [media; planned]: Licensed media catalogue and progress tracking foundation.
travel — Travel [services; planned]: Travel affiliate and service discovery.
food — Food [services; planned]: Food, recipes, dining and local offers.
home — Home [services; planned]: Home products, services and partner discovery.
motor — Auto & Motor [mobility; planned]: Vehicles, mobility products and services.
fishing — Fishing [hobbies; planned]: Fishing gear, guides, events and community.
sports — Sports [sports; planned]: Sports challenges, events and simulations.
kids-family — Kids & Family [family; planned]: Protected family experiences; disabled pending age-safety design.
jobs-learning — Jobs & Learning [learning; planned]: Learning catalogue and opportunity discovery.
brain-ai — CASHUP BRAIN & AI [ai; planned]: Governed agent orchestration; agent profiles remain inactive by default.
global-translate — Global & Translate [global; planned]: Locale, translation, currency and country configuration foundation.
events — Events & Challenges [community; planned]: Global events, registration and challenge scheduling.
everyday — CASHUP Everyday [services; planned]: Daily-life hub for shopping, household organization, bills, subscriptions, returns and practical tools.
fragrance — CASHUP Fragrance [commerce; planned]: Perfumes, niche fragrance, oud, discovery kits, gift sets and authorized seller offers.
beauty-care — CASHUP Beauty & Care [commerce; planned]: Skincare, haircare, grooming, cosmetics and personal-care discovery with product-safety controls.
fashion — CASHUP Fashion [commerce; planned]: Clothing, footwear, bags, accessories, sizing, collections and fashion offers.
watches-jewelry — CASHUP Watches & Jewelry [commerce; planned]: Watches, jewelry, precious accessories and verified premium sellers.
electronics — CASHUP Electronics [commerce; planned]: Consumer electronics, computers, phones, accessories and price comparison.
books-knowledge — CASHUP Books & Knowledge [media; planned]: Books, ebooks, encyclopedias, reference works and learning collections.
music-audio — CASHUP Music & Audio [media; planned]: Music discovery, licensed listening links, audio recognition, podcasts and audio tools.
video-cinema — CASHUP Video & Cinema [media; planned]: Video, cinema, series, programs, trailers and licensed provider discovery.
office-studio — CASHUP Office & Document Studio [productivity; planned]: Documents, spreadsheets, presentations, PDF workflows, templates and collaboration tools.
image-studio — CASHUP Image Studio [creator; planned]: Image creation, editing, asset management and licensed creative resources.
video-studio — CASHUP Video Studio [creator; planned]: Video editing, publishing preparation, captions, formats and creator workflows.
music-studio — CASHUP Music Studio [creator; planned]: Original music creation workflows, audio production, rights metadata and creator publishing.
health-wellness — CASHUP Health & Wellness [services; planned]: Wellness information, activity routines and provider discovery; no diagnosis or unlicensed clinical service.
fitness-training — CASHUP Fitness & Training [sports; planned]: Training plans, exercise logging, goals, coaching content and activity integrations.
pets — CASHUP Pets [services; planned]: Pet products, grooming, boarding and veterinary appointment discovery without diagnosis.
local-services — CASHUP Local Services [services; planned]: Discovery and booking referrals for repairs, cleaning, trades, beauty and other local services.
resale-circular — CASHUP Resale & Circular [commerce; planned]: Second-hand goods, refurbishment, repair, trade-in and circular commerce.
tickets-experiences — CASHUP Tickets & Experiences [events; planned]: Sports, entertainment, attractions, local experiences and ticket-provider referrals.
mobility-transport — CASHUP Mobility & Transport [mobility; planned]: Parking, public transport, charging, rentals and mobility-provider discovery.
property-real-estate — CASHUP Property [services; planned]: Property discovery, rentals, listings and real-estate service referrals.
garden-outdoor — CASHUP Garden & Outdoor [services; planned]: Garden, outdoor living, tools, equipment, guides and service discovery.
smart-home — CASHUP Smart Home [technology; planned]: Smart-home products, compatibility information, setup guides and partner services.
home-energy — CASHUP Home Energy [services; planned]: Energy-saving products, efficiency information and qualified installer referrals.
education-courses — CASHUP Education [learning; planned]: Courses, micro-learning, tutoring discovery, credentials and learning progress.
languages — CASHUP Languages [learning; planned]: Language learning, practice, translation support and localized learning content.
business-suite — CASHUP Business Suite [business; planned]: Merchant workspace for catalogues, customers, orders, appointments, quotes and analytics.
business-procurement — CASHUP Business Procurement [business; planned]: Supplier discovery, quote comparison and repeat purchasing workflows for businesses.
payments-network — CASHUP Payments Network [finance; planned]: Provider-hosted checkout discovery, payment status, merchant reconciliation and payment analytics; no custody by default.
finance-tools — CASHUP Finance Tools [finance; planned]: Personal and small-business expense organization, budgets and financial document tools; no regulated advice.
esim-connectivity — CASHUP eSIM & Connectivity [travel; planned]: International connectivity, eSIM plan discovery and authorized provider referrals.
motor-sport — CASHUP Motorsport [sports; planned]: Motorsport coverage, racing games, calendars, results and community across car and motorcycle disciplines.
nautical — CASHUP Nautical [sports; planned]: Boating, sailing, offshore, marine equipment, guides and nautical events.
equestrian — CASHUP Equestrian [sports; planned]: Horse riding, equestrian disciplines, race information, equipment and community.
outdoor-adventure — CASHUP Outdoor & Adventure [sports; planned]: Hiking, camping, cycling, outdoor equipment, routes and organized experiences.
family-parenting — CASHUP Family & Parenting [family; planned]: Family organization, age-appropriate content, parent controls and child-safe experiences.
restaurant-discovery — CASHUP Restaurants [services; planned]: Restaurant discovery, menus, offers and booking/order referrals through approved providers.
food-delivery — CASHUP Food Delivery [services; planned]: Food-order discovery and partner delivery handoff; fulfilment remains with the contracted provider.
warranty-repair — CASHUP Warranty & Repair [services; planned]: Warranty records, authorized repair discovery, spare parts and service referrals.
product-passport — CASHUP Product Passport [business; planned]: Participating-brand product provenance, authenticity, warranty and repair history records.
accessibility-commerce — CASHUP Accessibility Commerce [commerce; planned]: Accessible shopping filters, plain-language product information and assisted discovery.
creator-commerce — CASHUP Creator Commerce [commerce; planned]: Creator storefronts, affiliate collections and disclosed commerce attribution.
digital-goods — CASHUP Digital Goods [commerce; planned]: Licensed digital downloads, templates, ebooks, creative assets and game add-ons.
advertising-network — CASHUP Advertising Network [business; planned]: Ad inventory, campaign management, sponsored placements and consent-aware measurement.
partner-network — CASHUP Partner Network [business; planned]: Partner onboarding, verification, offers, affiliate terms and commercial performance records.
business-intelligence — CASHUP Business Intelligence [business; planned]: Privacy-preserving aggregated merchant insights and campaign reporting.
ai-agents-market — CASHUP AI & Agent Tools [ai; planned]: AI utilities, governed agent workflows, tool catalogue and human approval controls.
developer-platform — CASHUP Developer Platform [technology; planned]: Documented APIs, webhooks, sandbox tooling, app integrations and partner developer resources.
security-privacy-center — CASHUP Security & Privacy Center [core; planned]: Security settings, privacy controls, consent history, data export and account lifecycle workflows.
support-center — CASHUP Support Center [core; planned]: Help center, support requests, dispute routing, status information and user feedback.
maps-discovery — CASHUP Maps & Discovery [global; planned]: Opt-in nearby discovery for participating businesses, events and services.
rewards-business — CASHUP Business Rewards [rewards; planned]: Employer- and merchant-funded loyalty, gift and reward campaigns with funding verification.
security-continuity-desk — CASHUP Security & Continuity Desk [core; beta]: Local governance register for access reviews, incidents, backup/restore evidence and human approvals; not technical enforcement.
international-compliance-readiness — CASHUP International Compliance Desk [core; beta]: Preliminary market-by-market compliance readiness register for privacy, marketplaces, AI, advertising, payments, minors and accessibility; not legal advice.
notice-appeals-desk — CASHUP Notice & Appeals Desk [core; beta]: Local prototype for illegal-content notices, reasoned moderation decisions and human-reviewed complaints; not a live DSA mechanism.
anti-fraud-reward-protection — CASHUP Anti-Fraud & Reward Protection [rewards; beta]: Local risk-scoring prototype, reward release gates and human-review controls; no live account enforcement or payouts.
monetization-control-center — CASHUP Monetization Control Center [business; beta]: Local feature-level planning for free, premium, advertising, affiliate and partner monetization; no live billing or ad activation.
revenue-settlement-reconciliation — CASHUP Revenue & Settlement Reconciliation [business; beta]: Read-only consolidation of local publisher, affiliate and sponsored-campaign records with per-currency separation; no payment or bank verification.
pricing-unit-economics — CASHUP Pricing & Unit Economics [business; beta]: Local scenario simulator for target pricing, unit contribution, break-even, variable costs and founder profit-allocation planning; no price publication or payments.
financial-commerce-reconciliation — CASHUP Financial & Commerce Reconciliation [business; beta]: Workspace read-only per la mappa ordini, pagamenti, rimborsi, ledger, funding partner e liquidazioni; evidenzia i collegamenti provider/bancari mancanti, senza transazioni live.

**Interpretazione:** il registro ha 84 voci; solo le voci marcate active/beta hanno quello stato di catalogo. Non significa che siano tutte implementate o pronte al pubblico. La voce `deals-auctions` conferma che le aste fanno parte del perimetro e non devono essere dimenticate.

## A2. Matrice economica completa delle 33 divisioni

Fonte: `ecosystem/cost-funding-matrix.json`, data interna 2026-12-22. Controlli globali: spesa nuova autorizzata 0 EUR; spesa ricorrente autorizzata 0 EUR. I costi non quotati/non verificati non si presumono pari a zero.

### division-01 — Core platform, accounts & identity
- Perimetro: PWA/native/web, authentication, profiles, account lifecycle
- Ricavi: none directly; enables all divisions
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: release/security/privacy and device QA

### division-02 — Steps, movement & health integrations
- Perimetro: step counter, HealthKit/Android sensors, engagement
- Ricavi: partner-funded missions, sponsorship, ads where lawful
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: physical accuracy, anti-fraud, accessibility, funding

### division-03 — Rewards, wallet & loyalty
- Perimetro: points, rewards, cashback, redemptions, wallet
- Ricavi: partner-funded cashback, funded offers, loyalty sponsorship
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: funds segregation, ledger, KYC/AML applicability, payout tests

### division-04 — Games — main catalogue
- Perimetro: original full games, all genres and audiences; open-ended ambition
- Ricavi: ads, rewarded ads, subscriptions, cosmetics, sponsorship, licensing
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: each title playable, QA, IP, child safety, accessibility, unit economics

### division-05 — Mini-games — separate catalogue
- Perimetro: separate mini-game family, excluded from main game count
- Ricavi: ads, rewarded ads, sponsored challenges
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: separate count and per-title QA

### division-06 — Arcade, tournaments & Competition Network
- Perimetro: solo/team/club/nation events, asynchronous/live formats
- Ricavi: sponsors, ads, premium cosmetics; entry-fee model requires legal review
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: fairness, anti-cheat, rules, prize funding, dispute handling

### division-07 — Market, Seller, Deals & Auctions
- Perimetro: marketplace, seller tools, listings, offers, auctions
- Ricavi: seller fees, promoted listings, transaction commissions, ads
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: seller verification, listing moderation, checkout, refunds, settlement

### division-08 — Luxury & collectibles
- Perimetro: luxury goods, verified listings, premium commerce
- Ricavi: commissions, premium placement, seller services
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: authenticity claims, consumer rights, fraud, insurance scope

### division-09 — Live, events & experiences
- Perimetro: live streams, events, tickets, sponsor activations
- Ricavi: sponsorship, ticket commissions, premium visibility
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: rights, moderation, safety, ticket refunds

### division-10 — Social, Community & messaging
- Perimetro: profiles, friends, teams, community, UGC
- Ricavi: ads (age/consent compliant), premium features, sponsorship
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: privacy, reporting, moderation, child safety, abuse response

### division-11 — Creator, Media & publishing
- Perimetro: creator tools, media, documents, audio/video workflows
- Ricavi: subscriptions, licensing, creator commerce, sponsorship
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: IP rights, consent, content safety, compute unit economics

### division-12 — AI, Brain, Labs, Studio, Translate & Agents
- Perimetro: AI tools, agents, translation, creation, workflows
- Ricavi: subscriptions, B2B SaaS, licensing, usage-based services
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: data protection, model evaluation, human oversight, positive margin

### division-13 — Motor, Auto & Motorsports
- Perimetro: vehicle community, marketplace, games, motorsport
- Ricavi: sponsorship, affiliate, listings, premium tools
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: trademarks, safety, vehicle data rights, insurance

### division-14 — Fishing & Outdoor
- Perimetro: fishing, outdoor, equipment, guides, competitions
- Ricavi: affiliate, sponsored gear, listings, subscriptions
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: local rules, safety, protected species, advertising disclosures

### division-15 — Kids & Family
- Perimetro: child/family experiences and games
- Ricavi: contextual sponsorship only where lawful; family subscriptions
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: age assurance, child privacy, parental controls, no behavioural ads

### division-16 — Sports & Performance
- Perimetro: sports, training, communities, competitions
- Ricavi: sponsorship, affiliate, premium analytics
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: rights, health claims, fairness, safeguarding

### division-17 — Simulation & education
- Perimetro: simulators, learning, skill development
- Ricavi: subscriptions, course/licensing, B2B
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: accuracy, accessibility, age appropriateness, IP

### division-18 — Travel & Local services
- Perimetro: travel discovery, local listings, booking referrals
- Ricavi: affiliate commissions, sponsored local placements
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: travel seller/intermediary role, consumer law, availability accuracy

### division-19 — Food & restaurants
- Perimetro: food discovery, restaurant offers, delivery referrals
- Ricavi: affiliate/referral, sponsored placements, merchant tools
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: allergen accuracy, food safety, delivery role, refunds

### division-20 — Home, living & energy
- Perimetro: home products, services, energy comparisons
- Ricavi: qualified leads, affiliate, sponsored supplier listings
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: claims substantiation, lead consent, regulated advice boundaries

### division-21 — Jobs & opportunities
- Perimetro: job discovery, employer listings, career services
- Ricavi: employer listings, sponsored jobs, B2B services
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: employment law, discrimination, scam controls, privacy

### division-22 — Finance & payments
- Perimetro: payment options, comparisons, financial utilities
- Ricavi: referral only where permitted, B2B tools
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: regulated activity boundary, licensing, AML/KYC, no custody without approval

### division-23 — Education & skills
- Perimetro: courses, learning paths, assessments, tutors
- Ricavi: course commissions, subscriptions, institutional licensing
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: content rights, qualifications claims, child safety

### division-24 — Fragrance & daily-use products
- Perimetro: perfumes, everyday essentials, product discovery
- Ricavi: affiliate, seller commission, sponsored discovery
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: product safety, labelling, cosmetics compliance, claims

### division-25 — Machines & Mobility World
- Perimetro: 16 families: automotive, aviation, marine, rail, robotics, space and more
- Ricavi: licensing, B2B simulation, sponsorship, premium tools
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: real-world safety, IP, export/sanctions where relevant

### division-26 — Electronics & Technology
- Perimetro: devices, electronics, components, software and tech catalogue
- Ricavi: affiliate, marketplace commission, B2B licensing
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: product compliance, warranties, cybersecurity, IP

### division-27 — Electric Motors & Powertrain
- Perimetro: EV, motors, batteries, charging, powertrain
- Ricavi: B2B tools, licensing, affiliate, sponsorship
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: battery safety, standards, technical claims, IP

### division-28 — Advertising & publisher network
- Perimetro: direct ads, publisher tools, campaign measurement, media kit
- Ricavi: CPM/CPC/CPL/fixed sponsorship, publisher share
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: consent, disclosures, invalid traffic, child safety, proof of delivery

### division-29 — Affiliate & partner commerce
- Perimetro: affiliate programs, partner leads, offerwalls, referrals
- Ricavi: commission on approved and paid referrals
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: terms, geo eligibility, attribution, reversal, payment evidence

### division-30 — Internationalization & localization
- Perimetro: languages, currencies, RTL, country-specific product adaptation
- Ricavi: enables all revenue streams; localization services/licensing
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: country-by-country legal, tax, consumer and data requirements

### division-31 — Trust, safety, legal & operations
- Perimetro: moderation, privacy, security, fiscal admin, support, continuity
- Ricavi: risk reduction; B2B trust/compliance services only if separately validated
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: mandatory before affected launch; no automated legal/tax conclusions

### division-32 — Universal customization & creator workshop
- Perimetro: customization, calibration, diagnostics, sandbox, version restore across divisions
- Ricavi: premium tools, creator marketplace commission, licensing
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: safety, interoperability, IP, test evidence

### division-33 — Maps, discovery & recommendations
- Perimetro: nearby stores, maps, search, personalization and discovery
- Ricavi: sponsored discovery, affiliate, merchant visibility
- Costi iniziali: not-quoted-no-approved-spend; ricorrenti: not-audited-not-assumed-free
- Gate di attivazione: location consent, ranking transparency, API cost caps

## A3. CASHUP Machines & Mobility World — catalogo effettivo

Fonte: `games/machines-mobility-catalog.json`. Stato dichiarato: `approved-product-direction-and-concept-backlog`; implementazione dichiarata: `catalogue-concepts-only-no-games-in-this-file-are-implemented`; divisioni: 16; concept: 326. Il file contiene un backlog di concept, non giochi implementati.

Le 16 divisioni esatte:
1. **Automotive & Motorsport** (`automotive-motorsport`)
2. **Aircraft & Aviation** (`aviation-aircraft`)
3. **Helicopter & Rescue** (`helicopter-rescue`)
4. **Marine & Powerboat** (`marine-powerboat`)
5. **Motorcycles & Two Wheels** (`motorcycles-two-wheels`)
6. **Agriculture & Tractors** (`agriculture-tractors`)
7. **Snow & Ice Machines** (`snow-ice-machines`)
8. **Trucks & Heavy Transport** (`trucks-heavy-transport`)
9. **Railways & Locomotives** (`railways-locomotives`)
10. **Construction & Industrial Machines** (`construction-industrial`)
11. **Karting & Micromobility** (`karting-micromobility`)
12. **Offroad & Special Vehicles** (`offroad-special-vehicles`)
13. **Emergency & Rescue Vehicles** (`emergency-rescue`)
14. **Robotics & Autonomous Machines** (`robotics-autonomous`)
15. **Space & Exploration Vehicles** (`space-exploration`)
16. **Alternative Flight & Ballooning** (`alternative-flight`)

### Conteggio e titoli dei concept
Totale concept nel file: 326. Elenco completo riportato qui sotto:
- Dal Rottame al Bolide
- Garage dei Miracoli
- Motore Leggendario
- Telaio da Campione
- Trapianto di Cavalli
- Officina Sotto Pressione
- City Car Evolution
- Sleeper Legends
- Street to Track
- Turbo Factory
- Classic Tuning Masters
- Supercar Evolution
- Rally Replica Garage
- Lightweight Challenge
- Electric Performance Lab
- Hillclimb Legends
- Montagna Italiana
- Historic Hillclimb
- Prototype Mountain
- Formula in Salita
- GT World Rivals
- Touring Car Masters
- Endurance Empire
- Prototype Challenge
- Formula Career
- Track Day Unlimited
- One Make Championship
- Pit Stop Strategy
- Circuit Architect
- Rally Legends Garage
- Gravel Masters
- Snow Rally
- Rallycross Arena
- Desert Raid
- Mud Warriors
- Co-Driver Academy
- Historic Rally Tour
- Drift Kings CASHUP
- Tandem Drift League
- Gymkhana Masters
- Slalom Racing
- Parking Challenge
- Precision Driver
- Build Your Supercar
- Prototype Designer
- Race Team Manager
- Motorsport Tycoon
- Racing Auction House
- Car Collection Empire
- Engine Engineer
- Aerodynamics Lab
- The Forgotten Barn
- One Car Ten Races
- Budget vs Supercar
- The Impossible Build
- The Last Garage
- Legends Reborn
- Global Garage Exchange
- CASHUP World Motorsport
- Aircraft Resurrection
- Hangar Legends
- Vintage Flyers
- Air Racing Championship
- Sky Acrobatics
- Airshow Empire
- Aircraft Engineer
- Flight Test Academy
- Cargo Airlines
- Bush Pilot Adventures
- Mountain Air Rescue
- Seaplane Challenge
- Glider Masters
- Jet Factory
- Airport Tycoon
- Air Fleet Manager
- Aviation Museum
- Crosswind Challenge
- Sky Rally
- The Last Hangar
- Helicopter Legends
- Rescue Pilot
- Mountain Helicopter
- Fire Helicopter Team
- Offshore Helicopter
- Helicopter Construction
- Rotor Racing
- Rescue Fleet Manager
- Search & Rescue World
- Vintage Rotor
- Powerboat Racing
- Offshore Legends
- Hydroplane Masters
- Classic Boat Resurrection
- Wooden Boat Workshop
- Yacht Designer
- Sailing Championship
- Ocean Explorer
- Shipyard Empire
- Cargo Ship Manager
- Port Tycoon
- Ferry Empire
- Fishing Fleet
- Deep Sea Challenge
- Jet Ski World
- Watercraft Tuning
- Submarine Explorer
- Ocean Rescue
- Sailboat Restoration
- Global Maritime Empire
- Motorcycle Resurrection
- Moto Career
- Superbike Legends
- Motocross World
- Enduro Masters
- Trial Challenge
- Speedway Legends
- Drag Bike Racing
- Hillclimb Moto
- Cafe Racer Garage
- Custom Bike Empire
- Adventure Motorcycle
- Electric Moto Lab
- Scooter Evolution
- Motorcycle Mechanic
- Vintage Motorcycle Museum
- Sidecar Racing
- Quad Racing
- Supermoto Challenge
- Two Wheels World
- Tractor Resurrection
- Tractor Legends
- Tractor Pulling Championship
- Farm Machine Garage
- Harvest Masters
- Combine Harvester Simulator
- Vintage Farm Empire
- Modern Farm Engineering
- Tractor Custom Garage
- Agricultural Transport
- Forestry Machines
- Farm Fleet Manager
- Agricultural Innovation Lab
- Mud Tractor Challenge
- World Farming Tycoon
- Snowmobile Racing
- Snowmobile Resurrection
- Ice Rally Legends
- Ice Speedway
- Snowcat Simulator
- Ski Resort Empire
- Snow Grooming Masters
- Bobsleigh Engineering
- Skeleton Challenge
- Alpine Racing Manager
- Snow Rescue
- Ice Boat Racing
- Winter Truck Challenge
- Frozen Mountain Explorer
- Winter Machines World
- Truck Resurrection
- Truck Racing Championship
- Heavy Haul Masters
- Monster Truck Arena
- Bus Restoration
- Coach Empire
- Logistics World
- Road Train Simulator
- Offroad Truck Challenge
- Electric Truck Lab
- Fire Truck Heroes
- Rescue Vehicle Garage
- Steam Locomotive Resurrection
- Railway Empire Builder
- Train Driver Legends
- High Speed Challenge
- Freight Train Manager
- Railway Workshop
- Vintage Rail Museum
- Railway Engineering
- Mountain Railway
- Metro City Manager
- Excavator Masters
- Bulldozer Challenge
- Crane Operator
- Mining Empire
- Giant Machines
- Construction Fleet
- Demolition Masters
- Road Builder
- Bridge Engineering
- Industrial Restoration
- Factory Machine Designer
- Heavy Equipment Auction
- Go Kart Legends
- Mini Moto Circuit
- Pocket Bike Challenge
- BMX Freestyle
- Mountain Bike World
- Downhill Masters
- Cross Country Cycling
- E Bike Engineering
- Scooter Sport Lab
- Urban Mobility Manager
- Buggy Racing World
- UTV Challenge
- Rock Crawling Masters
- Dune Buggy Expedition
- Amphibious Machines
- Expedition Vehicle Garage
- Overland World
- Extreme Vehicle Challenge
- Historic Utility Vehicles
- Special Vehicle Designer
- Rescue Fleet Tycoon
- Fire Engine Legends
- Ambulance Garage
- Airport Ground Crew
- Mountain Rescue Machines
- Coastguard Fleet
- Disaster Response Logistics
- Emergency Vehicle Restoration
- Urban Fire Response
- Rescue Operations Manager
- Drone Racing World
- Robot Arena Engineering
- Autonomous Mobility Lab
- Robot Farm
- Industrial Robot Designer
- Rescue Drone Mission
- Warehouse Automation Tycoon
- Underwater Robotics Lab
- RoboRally Constructors
- Future Mobility Challenge
- Lunar Rover Garage
- Mars Expedition Fleet
- Spacecraft Hangar
- Planetary Rover Challenge
- Orbital Cargo Manager
- Space Station Engineer
- Asteroid Survey Mission
- Interplanetary Transport Tycoon
- Deep Space Explorer
- Machines of the Future
- Balloon Festival Tycoon
- Airship Legends
- Dirigible Restoration
- Paraglider Challenge
- Hang Glider World
- Aerostat Engineering
- Precision Balloon Rally
- Vintage Airship Museum
- Sky Expedition Manager
- Experimental Flight Lab
- Rally: Alpine Tarmac Championship
- Rally: Gravel Stages World Tour
- Rally: Snow and Ice Masters
- Rally Raid: Desert Endurance Expedition
- Rally Raid: Cross-Continent Marathon
- Rallycross: Mixed-Surface Arena
- Hillclimb: Mountain Pass Legends
- Historic Rally Revival
- Rally Co-Driver and Pace-Note Academy
- Rally Team Principal and Service Park
- Drag Racing: Eighth-Mile Showdown
- Drag Racing: Quarter-Mile Championship
- Drag Racing: Half-Mile Velocity Trials
- Drag Racing: One-Mile Supersprint
- Drag Racing: Multi-Distance Grand Slam
- American Stock Car Oval Series
- Short Track Saturday Night
- Dirt Track Sprint Car World
- Midget and Modified Dirt Nationals
- American Road Course Endurance
- Time Attack and Track Day League
- Figure-Eight and Stadium Racing
- Demolition Derby: Fictional Arena League
- Ice Oval and Snowcross Racing
- Desert Trophy Truck Challenge
- Rock Crawling and Technical 4x4 Trials
- Mud Bog and Tractor Pull Arena
- American Flat Track Championship
- Supercross Stadium Tour
- Enduro and Hard Enduro Expedition
- Hillclimb Motorcycle Masters
- Monster Truck Freestyle and Racing League
- Big Rig Truck Pull Championship
- Truck Circuit and Endurance Cup
- Offshore Powerboat Endurance World
- Hydroplane and Unlimited Boat Racing
- Sailing Regatta and Ocean Passage Cup
- Air Race and Precision Navigation Series
- Glider Cross-Country and Precision Trials
- Tractor Pull and Agricultural Trials
- Snowmobile Cross-Country and Oval Series
- Kart Sprint, Endurance and Relay Cup
- UTV and Side-by-Side Desert Rally
- Heavy Equipment Precision Operator Trials
- Rail Heritage Timekeeping and Precision Challenge
- Autonomous Robotics Racing Grand Prix
- Planetary Rover Endurance and Navigation Trials
- Drone Racing and Precision Flight League
- Rescue Fleet Teamwork and Timed Response Trials
- CASHUP NASCAR: Stock Car World Career
- NASCAR-Style Cup Stock Car Championship
- NASCAR-Style Xfinity Development Series
- NASCAR-Style Truck Racing Series
- NASCAR Short Track and Regional Tour
- NASCAR Superspeedway Drafting Masters
- NASCAR Road Course Challenge
- NASCAR Dirt Track Exhibition Series
- Stock Car Qualifying and Pole Position
- Stock Car Pit Crew Strategy Simulator
- Stock Car Team Owner and Race Operations
- Stock Car Multi-Race Season Manager
- Stock Car Legends: Historic Era Career
- CASHUP ELECTRIC: EV Racing World
- Electric Performance Garage and Battery Engineering
- Electric Formula and Prototype Endurance
- EV Hillclimb and Time Attack League
- Electric Rally and Rallycross Championship
- EV Conversion, Restoration and Tuning Lab
- CASHUP DAKAR: Cross-Country Rally Raid
- Dakar-Style Navigation and Marathon Rally
- Desert Bivouac, Service Crew and Logistics
- Rally Raid Motorbike and Quad Expedition
- Rally Raid Truck and UTV Challenge

### Espansioni motorsport e programmi nominati
{
  "version": 1,
  "addedConcepts": 73,
  "focus": [
    "rally",
    "american-motorsport",
    "drag-racing-multi-distance",
    "cross-division-competition",
    "NASCAR",
    "CASHUP-ELECTRIC",
    "CASHUP-DAKAR",
    "cross-sector-electric-motors",
    "electric-rail-and-marine",
    "electric-aviation-and-drones",
    "industrial-electric-drives",
    "electric-agriculture-and-construction"
  ],
  "status": "concept-backlog-only"
}
{
  "CASHUP NASCAR": {
    "scope": "Stock-car oval, superspeedway, short-track, road-course, truck and development-series game family.",
    "status": "concept-backlog-only",
    "officialBranding": "Official NASCAR name, series names, logos, teams, drivers, cars, liveries and tracks require formal rights clearance; otherwise use fictional equivalents."
  },
  "CASHUP ELECTRIC": {
    "scope": "A permanent cross-sector electric propulsion and motor-systems family: passenger/commercial EVs, racing, motorcycles, micromobility, off-road, marine, rail traction, aircraft, rotorcraft, drones, agricultural/construction/mining machines, emergency fleets, industrial drives, robotics, warehousing, building systems, underwater and space vehicles; includes batteries, inverters, controls, charging, conversion, restoration, fleet operations and circularity.",
    "status": "concept-backlog-only",
    "crossSectorCatalogue": "games/electric-motors-mobility-catalog.json"
  },
  "CASHUP DAKAR": {
    "scope": "Cross-country rally raid for cars, bikes, quads, trucks and UTVs; navigation, bivouacs, endurance, service teams and logistics.",
    "status": "concept-backlog-only"
  }
}
### Personalizzazione universale
{
  "policyRef": "games/universal-customization-calibration-policy.json",
  "principle": "Every concept supports user-directed customization, calibration, preview and relevant testing within compatibility, safety and fair-play constraints."
}

**Cronologia:** una ricostruzione conversazionale precedente riportava 253 concept, poi 302; il file oggi presente nel ramo dichiara 326. La fonte prevalente per l'inventario attuale è il JSON di repository, ma i conteggi storici restano registrati e la cronologia dei commit va usata per datare le variazioni. Non presentare 326 concept come 326 giochi finiti.

## A4. Controlli economici da applicare a ogni divisione
- Ricavi sono modelli possibili, non incassi.
- Costi iniziali e ricorrenti non quotati restano sconosciuti, non zero.
- Ogni divisione deve specificare costi variabili, commissioni, imposte, rimborsi, frodi, assistenza e margine netto.
- Nessun budget spesa o ricorrente è autorizzato nel file di matrice.
- Ogni attivazione deve superare i gate specifici della divisione.


## A5. Ripartizione dei 326 concept Machines & Mobility per divisione

Conteggi ricavati raggruppando il campo `domainName` del JSON, non stimati:
### Automotive & Motorsport — 110 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Dal Rottame al Bolide; Garage dei Miracoli; Motore Leggendario; Telaio da Campione; Trapianto di Cavalli; Officina Sotto Pressione; City Car Evolution; Sleeper Legends; Street to Track; Turbo Factory; Classic Tuning Masters; Supercar Evolution; Rally Replica Garage; Lightweight Challenge; Electric Performance Lab; Hillclimb Legends; Montagna Italiana; Historic Hillclimb; Prototype Mountain; Formula in Salita; GT World Rivals; Touring Car Masters; Endurance Empire; Prototype Challenge; Formula Career; Track Day Unlimited; One Make Championship; Pit Stop Strategy; Circuit Architect; Rally Legends Garage; Gravel Masters; Snow Rally; Rallycross Arena; Desert Raid; Mud Warriors; Co-Driver Academy; Historic Rally Tour; Drift Kings CASHUP; Tandem Drift League; Gymkhana Masters; Slalom Racing; Parking Challenge; Precision Driver; Build Your Supercar; Prototype Designer; Race Team Manager; Motorsport Tycoon; Racing Auction House; Car Collection Empire; Engine Engineer; Aerodynamics Lab; The Forgotten Barn; One Car Ten Races; Budget vs Supercar; The Impossible Build; The Last Garage; Legends Reborn; Global Garage Exchange; CASHUP World Motorsport; Rally: Alpine Tarmac Championship; Rally: Gravel Stages World Tour; Rally: Snow and Ice Masters; Rally Raid: Desert Endurance Expedition; Rally Raid: Cross-Continent Marathon; Rallycross: Mixed-Surface Arena; Hillclimb: Mountain Pass Legends; Historic Rally Revival; Rally Co-Driver and Pace-Note Academy; Rally Team Principal and Service Park; Drag Racing: Eighth-Mile Showdown; Drag Racing: Quarter-Mile Championship; Drag Racing: Half-Mile Velocity Trials; Drag Racing: One-Mile Supersprint; Drag Racing: Multi-Distance Grand Slam; American Stock Car Oval Series; Short Track Saturday Night; Dirt Track Sprint Car World; Midget and Modified Dirt Nationals; American Road Course Endurance; Time Attack and Track Day League; Figure-Eight and Stadium Racing; Demolition Derby: Fictional Arena League; Ice Oval and Snowcross Racing; Desert Trophy Truck Challenge; Rock Crawling and Technical 4x4 Trials; Mud Bog and Tractor Pull Arena; CASHUP NASCAR: Stock Car World Career; NASCAR-Style Cup Stock Car Championship; NASCAR-Style Xfinity Development Series; NASCAR-Style Truck Racing Series; NASCAR Short Track and Regional Tour; NASCAR Superspeedway Drafting Masters; NASCAR Road Course Challenge; NASCAR Dirt Track Exhibition Series; Stock Car Qualifying and Pole Position; Stock Car Pit Crew Strategy Simulator; Stock Car Team Owner and Race Operations; Stock Car Multi-Race Season Manager; Stock Car Legends: Historic Era Career; CASHUP ELECTRIC: EV Racing World; Electric Performance Garage and Battery Engineering; Electric Formula and Prototype Endurance; EV Hillclimb and Time Attack League; Electric Rally and Rallycross Championship; EV Conversion, Restoration and Tuning Lab; CASHUP DAKAR: Cross-Country Rally Raid; Dakar-Style Navigation and Marathon Rally; Desert Bivouac, Service Crew and Logistics; Rally Raid Motorbike and Quad Expedition; Rally Raid Truck and UTV Challenge

### Aircraft & Aviation — 22 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Aircraft Resurrection; Hangar Legends; Vintage Flyers; Air Racing Championship; Sky Acrobatics; Airshow Empire; Aircraft Engineer; Flight Test Academy; Cargo Airlines; Bush Pilot Adventures; Mountain Air Rescue; Seaplane Challenge; Glider Masters; Jet Factory; Airport Tycoon; Air Fleet Manager; Aviation Museum; Crosswind Challenge; Sky Rally; The Last Hangar; Air Race and Precision Navigation Series; Glider Cross-Country and Precision Trials

### Helicopter & Rescue — 10 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Helicopter Legends; Rescue Pilot; Mountain Helicopter; Fire Helicopter Team; Offshore Helicopter; Helicopter Construction; Rotor Racing; Rescue Fleet Manager; Search & Rescue World; Vintage Rotor

### Marine & Powerboat — 23 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Powerboat Racing; Offshore Legends; Hydroplane Masters; Classic Boat Resurrection; Wooden Boat Workshop; Yacht Designer; Sailing Championship; Ocean Explorer; Shipyard Empire; Cargo Ship Manager; Port Tycoon; Ferry Empire; Fishing Fleet; Deep Sea Challenge; Jet Ski World; Watercraft Tuning; Submarine Explorer; Ocean Rescue; Sailboat Restoration; Global Maritime Empire; Offshore Powerboat Endurance World; Hydroplane and Unlimited Boat Racing; Sailing Regatta and Ocean Passage Cup

### Motorcycles & Two Wheels — 24 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Motorcycle Resurrection; Moto Career; Superbike Legends; Motocross World; Enduro Masters; Trial Challenge; Speedway Legends; Drag Bike Racing; Hillclimb Moto; Cafe Racer Garage; Custom Bike Empire; Adventure Motorcycle; Electric Moto Lab; Scooter Evolution; Motorcycle Mechanic; Vintage Motorcycle Museum; Sidecar Racing; Quad Racing; Supermoto Challenge; Two Wheels World; American Flat Track Championship; Supercross Stadium Tour; Enduro and Hard Enduro Expedition; Hillclimb Motorcycle Masters

### Agriculture & Tractors — 16 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Tractor Resurrection; Tractor Legends; Tractor Pulling Championship; Farm Machine Garage; Harvest Masters; Combine Harvester Simulator; Vintage Farm Empire; Modern Farm Engineering; Tractor Custom Garage; Agricultural Transport; Forestry Machines; Farm Fleet Manager; Agricultural Innovation Lab; Mud Tractor Challenge; World Farming Tycoon; Tractor Pull and Agricultural Trials

### Snow & Ice Machines — 16 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Snowmobile Racing; Snowmobile Resurrection; Ice Rally Legends; Ice Speedway; Snowcat Simulator; Ski Resort Empire; Snow Grooming Masters; Bobsleigh Engineering; Skeleton Challenge; Alpine Racing Manager; Snow Rescue; Ice Boat Racing; Winter Truck Challenge; Frozen Mountain Explorer; Winter Machines World; Snowmobile Cross-Country and Oval Series

### Trucks & Heavy Transport — 15 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Truck Resurrection; Truck Racing Championship; Heavy Haul Masters; Monster Truck Arena; Bus Restoration; Coach Empire; Logistics World; Road Train Simulator; Offroad Truck Challenge; Electric Truck Lab; Fire Truck Heroes; Rescue Vehicle Garage; Monster Truck Freestyle and Racing League; Big Rig Truck Pull Championship; Truck Circuit and Endurance Cup

### Railways & Locomotives — 11 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Steam Locomotive Resurrection; Railway Empire Builder; Train Driver Legends; High Speed Challenge; Freight Train Manager; Railway Workshop; Vintage Rail Museum; Railway Engineering; Mountain Railway; Metro City Manager; Rail Heritage Timekeeping and Precision Challenge

### Construction & Industrial Machines — 13 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Excavator Masters; Bulldozer Challenge; Crane Operator; Mining Empire; Giant Machines; Construction Fleet; Demolition Masters; Road Builder; Bridge Engineering; Industrial Restoration; Factory Machine Designer; Heavy Equipment Auction; Heavy Equipment Precision Operator Trials

### Karting & Micromobility — 11 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Go Kart Legends; Mini Moto Circuit; Pocket Bike Challenge; BMX Freestyle; Mountain Bike World; Downhill Masters; Cross Country Cycling; E Bike Engineering; Scooter Sport Lab; Urban Mobility Manager; Kart Sprint, Endurance and Relay Cup

### Offroad & Special Vehicles — 11 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Buggy Racing World; UTV Challenge; Rock Crawling Masters; Dune Buggy Expedition; Amphibious Machines; Expedition Vehicle Garage; Overland World; Extreme Vehicle Challenge; Historic Utility Vehicles; Special Vehicle Designer; UTV and Side-by-Side Desert Rally

### Emergency & Rescue Vehicles — 11 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Rescue Fleet Tycoon; Fire Engine Legends; Ambulance Garage; Airport Ground Crew; Mountain Rescue Machines; Coastguard Fleet; Disaster Response Logistics; Emergency Vehicle Restoration; Urban Fire Response; Rescue Operations Manager; Rescue Fleet Teamwork and Timed Response Trials

### Robotics & Autonomous Machines — 11 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Drone Racing World; Robot Arena Engineering; Autonomous Mobility Lab; Robot Farm; Industrial Robot Designer; Rescue Drone Mission; Warehouse Automation Tycoon; Underwater Robotics Lab; RoboRally Constructors; Future Mobility Challenge; Autonomous Robotics Racing Grand Prix

### Space & Exploration Vehicles — 11 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Lunar Rover Garage; Mars Expedition Fleet; Spacecraft Hangar; Planetary Rover Challenge; Orbital Cargo Manager; Space Station Engineer; Asteroid Survey Mission; Interplanetary Transport Tycoon; Deep Space Explorer; Machines of the Future; Planetary Rover Endurance and Navigation Trials

### Alternative Flight & Ballooning — 11 concept
- Tipologie presenti: simulation, management, restoration, competition, engineering
- Titoli: Balloon Festival Tycoon; Airship Legends; Dirigible Restoration; Paraglider Challenge; Hang Glider World; Aerostat Engineering; Precision Balloon Rally; Vintage Airship Museum; Sky Expedition Manager; Experimental Flight Lab; Drone Racing and Precision Flight League

La somma delle 16 divisioni è 326 concept. Il catalogo prevede cinque tipologie ricorrenti: simulazione, gestione, restauro, competizione e ingegneria. I concept sono marcati `idea-backlog` e `not-implemented`; non sono giochi funzionanti.

## A6. Espansione motorsport aggiunta al catalogo

Il campo `racingExpansion` registra **73 concept aggiunti** nella versione di espansione, con focus su:
- rally;
- motorsport americano;
- drag racing a più distanze;
- competizioni cross-divisione;
- famiglie CASHUP NASCAR, CASHUP ELECTRIC e CASHUP DAKAR;
- motorizzazioni elettriche per auto, moto, micromobilità, fuoristrada, nautica, ferrovie, aviazione, droni, agricoltura, costruzioni, miniere, emergenza, industria, robotica, magazzini, sistemi edilizi, mezzi subacquei e spaziali.

Dettagli obbligatori:
- drag racing: 1/8 miglio, 1/4 miglio, 1/2 miglio e 1 miglio, oltre a una competizione multi-distanza;
- NASCAR: stock car ovali, superspeedway, short track, road course, truck/development series, qualifiche, pit crew, gestione team e stagioni. Il marchio ufficiale, loghi, nomi di serie, team, piloti, auto, livree e circuiti richiedono diritti; altrimenti usare equivalenti originali fittizi;
- ELECTRIC: famiglia trasversale permanente su propulsione elettrica, batterie, inverter, controlli, ricarica, conversione, restauro, flotte e circolarità;
- DAKAR: rally-raid per auto, moto, quad, camion e UTV, navigazione, bivacchi, endurance, squadre assistenza e logistica.

## A7. Personalizzazione universale

Il catalogo richiama `games/universal-customization-calibration-policy.json`: ogni concept deve supportare personalizzazione e calibrazione guidate dall'utente, anteprima e test pertinenti, entro limiti di compatibilità, sicurezza e fair play. Le modifiche non devono essere applicate senza anteprima e prova quando rilevante.

## A8. Criteri IP e release specifici per Machines & Mobility

La policy del catalogo impone:
- sviluppo interno CASHUP e titolarità di codice, gameplay, grafica, audio, nomi e mondi originali;
- uso di convenzioni generali di genere come ispirazione, senza copiare format, sceneggiature, episodi, asset, brand, circuiti o segreti commerciali;
- veicoli originali/fittizi come impostazione predefinita; marchi, loghi, design protetti, circuiti, eventi e likeness reali richiedono autorizzazioni;
- ogni gioco deve avere loop di gioco distinto, contenuti, UX, accessibilità, localizzazione, privacy/sicurezza, test automatici, QA su dispositivi, revisione prestazioni e approvazione release;
- concept, scaffold, variazione procedurale, reskin, rotazione di mappa o preset di difficoltà non valgono come giochi completi.


## Addendum di provenienza — decisioni giochi (24/12/2026)

La decisione utente recuperata del 21/12/2026 23:34 UTC è: catalogo principale «più di 25 milioni» e «25 milioni non lo consideriamo più». Il requisito è quindi superiore a 25.000.000; non è un target esatto di 25M e non è stata recuperata una soglia numerica per il lancio principale. L'utente ha richiesto 20.000 mini-giochi in una sezione separata, esclusi dal conteggio principale. I valori 20.000.000 di giochi principali al lancio e 6.500.000 mini-giochi provenivano da precedenti riepiloghi dell'assistente e non sono decisioni primarie dell'utente: non devono restare attivi.


## Addendum asset storici e provenienza (24/12/2026)

Gli ZIP iniziali e il workbook sono stati aperti e analizzati. Il pacchetto lancio globale proponeva un pilota Italia e un rollout commerciale country-by-country: è una raccomandazione storica del pacchetto, non una decisione dell'utente che sostituisce la visione di ecosistema globale completo. Il workbook economico proponeva 10.000 MAU × 0,50 €/utente/mese, premi 40%, costi ipotetici e scenari; tutti valori illustrativi, non budget/ricavi approvati. Le prime app web/mobile erano demo; il wrapper Android apriva il sito in WebView; il mobile Supabase v2 non leggeva passi reali e usava `persistSession:false`; lo starter wallet client aveva mismatch di campi rispetto allo SQL. Dettagli e limiti in `docs/CASHUP_EARLY_ASSET_RECONCILIATION_2026-12-24.md`.
