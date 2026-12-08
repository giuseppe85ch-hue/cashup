# CASHUP — Audit generale del progetto

**Data di verifica:** 9 dicembre 2026  
**Repository:** https://github.com/giuseppe85ch-hue/cashup  
**Sito pubblico:** https://cashup-859.pages.dev/  
**Backend:** Supabase, progetto `fzcricigqqpzcujrenkf`, regione `eu-west-1`  
**Tipo di documento:** audit tecnico e di prodotto basato sul repository, sul database e sulle verifiche disponibili. Non è una certificazione, un penetration test indipendente o un parere legale.

## 1. Sintesi esecutiva

CASHUP è un progetto internazionale di engagement, premi, commercio affiliato, intrattenimento e servizi digitali. Il perimetro originale viene conservato: questo audit non sostituisce né restringe il Master Plan.

La base tecnica esiste, ma il prodotto non è pronto per un lancio commerciale internazionale. Sono presenti una web app pubblica, autenticazione email, profili, una shell Expo per Android/iOS, integrazione nativa Health Connect/HealthKit in sviluppo, quattro prototipi di gioco, cataloghi concettuali, tabelle Supabase con RLS e funzioni Edge. Numerosi moduli restano prototipi, documentazione o roadmap.

**Nessuna vulnerabilità critica è stata restituita dai controlli Supabase eseguiti in questa verifica.** Il controllo sicurezza ha restituito due avvisi: protezione password compromesse disattivata e tre funzioni SECURITY DEFINER eseguibili da utenti autenticati. L'ispezione SQL ha confermato che queste funzioni negano l'esecuzione anonima, verificano `auth.uid()`, limitano le righe al proprietario, bloccano le righe durante il claim e hanno search_path fissato. I tre avvisi non vanno ignorati: sono spiegati sotto.

Il progetto Supabase risulta `ACTIVE_HEALTHY`; tutte le 19 tabelle pubbliche esaminate hanno RLS attivo, 15 anche FORCE RLS. I ruoli anonimo e autenticato non possono creare oggetti nello schema public. Le tabelle espongono a authenticated soltanto i privilegi elencati e le policy limitano i dati per proprietario/fondatore. Sono stati rilevati 13 indici segnalati come inutilizzati: non vanno rimossi senza analisi del periodo di osservazione e del carico reale.

## 2. Visione e requisiti da preservare

Il progetto deve mantenere la visione internazionale e l'ecosistema storico, con due percorsi distinti: utenti privati e aziende/professionisti che vogliono promuovere prodotti, servizi, offerte, campagne e partnership.

### Core e ricompense
- CASHUP Steps, attività, obiettivi, livelli, punti, missioni, visite, calendario, eventi, sfide lampo, Hall of Fame, Mystery Box e notifiche.
- Wallet, storico punti, premi, referral e cashback; mantenere separati punti, crediti promozionali, cashback, commissioni e denaro.
- Nessuna promessa di denaro o premio riscattabile prima di finanziamento, validazione server-side, antifrode, riconciliazione e riscatto realmente collaudati.

### Commercio e ricavi
- CASHUP MARKET come vetrina affiliata generalista: ricerca, categorie, schede, filtri, confronto e collegamenti ai merchant. Nel modello affiliato standard il checkout, la spedizione e il reso restano al partner.
- CASHUP DEALS, offerte, coupon, campagne e missioni sponsorizzate; CASHUP SELLER e marketplace di venditori terzi.
- CASHUP LUXURY con verifica di autenticità e provenienza.
- CASHUP LIVE con dirette, vendita a prezzo fisso e **aste online**: le aste sono parte della visione storica e non devono essere eliminate. Richiedono offerte server-authoritative, timer atomici, anti-manipolazione, pagamenti, dispute e verifica normativa paese per paese.
- Ricavi prioritari da affiliazioni, commissioni validate, pubblicità diretta, posizionamenti sponsorizzati, sponsor, campagne e accordi ibridi. Cashback soltanto se autorizzato e interamente coperto da commissioni effettivamente validate.
- Le offerte pubblicate devono essere selezionate e approvate; disclosure commerciale chiara e misurazione verificabile.

### Intrattenimento e community
- CASHUP ARCADE/GAMES, social, amici, gruppi, team, creator, media, musica, video, libri, audiolibri, corsi, ricette e strumenti culturali.
- Giochi di memoria, puzzle, quiz, matematica, parole, strategia, carte/tavolo, sport, simulazione, avventura, cucina, moda, animali, pesca, corse, cavalli, sport invernali e altre categorie.
- CASHUP MOTOR, MOTOR CLASSIC, RALLY, 4X4, ELECTRIC, DAKAR, NASCAR, MOTO GP, MOTOCROSS, ENDURO, OFFSHORE e SAILING; carriera, garage, restauro, tuning, circuiti, montagna, strada, campionati, tornei e sfide multiplayer. Marchi, veicoli, circuiti e campionati reali richiedono licenze.
- CASHUP KIDS, SPORTS, SIM, FISHING, TRAVEL, FOOD, HOME, AUTO, JOBS, EDUCATION, PETS, REAL ESTATE, BEAUTY, TECH, PRODUCTIVITY, LOCAL, MOBILITY, GREEN e FINANCE, ciascuno con limiti di settore, fonti e partner verificati.

### AI e distribuzione
- CASHUP BRAIN, LABS, TRANSLATE, STUDIO e AGENTS; API esterne prima di valutare un modello proprietario, con indipendenza dal provider, budget, log, permessi minimi e approvazioni umane.
- Presenza social globale e acquisizione attiva, senza inventare audience, utenti, conversioni o partnership.
- Lingue, valute, formati, layout RTL e disponibilità paese per paese.

### Vincoli economici e di controllo
- Nessuna spesa, abbonamento, account commerciale, contratto, accettazione di termini o campagna senza approvazione esplicita.
- Conservare il controllo del fondatore e non introdurre investitori/quote senza una nuova decisione.
- Ripartizione economica approvata come ipotesi futura: 30% reinvestimento/sviluppo, 20% riserva, 25% compenso titolare, 15% marketing/acquisizione, 10% innovazione. Applicarla solo a utili effettivi e dopo verifica fiscale/contabile.
- Gli obiettivi economici storici sono ambizioni, non previsioni o garanzie; distinguere GMV, fatturato CASHUP, commissioni validate, margine e utile netto.

## 3. Stato tecnico verificato

| Area | Stato verificato | Limite attuale |
|---|---|---|
| Web/PWA | Pubblicata su Cloudflare Pages | Verifiche end-to-end di produzione e aggiornamento cache da completare |
| Auth/profilo | Supabase email Auth e profilo presenti | Ripetere test account, recupero, conferma email e sessione |
| Steps | Bridge nativo Health Connect/HealthKit | Diagnostica origini in sviluppo; non è ancora dimostrato il filtro dei falsi passi su Xiaomi |
| Android | APK di test già installato dall'utente; CI release/emulatore disponibile | Serve prova fisica della build esatta dopo l'integrazione |
| iOS | Configurazione Expo e permesso HealthKit nel progetto | Nessuna IPA firmata o prova su iPhone attestata |
| Games | 10.000 schede concept in nove file; 100 categorie con voci e 500 pianificate | Quattro prototipi giocabili, non 10.000 giochi completi |
| Wallet | Ledger punti read-only proposto in PR 15 | Saldo euro dimostrativo; nessun denaro, pagamento o prelievo |
| Progressi giochi | Tabella cloud e scrittura client esistenti; lettura di ripristino proposta in PR 15 | Solo quattro prototipi; punteggi non anti-cheat |
| BRAIN | 550 ruoli catalogati, 4 Edge Functions attive, 5 memorie | Planner deterministico dry-run; nessun agente autonomo operativo o provider AI attivo |
| Ads/affiliate | Tabelle e funzione di verifica predisposte | Nessun provider/secret pubblicitario configurato; nessun merchant/accordo attivo |
| Premi/cashback/payout | Strutture dati iniziali | Non operativi e non devono essere promessi |

### Pull request e integrazioni
- PR 14: correzione titolo duplicato catalogo, unita a main il 9 dicembre 2026. È una correzione di catalogo, non una release completa.
- PR 13: diagnostica origini passi; riallineata a main. Richiede CI completa e test fisico.
- PR 15: storico punti e ripristino progressi cloud; riallineata a main. Richiede CI completa e test funzionali.
- PR 10: playbook commerciale/internazionale, ancora in bozza.
- PR 12: registro release, ancora in bozza.
- PR 8: inventario privacy, ancora aperta e basata su una versione precedente di main.
- PR 1, 3, 5, 6, 7 e 11: rami storici o proposte da non integrare in blocco; confrontare e portare solo modifiche isolate e necessarie.
- La presenza di un APK, di un deploy preview o di una compilazione simulatore non dimostra l'idoneità agli store o il funzionamento su dispositivo fisico.

## 4. Audit Supabase e sicurezza

### Controlli positivi
- Progetto attivo e sano; PostgreSQL 17.12.0.000.
- 19/19 tabelle pubbliche con RLS abilitato; 15/19 con FORCE RLS.
- Nessun privilegio CREATE su schema public per anon o authenticated.
- I privilegi di tabella esaminati sono concessi a authenticated e sono limitati alle operazioni previste; nessun grant anon rilevato.
- Le tabelle di profilo, punti, progressi, missioni, commissioni, click, notifiche e dati BRAIN hanno policy di proprietà o accesso founder.
- `points_ledger` è leggibile dal proprietario, non direttamente scrivibile dal client autenticato.
- Le funzioni di claim ricompensa verificano l'identità, richiedono evento/missione verificati e non già riscattati, usano lock di riga e scrivono nel ledger in modo atomico.
- Le funzioni SECURITY DEFINER esaminate negano l'esecuzione anonima e fissano il search_path. Lo schema public non è scrivibile dai ruoli client.
- BRAIN mantiene: `emergency_stop=true`, `autonomy_enabled=false`, budget automatico €0, approvazione umana per operazioni finanziarie e ad alto rischio.
- Le funzioni BRAIN consultive richiedono sessione, MFA AAL2 e founder attivo. Il planner è dry-run; il provider AI è disabilitato per impostazione.

### Avvisi e rischi da gestire
1. **Password compromesse:** Supabase segnala la protezione HIBP disattivata. Non attivarla con upgrade a pagamento senza consenso; resta un rischio residuo da documentare. Migliorare comunque UX e requisiti password senza creare falsa sicurezza.
2. **SECURITY DEFINER:** tre funzioni sono intenzionalmente invocabili da authenticated per claim/visite. Il linter le segnala perché sono nel public schema. Non revocare EXECUTE alla cieca: si romperebbero flussi previsti. Mantenere test negativi anonimi, test utente A/B, controllo auth.uid, lock, idempotenza e search_path.
3. **Passi manipolabili:** `cashup_daily_steps` permette a un utente autenticato di inserire/aggiornare il proprio totale. Questo dato è auto-dichiarato e non deve mai essere usato come prova di passi premiabili. Il valore letto dal client non è attestazione anti-frode.
4. **Progressi giochi manipolabili:** `player_game_progress` è per il salvataggio personale, non prova affidabile per premi o classifiche con valore economico.
5. **Verifica ads:** Edge Function `cashup-ad-reward-verify` ha `verify_jwt=false` perché usa firma HMAC del provider; valida la firma e ha vincolo univoco provider/evento. Il secret provider non è configurato, quindi restituisce 503 e non deve essere considerata operativa. Prima dell'attivazione servono test di replay/idempotenza, rotazione segreto, limiti richieste e verifica specifica del provider.
6. **Indici inutilizzati:** advisor performance segnala 13 indici. Non eliminarli finché non è analizzato il periodo di osservazione, il carico e le query reali.
7. **RLS FORCE:** quattro tabelle hanno RLS ma non FORCE RLS. Non è di per sé una vulnerabilità per i client; verificare i percorsi eseguiti da owner/service role e documentare perché FORCE non è richiesto.
8. **Privacy e dati sanitari:** limitare i dati a quanto necessario, non inviare campioni sanitari a terzi, definire retention, export/delete e dichiarazioni Health Connect/HealthKit.
9. **Supply chain:** `package.json` usa una versione semver range per supabase-js e i moduli browser importano il pacchetto da esm.sh con tag major mobile. Verificare lockfile, versioni risolte, dipendenze e pinning riproducibile prima del rilascio.
10. **Internazionalizzazione incompleta:** il selettore lingua modifica `lang` e direzione RTL ma non traduce le schermate; il selettore valuta formatta importi dimostrativi ma non applica tassi FX. Non pubblicizzare 41 lingue come interfaccia tradotta.

I controlli Supabase non sono un penetration test, un audit legale o una verifica di tutte le superfici HTTP. Prima del lancio serve test indipendente e test negativo tra account distinti.

## 5. Blocchi di rilascio

### P0 — Prima di qualunque premio o denaro reale
- Rendere server-authoritative passi, missioni, ads e punti; impedire che il client possa auto-assegnarsi punti.
- Definire ledger append-only, idempotenza, storni, riconciliazione, limiti giornalieri e tracciabilità.
- Separare saldo punti, cashback maturato, cashback in attesa, crediti e denaro.
- Verificare test di accesso tra account, replay, duplicati, manipolazione client e abuso API.

### P1 — Stabilità e privacy
- Chiudere i test CI di PR 13/15 e il test fisico della build risultante.
- Risolvere i 15 passi spurii con prove ripetibili: origine, timestamp, campioni, confronto Health Connect, passi reali e braccio fermo/in movimento. Non filtrare per nome sorgente senza evidenza.
- Testare login, logout, sessione scaduta, recupero password, profilo, Wallet, progressi e notifiche.
- Preparare privacy policy, termini, contatto ufficiale, data retention, export/delete, supporto e dichiarazioni store.
- Verificare iOS su ambiente Apple, capability HealthKit, firma e dispositivo reale.
- Pinning dipendenze e build riproducibili; test aggiornamento PWA/service worker.

### P2 — Internazionalizzazione e prodotto
- Implementare traduzioni effettive per ogni testo UI e flusso, fallback e revisione madrelingua.
- Valute: visualizzazione, tassi aggiornati con timestamp/fonte, arrotondamenti e prezzi per paese; non convertire saldo demo come se fosse denaro.
- Gestire formati data/numero, RTL, accessibilità, fusi orari, supporto e cataloghi localizzati.
- Ogni modulo deve avere criteri di accettazione, contenuti reali, licenze, test, supporto e unit economics.

### P3 — Motore commerciale
- Selezionare un primo network/merchant in base a commissioni, cookie, payout, paesi, feed/API, termini e qualità.
- Attivare pubblicità solo con provider approvato, consensi, limiti frequenza, disclosure e callback verificata.
- Ottenere accordi e finanziamento partner prima di pubblicare offerte o cashback.
- Misurare click, conversioni validate, commissioni approvate, rimborsi e margine netto.
- Costruire Seller/marketplace e Live/aste solo dopo pagamenti, dispute, moderazione e compliance.

## 6. Sequenza di lavoro raccomandata

1. Stabilizzare main e chiudere PR 13/15 solo con CI verde, revisione diff e build/artifact verificati.
2. Eseguire test fisico Android sullo Xiaomi e test iOS con dispositivo/ambiente Apple idoneo.
3. Chiudere audit backend, test negativi RLS e threat model dei flussi punti/missioni/ads.
4. Correggere il modello di fiducia dei passi e dei punteggi prima di premi.
5. Completare privacy, termini, supporto, identità commerciale e dichiarazioni store.
6. Implementare localizzazione reale e solo dopo dichiarare un paese/lingua supportato.
7. Attivare un primo canale affiliate/merchant con condizioni e dati misurabili, senza inventare partnership.
8. Rilasciare progressivamente le aree: Core/Steps → Market/Deals → Missions/Wallet/Rewards → Seller/Live/aste → community/media → giochi e verticali → BRAIN e AI.
9. Ogni fase richiede un budget esplicito, un limite di spesa, un criterio di successo e un criterio di arresto.

## 7. Regole di integrità del progetto

- Conservare idee e requisiti storici; aggiungere nuove decisioni senza cancellare quelle approvate.
- Non definire operativa una funzione solo perché esiste un file, una schermata, una tabella o una build.
- Nessuna promessa di premi, cashback, ricavi, disponibilità globale o partnership senza prova.
- Nessun merge, deploy, cambio RLS, rotazione segreti, provider, acquisto o contratto senza il controllo appropriato e l'autorizzazione prevista.
- Tutti i dati client di passi e giochi sono input non attendibili fino a verifica server-side.
- Ogni modifica va su branch separato, con test e revisione prima di main.

## 9. Aggiornamento verifiche e hardening — 9 dicembre 2026

### Modifiche in revisione, non ancora rilasciate
- **PR 13 — Steps:** la diagnostica legge i campioni senza il limite fisso di 2.000 e distingue le origini tramite nome e ID tecnico. Il totale mostrato continua a provenire dall'aggregato Health Connect/HealthKit. Le somme dei campioni per origine restano diagnostiche perché possono sovrapporsi. L'interfaccia chiarisce che CASHUP non può verificare autonomamente ogni singolo passo registrato dal provider.
- **Limite Steps ancora aperto:** questa diagnostica non corregge da sola i falsi positivi. Occorre identificare sul Poco M7 quale origine registra i passi quando il telefono viene mosso solo con il braccio; solo dopo si può valutare una correzione selettiva senza eliminare passi reali.
- **PR 15 — Wallet e progressi:** lo storico punti resta in sola lettura e con protezione contro risposte tardive dopo logout/cambio account. I progressi locali dei quattro giochi vengono separati per account tramite snapshot distinti, compreso lo spazio ospite. La cache locale dei passi viene associata al primo account CASHUP autenticato su quel dispositivo; un account diverso non può caricare quella cache.
- Queste modifiche sono ancora in bozza e richiedono i controlli CI sull'ultimo commit, oltre a test su dispositivo. Non sono state unite a main e non sono state pubblicate come nuova versione.

### Controlli CI in corso
- PR 13, commit `958818185cf69064ae3c9e4331921ee0df949a73`: controllo web superato; controlli iOS e compilazione Android ancora in esecuzione/in coda al momento dell'aggiornamento.
- PR 15, commit `610b850a3c1e70d3e875765d305b4fc829b831f1`: controllo web superato; Expo/Android e iOS ancora in esecuzione/in coda al momento dell'aggiornamento.

### Bloccanti che restano
- **Dipendenze — intervento in revisione PR 18:** proposti override compatibili per `image-size@2.0.4`, `postcss@8.5.34`, `glob@14.0.8` e `minimatch@11.0.11`. I tre avvisi high rilevati riguardano image-size, PostCSS e tar; il tar vulnerabile è nel toolchain Expo e la correzione completa richiede una linea tar 8/Node 22 oppure un aggiornamento coordinato del toolchain Expo. Non forzare l'aggiornamento Expo 54 → 57 senza test Android/iOS. PR 18 deve superare installazione, Expo Doctor, build e npm audit prima di ogni integrazione.
- **Dipendenze npm:** la CI più recente ha segnalato 22 vulnerabilità nella dependency tree (19 moderate, 3 high) durante `npm install`. Il riepilogo non espone gli advisory completi; prima di aggiornare serve ottenere l'output dettagliato di `npm audit`, distinguere dipendenze runtime e sviluppo e applicare soltanto aggiornamenti compatibili, evitando `npm audit fix --force` alla cieca.
- **Ordine integrazione:** PR 13 e PR 15 modificano entrambi `index.html`; non vanno uniti contemporaneamente senza riallineare il secondo ramo. Prima validare e integrare PR 13, poi riapplicare/riallineare PR 15 sulla nuova `main` e ripetere CI.
- Test fisico dei passi sul Poco M7 con origine dei campioni identificata; nessun filtro anti-falso-positivo è dichiarato operativo.
- Verifica end-to-end di registrazione, accesso, cambio account, storico punti e progressi cloud dopo CI.
- iOS: nessuna IPA firmata né prova su iPhone attestata; servono credenziali Apple Developer e test dispositivo.
- Privacy policy, termini, supporto, contatti aziendali verificati e procedure privacy prima di raccogliere dati o lanciare campagne.
- Traduzioni effettive: il selettore lingua modifica attualmente lingua/dir del documento, ma non traduce ancora tutte le schermate. Il selettore valuta cambia la formattazione, non applica tassi di cambio.
- Dipendenze e build riproducibili: fissare versioni e lockfile prima della release.
- Nessun provider pubblicitario, network affiliato, merchant, contratto, ricavo, pagamento, premio o cashback operativo verificato.
