# CASHUP — Addendum di riconciliazione delle fonti del PR #28
**Data:** 15 dicembre 2026  
**Archivio di destinazione:** branch `archive/master-history-2026-12-15`  
**Fonte aggiuntiva:** branch `feature/cashup-200k-games-200-launch`, PR #28 (aperta, draft, non unita a main).

## Scopo e regola
Questo addendum registra dettagli emersi dal confronto diretto dei documenti del branch PR #28 con l'Archivio Maestro. Non certifica implementazione o lancio. Le specifiche del branch PR #28 restano proposte/piani finché non risultano integrate, testate e rilasciate. Nessuna decisione storica viene cancellata.

## 1. CASHUP Fragrance e Beauty
Il documento `docs/CASHUP-FRAGRANCE-AND-GLOBAL-PAYMENTS-ECOSYSTEM.md` definisce una linea CASHUP Fragrance con:
- profumeria designer, luxury, niche, indipendente ed emergente;
- profumeria araba/Gulf/orientale: oud, ambra, muschio, rosa, zafferano, incenso e gourmand;
- profumi quotidiani/value, set regalo, discovery kit e campioni;
- travel size e mini taglie solo con filiera e trasporto legittimi;
- profumazione per ambiente, diffusori e spray casa come categoria distinta;
- ricariche/refill dove supportate dai marchi;
- possibile futura linea proprietaria CASHUP, subordinata a validazione domanda, produttore responsabile, valutazione sicurezza, PIF, persona responsabile, notifica e etichettatura conforme.

Funzioni di prodotto: AI scent finder basato su occasione, stagione, intensità, durata, budget, note preferite/non gradite e formato; esplorazione famiglie olfattive; confronto di profili senza dichiarare equivalenze/clone; kit prova; guardaroba profumi; wishlist; promemoria; suggerimenti regalo; recensioni verificate; reminder riacquisto; box in abbonamento opzionali; liste creator affiliate dichiarate; lanci sponsorizzati; sampling; portale B2B per profumerie e distributori verificati.

Ricavi previsti: affiliazione su vendite completate non rimborsate, commissioni marketplace se autorizzate, posizionamenti sponsorizzati, sampling, abbonamenti opzionali, piani B2B e solo in futuro margine di una linea proprietaria.

Gate: verifica entità legale e distributore autorizzato, fatture tracciabili, EAN/GTIN, lotti, etichette, ingredienti/allergeni, documentazione cosmetica UE, assicurazione, stock, resi, reclami contraffazione, trasporto merci pericolose per profumi alcolici, dogana/IVA e responsabilità venditore. Nessun inventario o private label senza autorizzazione esplicita.

**Marchi e fragranze nominativi:** nel documento recuperato non compare un catalogo di nomi di profumi o brand specifici. Sono documentate famiglie olfattive e tipologie, non marchi individuali. Non inventare nomi.

## 2. CASHUP Pay Network e pagamenti internazionali
Il documento propone un livello di scelta dei metodi di pagamento e servizi merchant collegando PSP autorizzati; CASHUP non deve custodire fondi o presentarsi come prestatore di servizi di pagamento autonomo al lancio.

Metodi da valutare per area:
- Globale: Visa, Mastercard, American Express dove supportata, PayPal, Apple Pay, Google Pay e bonifici.
- Italia/Europa: Satispay, SEPA Credit Transfer/Instant/Direct Debit, carte, PayPal, Apple/Google Pay, Scalapay, Klarna, Alma e Oney dove disponibili.
- Regno Unito: carte, PayPal, Apple/Google Pay, Clearpay/Afterpay, Klarna e bonifici.
- USA/Canada: carte, PayPal, Apple/Google Pay, ACH e BNPL idonei come Affirm, Afterpay o Klarna.
- Gulf/MENA: carte, circuiti locali, Apple/Google Pay, Tabby e Tamara secondo paese e idoneità.
- Cina: Alipay e WeChat Pay tramite PSP/acquirer idoneo.
- Giappone: carte, PayPay dove supportato, convenience store/bank methods se giustificati.
- Corea del Sud: carte e wallet locali tramite PSP.
- India: UPI e carte tramite provider idoneo.
- Brasile: Pix e carte tramite provider idoneo.

Provider candidati da sottoporre a due diligence, non approvati: PayPal Complete Payments/multiparty, Stripe Connect/Checkout, Adyen for Platforms, Checkout.com, Nuvei, Mollie; BNPL: Scalapay, Klarna, Alma, Oney, Clearpay/Afterpay, Affirm, Tabby, Tamara; circuiti/wallet regionali Alipay/Alipay+, WeChat Pay, PayPay, UPI, Pix e Satispay.

Ricavi possibili solo se previsti da accordo: referral PSP, fee marketplace consentite, SaaS merchant, integrazione pagata, campagne co-marketing e quota FX contrattuale svolta da provider autorizzato. Le commissioni di elaborazione addebitate dal PSP al merchant sono costi del merchant, non ricavi CASHUP. Nessun markup FX nascosto.

Gate: PSD2 e norme locali, PSP autorizzato, checkout hosted/tokenized, niente PAN/CVV, webhooks firmati, idempotenza, replay protection, riconciliazione, chargeback, KYC/KYB tramite provider, log e revisione legale. Nessun wallet a valore memorizzato, cash-out, credito o trasferimento utenti al lancio senza analisi separata e autorizzazioni.

## 3. Giochi: riconciliazione cronologica
- Il documento storico `CASHUP-GAMES-ROADMAP.md` nel branch PR #28 descrive una fase precedente: 10.000 concept iniziali + 10.000 concept aggiuntivi, 100 categorie per il nuovo lotto, obiettivo intermedio di 100 giochi completi al lancio.
- Il piano successivo `CASHUP-INTERNAL-GAME-FACTORY-ROADMAP.md` recepisce la decisione più recente: 2.000.000 schede/progetti distinti nel catalogo e 1.000 giochi completi e QA al lancio.
- Il piano interno vieta di contare variazioni cosmetiche come giochi distinti e richiede meccaniche/obiettivi/contenuti sostanzialmente differenti.
- Componenti comuni previsti: scheda standard gioco, runtime comune, timer/livelli/griglie/carte/quiz/parole/obiettivi/inventario/progressi/classifiche/salvataggi, sistema grafico originale, authoring tool e test automatici.
- Primo lotto proposto: 20 giochi (reflex, memory, matematica, quiz, parole, anagrammi, sudoku, nonogram, sequenze, tangram, carte, scacchi, dama, labirinti, scienza, geografia, musica, cucina, città, corse). È backlog, non prova di implementazione.
- L'accettazione richiede avvio, tutorial, regole, punteggi, vittoria/sconfitta, riavvio, layout mobile, accessibilità, salvataggi se previsti, diritti, protezione minori, test automatici e prova manuale.
- Nessun gioco deve essere commissionato a studi, freelance o creator esterni. Nessun asset pack, abbonamento, servizio cloud o licenza ricorrente senza approvazione.

Il piano di lancio precedente da 100 giochi è superato dall'obiettivo più recente di 1.000 giochi completi. Restano distinti concept, prototipi, giochi completi, giochi QA e pubblicati.

## 4. Opportunità 360° e famiglie aggiuntive
Il documento `CASHUP-360-OPPORTUNITY-MAP.md` consolida famiglie ulteriori:
- AI, agenti, automazione e generazione di mini-software;
- Create: Image Studio, Video Studio, editor grafico, presentazioni, brand kit, Music ID, pulizia audio, trascrizione, sottotitoli, doppiaggio e sintesi vocale;
- Office e conoscenza: PDF, DOCX, XLSX, PPTX, CSV, moduli, OCR, conversioni, archivio, ricerca semantica, knowledge base citata, comparazione documenti ed esportazione aperta;
- Business OS, CRM, preventivi, fatture, appuntamenti, turni, magazzino, ordini, resi, fornitori, margini e dashboard;
- Commerce, aste, B2B sourcing, comparazione, vetrine, licenze e prodotti digitali;
- Learn, lavoro, competenze, simulazioni e portfolio verificabile;
- Life, casa, documenti familiari, pasti, viaggi e servizi locali;
- Mobility, Motor e Travel;
- Health & Accessibility non clinici, con rigorose verifiche privacy e normative;
- Games, Social ed Entertainment;
- Trust, Security e Privacy;
- Data, Maps e Intelligence;
- Developer Platform con API, SDK, plugin, sandbox e portale;
- Media e Publishing: newsletter, podcast, audiolibri, libri digitali, contenuti formativi, fact-checking, traduzione, sottotitoli e diritti.

Le 15 idee differenzianti sono: Intent-to-Outcome; Life Admin Vault; Universal File Rescue; Accessibility Twin; Small Business Autopilot; Skill-to-Work Simulator; Product Passport; Local Capacity Exchange; Universal Meeting Memory; Price & Contract Clarity; Repair Before Replace; Personal Data Portability; Creator-to-Commerce Kit; Offline-First Community; Verified Opportunity Radar.

## 5. Priorità di monetizzazione recuperate
Il blueprint 360° suggerisce come più vicini alla vendita: strumenti documentali PDF/DOCX; contenuti per negozi; automazioni per microimprese; generazione cataloghi/schede prodotto; audit e consulenza digitale. Valore continuativo: Business OS verticale, archivio documentale/scadenze, traduzione/localizzazione, strumenti creator. Più complessi: Music ID con catalogo esteso, video generativo ad alto volume, marketplace globale, wallet/pagamenti e health tech.

Il Master Blueprint del 15 dicembre aggiunge priorità commerciali:
1. Affiliazioni (profumi, viaggi/eSIM, elettronica, casa, libri e servizi), sponsorizzazioni, merchant lead e referral PSP approvati, missioni partner e servizi B2B solo con cliente pagante.
2. Dopo prova della domanda: marketplace profumi, dashboard merchant, riconciliazione, ticketing e prenotazioni tramite provider, kit discovery.
3. Più avanti e con gate: private label, orchestrazione multi-PSP, split settlement, stored value/credito/prestiti/assicurazioni, agenti BRAIN su larga scala, 1.000 giochi completi.

## 6. Stato dei rami e delle pull request al controllo del 15 dicembre
- PR #28: aperta, draft, non unita a main; 45 file modificati, 3.183 aggiunte e 857 cancellazioni nel dato restituito da GitHub al controllo. Contiene aggiornamenti a cataloghi, giochi, contapassi nativo, audit e blueprint. Il suo contenuto non va descritto come già pubblicato nell'app.
- PR #29: aperta, draft, non unita a main; 4 file, 922 aggiunte e zero cancellazioni nel dato restituito da GitHub. Contiene archivio storico e registri append-only.
- Questo addendum appartiene al branch archivio PR #29 e documenta fonti del branch PR #28 senza unirle automaticamente a main.

## 7. Lacune ancora aperte
Restano da recuperare e verificare:
1. elenco nominativo completo delle 56 opportunità originarie e delle 44 successive;
2. dettagli delle 172 righe della roadmap;
3. trascrizioni complete delle sessioni su Music ID, musica, video e audio;
4. marchi specifici di profumi e beauty eventualmente nominati nelle chat originali;
5. descrizione funzionale completa di CASHUP CONNECT;
6. elenco completo di giochi, categorie, discipline e revisioni numeriche;
7. storico completo delle email e stato di ogni invio/risposta;
8. richieste UI/UX schermata per schermata.

La documentazione recuperata specifica famiglie olfattive e tipologie di prodotti ma non nomi certi di brand/profumi. Il catalogo 20.000 presente nel branch PR #28 non annulla la successiva decisione del fondatore di 2 milioni di concept; entrambi sono stati storicizzati e il target più recente prevale.

## 8. Regola di completamento
Ogni elemento resta pianificato finché non è collegato a codice, test, diritti, partner e rilascio verificabili. Nessuna spesa, contratto, account a pagamento, esclusiva, deposito o impegno ricorrente senza approvazione specifica.
