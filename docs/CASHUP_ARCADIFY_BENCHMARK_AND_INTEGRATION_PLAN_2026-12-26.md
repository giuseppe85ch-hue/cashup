# CASHUP ARCADIFY — benchmark funzionale e piano d'integrazione
Data di registrazione: 2026-12-26
Stato: BENCHMARK APPROVATO COME RIFERIMENTO; ANALISI/INTEGRAZIONE TECNICA DA ESEGUIRE
Acquisto: NON EFFETTUATO
Spesa autorizzata: NO
Contratti/account provider/attivazioni esterne: NON AUTORIZZATI
Fonte primaria: https://www.codester.com/items/74380/arcadify-laravel-html5-game-portal
Prodotto: Arcadify — Laravel HTML5 Game Portal, Codester item 74380.

## 1. Decisione e perimetro
Arcadify è il riferimento esterno indicato dall'utente per ispirare e migliorare CASHUP ARCADE/GAMES. La direzione è integrare nel progetto CASHUP le capacità funzionali utili, riprogettandole e implementandole in modo originale e coerente con architettura, marchio, regole economiche, sicurezza e proprietà intellettuale CASHUP. Non è una decisione di acquistare Arcadify, adottarne il codice, sostituire CASHUP con il prodotto, né importare automaticamente giochi di terzi.

Questa registrazione è cumulativa e non sostituisce documenti, target o decisioni precedenti.

## 2. Cosa offre il riferimento secondo la scheda prodotto
La scheda dichiara oltre 24.000 giochi importabili tramite sei network/provider: GameMonetize, GameDistribution, GamePix, Famobi, Gamezop e HTMLGames.com. I giochi NON sono inclusi nel pacchetto software: l'importazione dipende dai programmi ufficiali, dagli account publisher e dalle condizioni/licenze dei singoli provider.

Funzioni pubblicizzate:
- Portale HTML5 self-hosted con Laravel 12, Filament 5, Livewire 4, Tailwind CSS 4 e Alpine.js.
- Catalogo dinamico: categorie, tag, carousel, gioco della settimana, trending, novità, più giocati, valutazioni e raccomandazioni.
- Ricerca live e FULLTEXT progettata per cataloghi di decine di migliaia di giochi.
- Avvio immediato in browser, fullscreen/theater, preferiti, like, condivisione, commenti e segnalazioni.
- Gamification: XP, 100 livelli, 53 achievement, 16 emblemi, 124 avatar cosmetici; classifiche per XP e tempo di gioco con viste all-time/mese/settimana.
- Profili pubblici, statistiche, badge, banner, preferiti e cronologia.
- Raccomandazioni basate su giochi simili/giocati e suggerimenti per utente.
- Moderazione, report, coda di approvazione e ruolo moderatore.
- 7 temi, modalità chiara/scura e supporto RTL.
- Builder homepage con 13 sezioni.
- 6 lingue pretradotte dichiarate: inglese, arabo, cinese, hindi, spagnolo e francese; estendibilità ad altre lingue.
- SEO, sitemap multilingua, hreflang, RSS e OpenSearch.
- 12 posizionamenti pubblicitari, supporto a reti/banner e revenue sharing dei provider.
- Login social dichiarato per Google, Facebook, Discord, GitHub e X.
- Protezioni dichiarate: Turnstile/reCAPTCHA/hCaptcha, rate limiting, cookie consent e cancellazione account.
- Manifest mobile/PWA-style e pannello amministrativo Filament.

Le caratteristiche sopra sono dichiarazioni della scheda del venditore, non test indipendenti né prova che siano già attive in CASHUP.

## 3. Prezzo e licenza — controllo preliminare
La memoria dell'utente sul prezzo di circa 15 USD è compatibile con uno snippet di ricerca precedente; al controllo della pagina prodotto del 26/12/2026 la Regular License risultava esposta a 21 USD. Il prezzo può variare e deve essere ricontrollato prima di qualsiasi decisione.

La scheda indica limitazioni di licenza: Regular License destinata a un singolo progetto e non autorizza la rivendita del prodotto così com'è né la redistribuzione dei sorgenti. L'autore conserva la titolarità del prodotto. Le condizioni effettive vanno lette integralmente prima di un eventuale acquisto o utilizzo. Questo documento non costituisce parere legale.

## 4. Mappatura funzionale per CASHUP
### 4.1 Esperienza di scoperta e catalogo
Da progettare in CASHUP:
- home arcade configurabile con sezioni editoriali e dinamiche;
- tassonomia canonica, tag, filtri, ricerca veloce e suggerimenti;
- pagine gioco con requisiti, dispositivi supportati, durata, modalità, accessibilità, stato QA/release e provenienza;
- liste trending, novità, più giocati, top-rated, selezioni tematiche e raccomandazioni;
- preferiti, cronologia, continua a giocare e raccolte personali;
- caricamento efficiente, paginazione/virtualizzazione e cache per cataloghi molto grandi.

Miglioramento CASHUP: ogni record deve distinguere chiaramente gioco originale CASHUP, titolo di terzi eventualmente autorizzato, demo, prototipo, concept e release verificata. Nessun concept deve essere presentato come gioco completo e pubblicato.

### 4.2 Gioco e compatibilità
- Player web/mobile con controlli touch, tastiera e controller ove supportato.
- Modalità fullscreen e adattamento responsive; ripresa sicura della sessione quando tecnicamente possibile.
- Scheda compatibilità, prestazioni, accessibilità, privacy e requisiti di rete.
- Telemetria minima e rispettosa della privacy, separata dai dati necessari al gameplay.
- Gate automatici e manuali per sicurezza, malware, contenuti, prestazioni, diritti e QA prima della pubblicazione.

### 4.3 Progressione, identità e community
- Profilo giocatore con statistiche, livelli, achievement, emblemi, avatar e personalizzazione cosmetica.
- Classifiche con periodi configurabili e regole anti-cheat.
- Preferiti, attività, commenti, like, condivisione, segnalazioni e moderazione.
- Impostazioni privacy, blocco/report utenti, controlli familiari e strumenti per utenti minori.
- Separare XP/esperienza, punti CASHUP, cashback, premi e saldo monetario: XP e cosmetici non sono denaro e non devono essere presentati come riscattabili.

### 4.4 Raccomandazioni e personalizzazione
- Raccomandazioni contestuali spiegabili, basate su preferenze e attività consentite.
- Controlli utente per disattivare personalizzazione e cronologia.
- Nessun profiling sensibile; minimizzazione, retention e consenso conformi alle regole applicabili.
- Ranking che non favorisca contenuti pagati senza etichettatura pubblicitaria.

### 4.5 Gestione e governance
- Back-office con gestione catalogo, categorie, tag, homepage, campagne e configurazioni.
- Ruoli granulari, approvazione a doppio controllo per azioni sensibili, audit log e versioning.
- Workflow: submitted → screening diritti/sicurezza → QA → approved → scheduled/published → monitored → suspended/retired.
- Moderazione commenti/report, escalation, ricorsi e motivazioni tracciate.
- Metriche di catalogo e qualità senza confondere record importati con giochi pubblicabili.

### 4.6 Monetizzazione e partner
- Slot pubblicitari configurabili e misurabili, con frequenza controllata e consenso dove richiesto.
- Sponsorizzazioni, missioni sponsorizzate, affiliate e revenue share soltanto con accordi validi.
- Separare ricavi pubblicitari, commissioni affiliate, quote provider e premi.
- Ledger verificabile per impression, click, conversioni, trattenute, revenue share, rimborsi e riconciliazioni.
- Mai promettere cashback/premi finanziati da CASHUP senza copertura; rispettare la regola CASHUP del cashback finanziato dai partner.
- No pay-to-win nelle competizioni con premi di valore.

### 4.7 Internazionalizzazione e distribuzione
- Lingue, valute, timezone, formati locali e RTL; traduzioni gestite e versionate.
- SEO tecnico, sitemap, hreflang e pagine pubbliche indicizzabili con controlli privacy.
- PWA e responsive; compatibilità Android/iOS/web e valutazione separata per Huawei e altri canali.
- Regole di disponibilità per paese, rating età, privacy, diritti e restrizioni regionali.

## 5. Principi non negoziabili CASHUP
1. Il catalogo proprietario CASHUP resta prioritario e distinto dal catalogo di terzi.
2. L'obiettivo giochi principali CASHUP resta quello più recente: oltre 25.000.000 giochi distinti e completi; mini-giochi: 20.000 separati dal totale principale. I target sono ambizioni di catalogo, non prova di giochi già sviluppati o QA-ready.
3. I giochi Arcadify/provider non vanno conteggiati come giochi originali CASHUP.
4. Nessuna copia di codice, grafica, testi, database o asset protetti senza licenza esplicita.
5. Nessun acquisto, abbonamento, contratto, account publisher, API a pagamento, spesa o attivazione provider senza approvazione esplicita.
6. Nessun deploy o modifica live è autorizzato da questa registrazione.
7. Le funzioni vanno integrate solo dopo verifica di compatibilità con architettura e sicurezza CASHUP.

## 6. Piano di lavoro proposto
Fase A — Audit comparativo: mappare ogni funzione Arcadify contro moduli, route, UI, DB, API, test e stato live CASHUP; classificare già presente/parziale/mancante/incompatibile.
Fase B — Priorità: assegnare valore utente, impatto ricavi, complessità, rischio legale/tecnico e dipendenze; individuare quick wins senza acquisti.
Fase C — Architettura proprietaria: definire schema catalogo, provider abstraction opzionale, player, progressione, leaderboard, raccomandazioni, moderation, admin e analytics.
Fase D — Implementazione incrementale: codice e test nel branch di lavoro, feature flag, migrazioni revisionate e nessun deploy live automatico.
Fase E — QA e release: test di sicurezza, anti-cheat, privacy, accessibilità, performance, compatibilità dispositivi, moderazione e monetizzazione.
Fase F — Due diligence provider: valutare catalogo, diritti territoriali, revenue share, tracking, limiti, privacy e condizioni solo dopo presentazione di un piano e approvazione.

## 7. Criteri di accettazione
- Ogni funzione mappata a issue/ID di modulo, file, endpoint e test.
- Nessuna feature dichiarata completa senza test e prova runtime adeguati.
- Conteggi catalogo riconciliati e stati concept/prototype/QA/release separati.
- XP, punti, cashback e denaro chiaramente distinti.
- Sicurezza, moderazione, minori, privacy, anti-cheat e accessibilità incluse nella definizione di pronto.
- Costi/provider e licenze documentati prima di ogni impegno.
- Nessuna regressione su app STEPS, wallet, premi, missioni e moduli esistenti.

## 8. Stato al momento della registrazione
- Benchmark Arcadify: identificato e approvato dall'utente come riferimento.
- Analisi comparativa completa del repository: da eseguire.
- Funzioni Arcadify integrate in CASHUP: non dimostrato / non dichiarato.
- Acquisto: non effettuato.
- Provider esterni: nessun account/contratto/attivazione autorizzato.
- Spesa autorizzata: nessuna.
- Fonte scheda prodotto: https://www.codester.com/items/74380/arcadify-laravel-html5-game-portal
- Verifica prezzo: 21 USD Regular License visualizzati il 26/12/2026; 15 USD ricordati da precedente rilevazione, non prezzo corrente confermato.

## 9. Nota di cronologia
Questa voce aggiunge Arcadify come benchmark funzionale. Non riscrive né cancella decisioni precedenti CASHUP e non cambia i target di catalogo, la proprietà intellettuale, le regole di spesa o gli stati di implementazione già registrati.
