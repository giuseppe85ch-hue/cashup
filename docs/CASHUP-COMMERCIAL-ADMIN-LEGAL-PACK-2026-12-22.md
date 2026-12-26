# CASHUP — Commerciale, amministrazione e controlli

**Stato:** modello interno / bozza operativa — non è consulenza legale, fiscale o contabile e non è pronto per la firma.

## 1. Regola di avvio commerciale

Prima di accettare denaro, emettere documenti fiscali, pubblicare campagne o assumere obblighi verso partner, verificare:
- identità del soggetto che contratta e relativa forma giuridica;
- partita IVA, registrazioni, regime fiscale e codici attività applicabili;
- poteri di firma e titolarità dei conti;
- trattamento IVA e fatturazione nazionale/UE/extra-UE;
- privacy, cookie, profilazione, consenso marketing e ruoli GDPR;
- regole consumeristiche, pubblicità, concorsi/promozioni, minori e accessibilità;
- eventuali obblighi KYC/AML, sanzioni, export e restrizioni territoriali;
- assicurazioni, responsabilità, proprietà intellettuale e sicurezza.

Finché questi controlli non sono completati, usare i modelli solo per preparazione e negoziazione interna, senza presentare CASHUP come società già costituita o come soggetto abilitato.

## 2. Modello di accordo sponsor / inserzionista

Campi da compilare e sottoporre a revisione:
1. Parti, dati legali, rappresentanti e poteri.
2. Oggetto, territorio, lingua, pubblico e inventario autorizzato.
3. Formato: sponsorizzazione, contenuto nativo, placement, newsletter, missione opt-in o lead generation.
4. Deliverable, quantità, date, posizionamento e specifiche creative.
5. Prezzo, valuta, imponibile/IVA se applicabile, scadenze e metodo di pagamento.
6. KPI e metodo di misurazione; distinguere stime, dati osservati e risultati garantiti.
7. Regole di approvazione creatività, disclosure pubblicitaria e uso marchi.
8. Privacy: ruoli, finalità, basi giuridiche, minimizzazione, retention e accordi separati ove necessari.
9. Divieti: claim ingannevoli, targeting illecito, contenuti vietati, dati sensibili e promesse di premi non finanziati.
10. Cancellazione, sospensione, rimborsi, make-good, contestazioni e forza maggiore.
11. Proprietà intellettuale, riservatezza, responsabilità, manleve proporzionate e limiti validi.
12. Durata, recesso, legge applicabile, foro/risoluzione controversie e firme.

**Clausole commerciali da non omettere:** nessuna garanzia di conversioni o vendite; report basato su metriche e finestre concordate; invalid traffic e frodi esclusi; rettifiche per duplicati e annullamenti; nessun uso di dati personali da parte dello sponsor oltre quanto autorizzato.

## 3. Modello di accordo affiliate

Per ogni programma registrare:
- network e advertiser effettivo, URL dei termini e data/versione consultata;
- paesi ammessi, categorie escluse, requisiti di traffico e canali consentiti;
- modello commissionale (CPA, CPS, CPL, recurring, revenue share), valuta e base di calcolo;
- finestra attribuzione, cookie/click rules, deduplicazione e cross-device;
- approvazione conversioni, lock period, resi, chargeback, frodi e storni;
- soglia, calendario e metodo di pagamento, costi e cambio valuta;
- restrizioni su brand bidding, coupon, email, paid search, app, social e sub-affiliate;
- obblighi disclosure e informativa privacy;
- procedura contestazioni e cessazione.

Non conteggiare una conversione come ricavo incassato finché non è approvata e riconciliata. Una commissione stimata o pending non è liquidità disponibile.

## 4. Registro economico: separazione obbligatoria

Tenere registri distinti per:
- ricavi CASHUP propri (sponsorship, advertising, servizi, licensing);
- commissioni affiliate maturate, approvate, contestate e pagate;
- fondi partner vincolati per cashback/premi;
- somme degli utenti e saldi wallet, che non sono ricavi CASHUP;
- costi, rimborsi, storni, chargeback e imposte;
- importi da pagare a partner o utenti.

**Regola:** cashback e premi finanziati da partner devono essere contabilmente e operativamente separati dai ricavi propri. Non finanziare premi con ricavi CASHUP senza una decisione esplicita, copertura e verifica normativa.

## 5. Riconciliazione mensile

1. Importare estratti/report originali e conservarne la provenienza.
2. Associare ogni riga a partner, contratto, campagna, periodo e valuta.
3. Deduplicare conversioni con ID sorgente, non con nome/email.
4. Registrare separatamente lordo, commissione, costi, storni, rimborsi e netto.
5. Confrontare report provider, fatture e movimenti bancari.
6. Marcare come riconciliato solo ciò che ha evidenza documentale.
7. Segnalare differenze, scadenze e contestazioni.
8. Chiudere il periodo con revisione del titolare e backup non modificabile.

Non convertire valute usando tassi inventati: registrare importo e valuta originali; applicare il cambio previsto da contratto o criterio contabile verificato.

## 6. Fatture, note di credito e documenti

Questo workspace non emette fatture e non sostituisce un gestionale fiscale. Prima dell'operatività, un professionista deve definire:
- soggetto emittente e dati obbligatori;
- regime IVA, reverse charge, OSS/IOSS se pertinenti;
- fatturazione elettronica e SDI quando applicabili;
- numerazione, date, conservazione e note di credito;
- trattamento commissioni estere e documenti dei network;
- riconciliazione tra fattura, incasso e commissione.

Non inserire dati fiscali personali o bancari in questo prototipo locale.

## 7. Rimborsi e contestazioni

Ogni richiesta deve avere ID, riferimento ordine/campagna/conversione, motivo, importo e valuta, data, evidenza, responsabile e stato. Non promettere rimborsi automatici. Verificare termini contrattuali, normativa consumatori e fondi effettivamente disponibili. Tracciare l'esito e l'eventuale movimento contabile senza confondere richiesta, approvazione e pagamento.

## 8. Gate di attivazione

- [ ] soggetto giuridico e fiscalità verificati
- [ ] conto e intestazione verificati
- [ ] contratto firmato da soggetti autorizzati
- [ ] termini partner e territorio verificati
- [ ] privacy, cookie e disclosure approvati
- [ ] inventario reale e metriche dimostrabili
- [ ] fondi cashback/premi segregati e coperti
- [ ] procedure frodi, resi, storni e assistenza testate
- [ ] fatturazione e riconciliazione approvate
- [ ] test tecnico e autorizzazione esplicita al go-live

## 9. Modelli di stato standard

- `draft`: bozza non approvata
- `review_required`: revisione legale/fiscale/commerciale necessaria
- `approved_internal`: approvata internamente, non necessariamente firmata
- `signed`: firma documentata
- `active`: attiva dopo tutti i gate
- `paused`: sospesa
- `terminated`: cessata

Per gli importi usare sempre valuta ISO 4217 e importo decimale; non sommare valute diverse. Il desk allegato è locale al browser e non invia dati a CASHUP o a terzi.
