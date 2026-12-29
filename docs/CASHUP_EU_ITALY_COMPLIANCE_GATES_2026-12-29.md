# CASHUP — baseline compliance UE/Italia per monetizzazione, minori e AI — 2026-12-29

## Scopo e limiti
Baseline preliminare di prodotto per trasformare vincoli normativi in gate tecnici e commerciali. Non è parere legale, non sostituisce una DPIA o una valutazione per singolo servizio/paese e non autorizza il lancio. La qualificazione di CASHUP come piattaforma online, servizio della società dell'informazione, intermediario, marketplace o fornitore di sistemi AI va verificata per ciascun flusso.

## 1. Minori: account, consenso e pubblicità
- Il Garante Privacy italiano indica che, per l'offerta diretta di servizi della società dell'informazione quando il trattamento è basato sul consenso, in Italia il minore può prestare autonomamente il consenso dai 14 anni; sotto i 14 anni serve il consenso/autorizzazione di chi esercita la responsabilità genitoriale. L'art. 2-quinquies richiede linguaggio chiaro, semplice, conciso, esaustivo e comprensibile al minore.
- Questo limite riguarda il consenso ex art. 8 GDPR per quel contesto: non equivale alla capacità generale di stipulare contratti, non risolve da solo marketing diretto, profilazione, pagamenti, acquisti o altre basi giuridiche.
- Il DSA art. 28 vieta alle piattaforme online accessibili ai minori la pubblicità basata su profilazione usando dati personali del destinatario quando la piattaforma è consapevole con ragionevole certezza che sia minore. L'adempimento non impone di raccogliere ulteriori dati solo per determinare se sia minore.
- Il DSA art. 26 richiede che gli annunci siano identificabili come pubblicità e rendano accessibili informazioni su chi paga/beneficia e sui principali parametri di targeting.
- Per le aree KIDS & FAMILY, social/community, games, creator, advertising, affiliate e marketplace adottare come baseline prudenziale: niente behavioural targeting ai minori, niente nudges commerciali manipolativi, nessun acquisto in-app senza controllo/consenso appropriato, annunci e sponsorship distinti chiaramente dai contenuti, privacy elevata di default, canali di segnalazione e blocco, moderazione e parental controls.
- L'età non va raccolta in eccesso: progettare age assurance proporzionata e minimizzata, valutata da privacy/legal prima di attivarla.

## 2. Piattaforme e sicurezza dei minori
Gli orientamenti della Commissione UE del 14 luglio 2025 per l'art. 28 DSA raccomandano misure proporzionate e risk-based per piattaforme accessibili ai minori, fra cui privacy-by-design/default, controllo sulle raccomandazioni, protezioni da contatti indesiderati, prevenzione di cyberbullismo e pratiche commerciali dannose. Sono linee guida, non una certificazione automatica di conformità. Occorre mappare i rischi per funzione, età, pubblico, dimensione e caratteristiche del servizio.

## 3. AI e contenuti generati
- La timeline UE consultata indica che la maggior parte delle disposizioni AI Act è applicabile dal 2 agosto 2026; le regole di trasparenza dell'art. 50 sono fra quelle che iniziano ad applicarsi da tale data, con eccezioni/transizioni specifiche.
- Per AI tools, agents, image/video/audio generation, creator media e chatbot: identificare il ruolo CASHUP (provider/deployer/importer/distributor), i modelli terzi, le finalità e i rischi; documentare AI literacy, trasparenza verso gli utenti, labeling/disclosure dei contenuti sintetici quando richiesto, supervisione umana per azioni consequenziali e processo di reclamo/correzione.
- Vietare per policy interna le funzionalità che manipolano o sfruttano vulnerabilità di minori; bloccare e prevenire generazione/uso di contenuti sessuali non consensuali o materiale di abuso sessuale minorile; implementare controlli, logging proporzionato e processi di escalation.
- Le date per high-risk e gli obblighi specifici dipendono da classificazione e modifiche normative applicabili: non generalizzare una sola data a tutti i prodotti.

## 4. Pagamenti, wallet, rewards e cashback
- Separare contabilmente punti, saldo virtuale, denaro, cashback dovuto e fondi del partner; il ledger deve essere riconciliabile e non confondere valore promozionale con denaro disponibile.
- Non custodire o trasferire fondi per conto di terzi e non avviare payout prima di aver verificato il ruolo regolamentare, provider autorizzato, KYC/AML applicabile, safeguarding, rimborsi, chargeback, fiscalità e paese.
- Cashback e premi monetari devono essere interamente finanziati dal partner con fondi ricevuti e riconciliati prima di essere promessi/erogati. Nessun anticipo dalla cassa CASHUP.
- Ogni provider di pagamento deve essere confrontato su fee per carta/paese/valuta, fee fisse, payout, Connect/marketplace, chargeback, refund, FX, riserve, tempi di settlement, supporto e costo di uscita. Prezzi pubblici non sono preventivo né conferma di idoneità regolamentare.

## 5. Pubblicità, affiliazioni e marketplace
- Ogni annuncio, paid placement, sponsor, affiliate link o risultato remunerato deve essere identificato chiaramente e non confuso con ranking/editoriale indipendente.
- Conservare versione del contratto/programma, paesi ammessi, commissione, finestra attribuzione, cookie/consenso, soglia payout, storni, esclusioni, uso marchi e prova di liquidazione.
- Nessun catalogo, lead, click o commissione non liquidata viene contabilizzato come ricavo.
- Per prodotti/servizi regolamentati, minori, salute, finanza, assicurazioni, lavoro, eventi e beni ad alto rischio serve review specifica prima della pubblicazione.

## 6. Matrice preliminare delle divisioni coinvolte
- **Impatto diretto minori/advertising:** division-04, 05, 06, 10, 15, 16, 28, 29.
- **Pagamenti, wallet e commerce:** division-03, 07, 08, 09, 19, 20, 21, 22, 24, 26, 29.
- **AI, media e contenuti sintetici:** division-11, 12, 17, 23, 30, 32.
- **Privacy/sicurezza trasversale:** division-01, 02, 10, 15, 31, 33.
- **Verticali con rischio/claim tecnico o regolamentato:** division-13, 14, 17, 20, 21, 22, 25, 26, 27.
Questa classificazione è un triage iniziale, non una conclusione legale: ogni divisione deve fare una propria checklist per il flusso concreto.

## 7. Gate prima di qualsiasi pilota live
1. Data map, finalità, base giuridica, minimizzazione, retention, diritti e contratti responsabili/sub-responsabili.
2. Age design e parental consent dove applicabili; risk assessment minori e default sicuri.
3. DSA/ads disclosure, targeting, recommender, seller/advertiser identity e complaint path.
4. AI Act role/risk/transparency assessment per ogni funzione AI.
5. Payment regulatory perimeter, provider due diligence, ledger, KYC/AML, refund/chargeback e safeguarding.
6. IP/diritti su asset, marchi, media, corsi e dati.
7. Test di sicurezza, accessibilità, moderazione, incident response e rollback.
8. Budget massimo autorizzato, fondi già disponibili, costo variabile misurato e MCU positivo.
9. Evidenza documentale, approvazione specifica e criterio di arresto.

## Fonti ufficiali consultate il 29/12/2026
- Garante Privacy Italia — Minori e consenso nei servizi della società dell'informazione: https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9536089
- Garante Privacy — Codice Privacy, art. 2-quinquies (testo coordinato): https://www.garanteprivacy.it/documents/10160/0/Codice%20in%20materia%20di%20protezione%20dei%20dati%20personali%20%28Testo%20coordinato%29.pdf/b1787d6b-6bce-07da-a38f-3742e3888c1d
- EUR-Lex — Regolamento DSA 2022/2065, artt. 25, 26 e 28: https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng
- Commissione UE — Orientamenti per la tutela dei minori online ai sensi del DSA: https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=PI_COM%3AC%282025%296826
- Commissione UE — AI Act timeline: https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act
- Stripe Italia — tariffe pubbliche Payments, solo riferimento comparativo: https://stripe.com/it/payments/pricing

## Stato
Baseline documentale preliminare completata; nessun controllo legale specifico per CASHUP o parere professionale ottenuto; nessun prodotto certificato; nessun pilota live autorizzato.
