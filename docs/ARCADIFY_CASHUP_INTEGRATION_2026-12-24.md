# CASHUP Arcade — integrazione funzionale originale
Fonte: https://www.codester.com/items/74380/arcadify-laravel-html5-game-portal ; decisione utente: integrare le idee utili. Registro: https://github.com/giuseppe85ch-hue/cashup/issues/34
La scheda del venditore è fonte di funzionalità dichiarate, non verifica del codice o della demo. Nessun codice, grafica, marchio o gioco di terzi acquisito. Nessun acquisto. Conservare integralmente lo scope CASHUP, aste incluse.

## Mappatura e requisiti
- Arcade: catalogo con tassonomia, ricerca istantanea e suggerimenti, filtri per dispositivo/accessibilità, preferiti, cronologia, scaffali nuovi/populari/consigliati, gioco immediato web e app, fullscreen e orientamento. Catalogo distingue concetto, prototipo, testato e pubblicato. Esaminare games/PLAYABLE_GAMES.md prima di duplicare.
- Pubblicazione: gestione versioni e metadati dei giochi originali, caricamento controllato, validazione, anteprima, pubblicazione con approvazione, rollback; nessun upload pubblico di codice eseguibile. Distribuzione esterna solo con autorizzazione.
- Progressione: XP non trasferibili né monetari, livelli, obiettivi e badge, avatar originali, profili e classifiche settimanali/mensili, squadre e amici; limiti antiabuso e test di idempotenza. Separare XP dal wallet e dai premi finanziati da partner.
- CONNECT: commenti, reazioni, condivisione, segnalazioni e coda moderazione, privacy e tutela minori; classifiche opt-in e profili non pubblici per default.
- Home builder: sezioni configurabili, banner e giochi in evidenza per lingua; temi originali chiari/scuri, accessibilità, RTL e traduzioni; SEO con sitemap, metadati e redirect validati.
- AD ENGINE: posizionamenti configurabili, campagne dirette e rotazione, targeting consentito, misure aggregate e riconciliazione. Nessuna penalità XP per blocco annunci; niente attivazione monetaria senza consenso e verifica. Script solo da fornitori approvati, niente codice arbitrario in produzione.
- BRAIN: dashboard per catalogo, utenti, campagne, moderazione e salute servizi; ruoli minimi, audit, configurazioni versionate. Backup e ripristino verificati; aggiornamenti tramite CI e approvazione, non caricamento ZIP non verificati.
- Demo: ambiente separato con dati sintetici e amministrazione in sola lettura; nessun accesso a dati reali.
- Distribuzione: studiare reti GameMonetize, GameDistribution, GamePix, Famobi, Gamezop, HTMLGames.com per eventuale distribuzione di giochi propri. Nessun account o accordo attivato. Non importare giochi altrui nel catalogo originale.

## Verifiche prima di dichiarare operativo
1. Confrontare moduli e specifiche esistenti, identificare gap e test per ciascuna funzione.
2. Ricerca e scaffali con catalogo sintetico, paginazione, prestazioni e test accessibilità su mobile.
3. XP non monetari e classifiche con eventi duplicati, limiti e isolamento tra utenti; test fisici Android e iOS.
4. Campagne con dati sintetici, consenso e conteggi verificabili; nessun ricavo simulato come reale.
5. Test di moderazione, privacy, ruoli e ripristino; nessuna modifica live senza approvazione.
6. CI e revisione su branch di integrazione; nessun merge main, deploy, migrazione live, spesa o contratto senza approvazione.

## Stato
Requisiti documentati; implementazione e verifica da confrontare con il codice esistente. Non è un portale completo né un'integrazione già pubblicata.

## Aggiornamento implementazione — 24/12/2026
- Arcade: raccolta locale preferiti/ultimi giochi, cronologia legata agli ID stabili degli eventi di completamento (non al focus DOM), filtro catalogo per soli giocabili o soli concept.
- Catalogo: i concept restano distinti dai prototipi eseguibili.
- Sedicesimo prototipo: implementato “Fondi le tessere”, puzzle originale 4×4 con motore puro separato, fusione una sola volta per mossa, controlli tastiera/pulsanti/swipe, punteggio e record locale, evento progressi merge-2048.
- Cloud progress: ID merge-2048 già presente nell'allowlist client e nella migrazione RPC del branch; test PostgreSQL isolato esteso per verificare l'accettazione dell'ID. La RPC resta assente dal database live finché la migrazione non è autorizzata e applicata.
- PWA: cache aggiornata a cashup-v9 includendo script Arcade e nuovo motore.
- Test: aggiunti test:arcade-favorites e test:merge-2048; aggiornati test di espansione e test PostgreSQL; workflow native e cross-platform includono i controlli.
- Stato: implementazione nel branch PR #32; CI del nuovo head e QA fisico ancora da verificare. Nessun deploy o modifica live.
