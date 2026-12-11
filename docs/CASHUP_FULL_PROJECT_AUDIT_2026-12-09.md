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


## 10. Aggiornamento audit approfondito — 11 dicembre 2026

Questa sezione integra la verifica del repository `main`, del progetto Supabase e dei workflow GitHub eseguita l'11 dicembre 2026. Non sostituisce le sezioni precedenti.

### 10.1 Architettura realmente distribuita
- La shell Expo nativa (`App.js`) apre la web app remota `https://cashup-859.pages.dev/` tramite React Native WebView. Di conseguenza gran parte dell'interfaccia e della logica di prodotto viene servita dal sito remoto: il test dell'APK dimostra che la shell si installa/avvia e che il bundle è incluso, ma non certifica ogni schermata, API, sessione o funzione remota.
- Il bridge nativo accetta richieste per passi e notifiche dalla pagina caricata. La navigazione è limitata all'origine HTTPS CASHUP; mantenere questo controllo rigoroso e non introdurre domini esterni nella WebView senza un bridge separato e ristretto.
- La lettura passi usa l'aggregato giornaliero Health Connect/HealthKit tramite `queryStatistics`. Nel ramo principale non è presente una validazione anti-falso-positivo per sorgente, dispositivo o campioni. Il valore aggregato riflette le fonti che il sistema Salute considera attendibili/attive e non costituisce prova antifrode.

### 10.2 Nuovi problemi verificati nel codice
1. **Nessun lockfile presente in `main`:** `package.json` dichiara `@supabase/supabase-js` con range `^2.57.0`; i workflow usano `npm install`. Senza `package-lock.json` non è garantita una risoluzione riproducibile e verificabile. Priorità alta prima di release: generare e committare lockfile, passare a `npm ci`, fissare le versioni dirette e ripetere audit/build.
2. **Steps cloud auto-dichiarati:** le policy attuali consentono all'utente autenticato di inserire e aggiornare la propria riga in `cashup_daily_steps`. Il codice web invia il totale letto dal client. È accettabile solo come sincronizzazione informativa del dato dell'utente; non è una prova server-verificata. Vietato usarlo per attribuire punti, cashback, classifiche con valore economico o premi.
3. **Punti Steps dimostrativi lato client:** la schermata calcola `floor(steps/100)` con limite 100 esclusivamente per visualizzazione. Non è un accredito ledger. Mantenere esplicita questa distinzione ed eliminare il calcolo dalla UI quando il motore premi server-side sarà pronto.
4. **Giochi: progressi non attendibili:** `games/cloud-progress.js` riceve score/best/plays dal client e li salva con upsert. Le policy RLS limitano la riga al proprietario ma non certificano la correttezza del punteggio. Il dato è un salvataggio personale, non prova per premi, tornei o classifiche con premi.
5. **Catalogo non equivalente a giochi pubblicabili:** il validatore controlla presenza di campi, ID univoci e conteggi (10.000 concetti, 100 categorie compilate e 500 pianificate). Non verifica che ogni voce sia un gioco implementato, che titoli/descrizioni siano distinti e di qualità, che i link/asset/licenze esistano o che ogni gioco superi QA. Il sito stesso dichiara quattro prototipi giocabili.
6. **Lingue e valute solo parziali:** `globalization.js` offre 41 selezioni lingua e una lista di valute, ma modifica soprattutto `lang`, direzione RTL e formattazione numerica. Non traduce i testi dell'interfaccia e non calcola cambi reali. Non pubblicizzare 41 interfacce localizzate o prezzi convertiti.
7. **Promemoria e visite:** le notifiche native sono pianificate localmente sul dispositivo; le preferenze cloud non garantiscono invio server-side. Il conteggio visite è limitato a tre intervalli giornalieri e le aperture da sole non generano punti. Testare fuso orario, ora legale, cambio dispositivo, reinstallazione e permessi revocati.
8. **WebView e disponibilità remota:** l'APK dipende dalla disponibilità e compatibilità della web app remota. Definire fallback offline chiaro, gestione aggiornamenti/cache, schermata errore e test di regressione del sito; il solo test di avvio in emulatore non verifica questi scenari.
9. **Wallet reale assente:** nel sito principale il saldo è dichiaratamente dimostrativo; non risultano provider di pagamento, prelievi, riconciliazione o un conto monetario. Punti, commissioni, crediti promozionali e denaro devono restare distinti.
10. **Funzione pubblicitaria non operativa:** la Edge Function `cashup-ad-reward-verify` ha `verify_jwt=false` e usa HMAC con segreto server-side, vincolo univoco su provider/evento e inserimento di eventi verificati. Il segreto del provider non è configurato, quindi l'endpoint restituisce 503. Non attivare senza documentazione ufficiale del provider, test firma/replay/duplicati, rotazione segreto, rate limit, limiti dimensione richiesta e monitoraggio.
11. **SECURITY DEFINER:** gli advisor Supabase continuano a segnalare tre RPC eseguibili da `authenticated`. L'ispezione SQL ha confermato che verificano `auth.uid()`, limitano i record al proprietario e applicano lock prima del claim; il warning è quindi un controllo da mantenere esplicitamente, non una ragione per revocare EXECUTE alla cieca. Prima di ogni release eseguire test anonimo, account A contro account B, evento non verificato, duplicato e claim ripetuto.
12. **Password compromesse:** la protezione Supabase contro password note come compromesse risulta disattivata. Valutare l'attivazione solo dopo aver verificato costi/limiti del piano e senza upgrade automatico; nel frattempo non presentare la protezione come attiva.
13. **CI non completa:** il workflow nativo PR 19 ha superato la build APK e l'installazione/avvio in emulatore per 30 secondi senza errori React Native fatali. Nel workflow unificato la build Android era ancora in corso e la build iOS Simulator è stata annullata. I controlli iOS delle PR 13/15 risultavano in coda. Non dichiarare iOS verificato né integrare PR incomplete.
14. **Test Android non equivale a test dispositivo:** l'emulatore non verifica il comportamento Health Connect reale, produttori Android, permessi, dati aggregati, notifiche in background, risparmio energetico, login su rete mobile o aggiornamento dell'app già installata.
15. **Versionamento app:** `app.json` dichiara versione `1.0.0` e Android `versionCode: 1`. Prima di una distribuzione pubblica serve una politica di incremento versione/build number e firma di release controllata. Non distribuire artifact di CI come APK Play Store definitivo senza verificare firma, keystore e canale.

### 10.3 Risultati database aggiornati
- Gli advisor Supabase non hanno restituito finding critici nei controlli eseguiti; sono presenti i warning già descritti e 13 indici segnalati come non usati. L'assenza di finding critici non equivale a penetration test.
- Le policy esaminate per `points_ledger`, `cashup_ad_reward_events` e `cashup_mission_verifications` consentono la lettura del proprietario, ma non INSERT/UPDATE diretti al ruolo authenticated. Gli eventi di verifica devono quindi continuare a essere creati solo dal percorso server privilegiato.
- `player_game_progress` consente INSERT/UPDATE/DELETE del proprio utente: appropriato per salvataggi personali, non per punteggi certificati.
- `cashup_daily_steps` consente INSERT/UPDATE del proprio utente: dato auto-dichiarato, non premiabile.
- Il vincolo univoco `(provider, provider_event_id)` sugli eventi pubblicitari protegge dai duplicati dello stesso evento; la risposta duplicata non deve mai essere interpretata come un nuovo accredito.

### 10.4 Idee competitive raccomandate, da aggiungere senza restringere il Master Plan
1. **CASHUP Partner Hub:** area B2B per merchant/brand con profilo verificato, creazione campagne, budget prepagato o pagamento a performance, segmenti consentiti, dashboard click/conversioni/commissioni e fatture. Ricavo: setup/campagne/commissioni; nessun costo fisso a carico CASHUP prima di accordo.
2. **CASHUP Offer Quality Score:** punteggio interno per offerte basato su prezzo verificabile, risparmio reale rispetto a prezzo storico disponibile, qualità merchant, resi, conversioni validate, commissione netta e reclami. Ordinare per valore utente e margine netto, non per offerta più remunerativa soltanto.
3. **CASHUP Universal Reward Ledger:** un solo registro append-only con tipi distinti (punti, credito promozionale, cashback maturato, cashback approvato, storno, pagamento), idempotency key, riferimento partner, stato e riconciliazione. Nessun saldo modificabile direttamente dal client.
4. **CASHUP Trust & Fraud Engine:** controlli progressivi su duplicati, velocità anomala, device/account abuse, sorgente dei passi, eventi ripetuti, conversioni annullate e pattern di referral. Regole trasparenti, revisione manuale e ricorso; niente blocchi automatici opachi.
5. **CASHUP Missions Studio:** campagne sponsorizzate configurabili con obiettivi misurabili, budget massimo, disponibilità per paese, prova server-side, tetto per utente e stop automatico quando il budget partner finisce.
6. **CASHUP Price & Deal Watch:** confronto prezzi e avvisi di variazione solo con feed/licenze e storico affidabili; affiliate attribution e disclosure chiare.
7. **CASHUP LIVE Commerce & Auctions:** aste con server-authoritative clock, offerte atomiche, deposito/garanzia dove legale, regole anti-sniping trasparenti, identità venditore, moderazione, dispute e commissioni. Non attivare prima dei flussi pagamento e compliance.
8. **CASHUP Creator/Local Business Referrals:** link e codici tracciati con attribuzione verificabile, pagamenti solo su commissioni approvate e periodo di reso scaduto; niente schema piramidale o premi per semplice reclutamento.
9. **CASHUP Loyalty Pass:** livelli e benefit non monetari finanziati dai partner (accesso, sconti, contenuti, cosmetici digitali), con limiti di costo e nessun vantaggio pay-to-win nelle competizioni a premio.
10. **CASHUP Global Launch Readiness:** matrice paese per paese con lingue tradotte, valuta/FX, tasse, privacy, età, pagamenti, merchant, disponibilità, supporto e store compliance. Lancio globale come architettura; attivazione commerciale progressiva per paesi realmente pronti.

### 10.5 Piano correzioni ordinato per priorità
- **P0 — Sicurezza e integrità premi:** mantenere disattivati premi/denaro; bloccare qualsiasi uso premiabile di passi e score client; testare tutte le RPC di claim; definire ledger append-only e riconciliazione prima di denaro reale.
- **P1 — Riproducibilità e qualità release:** introdurre lockfile, `npm ci`, audit dipendenze completo e CI su Android/iOS/web; firma e versionamento release; test WebView su rete assente e aggiornamento remoto.
- **P1 — Steps:** test sul Poco M7 con sorgenti Health Connect e campioni; identificare l'app/sorgente che causa i passi spurii prima di qualsiasi filtro; distinguere totale aggregato e fonte diagnostica.
- **P1 — Privacy:** pubblicare documenti reali, procedure export/delete, contatto supporto e dichiarazioni Health Connect/HealthKit; testare revoca permessi e cancellazione account.
- **P2 — Localizzazione:** creare dizionari per schermata, traduzione verificata, fallback, RTL e valute con tassi/fonte/data; test automatici per stringhe mancanti.
- **P2 — Giochi:** passare da catalogo concept a produzione selettiva; implementare prima 10–20 giochi completi e ben rifiniti, poi ampliare in base a retention, costo QA e monetizzazione.
- **P2 — Ricavi:** avviare un solo canale affiliato e una sola campagna sponsor pilota dopo approvazione partner; misurare commissione approvata, conversion rate, resi, ricavo netto e costo di supporto.
- **P3 — Ecosistema:** sviluppare Partner Hub, Offer Quality Score, Missions Studio e aste solo dopo le fondamenta P0/P1.

### 10.6 Limiti della verifica
Questa revisione ha esaminato il ramo `main`, i file applicativi principali, i workflow, la configurazione Expo, i cataloghi e i moduli Supabase disponibili tramite strumenti collegati. Non ha eseguito penetration test indipendente, test fisico su tutti i dispositivi, revisione legale/fiscale, test di carico, verifica di account commerciali o prove reali con provider pubblicitari/affiliate. Le funzioni non osservabili o non collegate restano non verificate.
