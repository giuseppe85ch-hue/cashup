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
Nel tempo sono stati espressi obiettivi diversi: 100, 200, 600, 1.000 giochi al lancio; cataloghi da 1,5 milioni, 2 milioni, 10 milioni, 25 milioni e oltre; mini-giochi separati da 1.500, 3.000, 20.000 fino a 6,5 milioni. Questi numeri sono obiettivi storici e/o richieste di catalogo, non giochi effettivamente completati. La direzione più recente registrata ha mantenuto un obiettivo di catalogo di milioni di giochi, aperto a ulteriore crescita, con 100 categorie e una sezione mini-giochi separata. Il numero preciso di giochi pronti al lancio va definito solo dopo inventario, build, QA, diritti e test; non contare concept o prototipi come titoli completi.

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
