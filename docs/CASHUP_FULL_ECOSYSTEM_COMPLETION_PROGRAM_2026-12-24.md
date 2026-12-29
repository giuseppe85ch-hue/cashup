# CASHUP — Programma integrato di completamento dell'intero ecosistema
Data: 24/12/2026
Stato: programma operativo approvato; non equivale a completamento tecnico o rilascio.

## Direzione
Completare l'intero ecosistema CASHUP preservando integralmente la visione, le divisioni, le idee approvate, i cataloghi e i requisiti storici. L'accelerazione avviene lavorando in parallelo su filoni indipendenti, riutilizzando componenti comuni e verificando ogni risultato; non si riduce lo scope e non si dichiarano completati concept, prototipi o documenti.

## Vincoli non negoziabili
- Nessuna spesa, acquisto, abbonamento, assunzione, account a pagamento o consumo a pagamento senza approvazione esplicita.
- Nessun contatto commerciale, proposta vincolante, accettazione di termini o contratto senza approvazione esplicita. Le trattative non vincolanti già autorizzate restano subordinate a readiness e informazioni verificate.
- Nessun merge su main, deploy produzione, migrazione Supabase live, attivazione di pagamenti, wallet monetario, cashback, premi o provider senza approvazione esplicita.
- Proprietà intellettuale CASHUP: giochi e software sviluppati internamente; licenze di terzi solo dopo verifica e approvazione. Le licenze CASHUP concedono diritti d'uso delimitati senza cessione automatica della proprietà.
- Nessuna promessa di premi finanziati da CASHUP: cashback e premi devono essere coperti da fondi/commissioni partner realmente incassati e verificati.
- Nessun pay-to-win nelle competizioni con premi monetari.
- Tutti gli agenti BRAIN restano inattivi finché strumenti, modelli, autorizzazioni e costi non siano approvati.
- Ogni elemento deve avere uno stato verificabile: idea, proposta, approvata, specificata, prototipo, testata, operativa, pubblicata.

## Metodo di accelerazione
1. Lavorare in parallelo su filoni che non dipendono l'uno dall'altro.
2. Riutilizzare autenticazione, profili, cataloghi, controlli, componenti UI, registri e infrastruttura già presenti, dopo verifica.
3. Separare sviluppo locale/branch, staging controllato e produzione.
4. Automatizzare test unitari, integrazione, SQL/PostgreSQL isolati, sicurezza, accessibilità, PWA e build native.
5. Tenere un unico registro delle dipendenze, dei blocchi, delle prove e delle decisioni.
6. Dare priorità ai blocchi che sbloccano più divisioni, senza cancellare i lavori meno prioritari.
7. Non considerare un workflow avviato o un controllo statico come test superato.

## Filoni paralleli di completamento

### A. Fondazione tecnica e release
- Riconciliare PR #32 e tutte le PR sorgenti senza cherry-pick o merge ciechi.
- Verificare head, diff, conflitti, CI completa e test di regressione sullo stesso commit.
- Separare web/PWA, Android, iOS e compatibilità Huawei/Motorola; produrre build release riproducibili.
- Eseguire QA su dispositivi reali e browser reali, documentando matrice dispositivo/versione/risultato.
- Verificare backup, ripristino, monitoraggio, logging, rollback e gestione incidenti.

### B. Sicurezza, identità e privacy
- Audit Auth, MFA, RLS/FORCE RLS, grants, funzioni SECURITY DEFINER, Edge Functions, CORS, segreti e dipendenze.
- Risolvere la protezione password compromesse e le altre avvertenze del Security Advisor.
- Definire cancellazione account, anonimizzazione/retention e dipendenze FK; test E2E.
- Completare privacy, termini, cookie/consensi, minori, moderazione, data export e procedure diritti interessati.
- Verificare sub-processori, trasferimenti internazionali, basi giuridiche e informative prima della pubblicazione.

### C. CASHUP CORE, profili e CONNECT
- Profili, preferenze, lingua/valuta, privacy, accessibilità e impostazioni.
- Amici, inviti, gruppi, clan, community, chat, lobby, matchmaking e moderazione.
- Presenza online/offline/invisibile, blocchi, segnalazioni e strumenti di sicurezza per minori.
- Notifiche, calendario, feed, eventi e sistema reputazionale con regole anti-abuso.

### D. CASHUP GAMES e GAME STUDIO
- Catalogo principale, mini-giochi separati, famiglie, 100 categorie e requisiti storici.
- Distinguere rigorosamente concept, prototipo, giocabile, completo, collaudato e pubblicato.
- Sviluppo interno di giochi originali brevi e profondi, single-player e multiplayer.
- Motore di ricerca/scoperta, preferiti, cronologia, raccomandazioni, progressi, salvataggi e sincronizzazione cloud.
- Tornei, classifiche, sfide, squadre, anti-cheat, moderazione e regole premi.
- Verificare la RPC cashup_save_game_progress: attualmente documentata come assente dal database live; migrazione solo nel branch.
- Il numero dei giochi richiesti ha versioni storiche discordanti: mantenere la cronologia e ottenere una decisione finale prima di trasformare il target in criterio di rilascio.

### E. Movimento, salute connessa e ricompense
- Risolvere sovrastima del contapassi sul dispositivo Xiaomi Poco M7 con test fisici ripetibili: cammino reale, braccio fermo/in movimento, veicolo, idle, reboot e mezzanotte.
- Separare passi grezzi, passi validati, punti e ricompense.
- Anti-frode, idempotenza, limiti giornalieri e audit delle transazioni.
- Nessun premio monetario prima di test hardware, antifrode, copertura finanziaria e conformità.

### F. Commerce, Market, Seller, Deals, Luxury e LIVE
- Catalogo prodotti/servizi/digitali, merchant onboarding, feed, disponibilità e moderazione.
- Carrello, checkout, ordini, fulfillment, resi, rimborsi e riconciliazione.
- Aste LIVE, offerte, vendite a prezzo fisso, streaming e strumenti venditore.
- Prezzi, comparazione, coupon, affiliazione e attribuzione.
- KYC/KYB, tutela consumatori, fiscalità, spedizioni e responsabilità venditori prima di abilitare transazioni reali.

### G. Pagamenti, wallet e finanza operativa
- Specificare ledger, riconciliazione, commissioni, chargeback, rimborsi, payout e segregazione fondi.
- Selezionare provider solo dopo confronto di costi, copertura geografica, requisiti e approvazione.
- Simulare flussi end-to-end con sandbox e dati sintetici.
- Nessun denaro reale o pagamento attivo senza autorizzazione esplicita e gate legali/tecnici.

### H. Advertising, affiliate e partner
- Consolidare i registri esistenti di opportunità, partner, campagne, offerte, attribuzione e settlement.
- Distinguere prospect, contatto, candidatura, approvazione, integrazione, campagna attiva e ricavo riconciliato.
- Costruire dashboard e strumenti locali senza chiamate esterne, fino ad autorizzazione.
- Verificare disclosure, consenso, antifrode, deduplicazione, resi e condizioni partner.
- Cashback soltanto dopo commissione incassata, validata e copertura certa.

### I. CASHUP SOFTWARE, LICENSING & TECHNOLOGY
- Mercato B2C e B2B internazionale.
- Licenze perpetue/singole/multi-progetto; SaaS; white-label; API a consumo; enterprise; reseller; servizi professionali; marketplace di estensioni; freemium e pacchetti ibridi.
- Inventario degli asset candidabili, audit IP e dipendenze, maturità, costi operativi, supporto e sicurezza.
- Nucleo comune: catalogo, piani/prezzi, entitlements, provisioning, fatturazione, misurazione consumi, rinnovi, coupon, referral, reseller, supporto, audit, antifrode e report.
- Prezzi restano ipotesi finché non validati con ricerca e disponibilità a pagare.
- Non vendere la proprietà intellettuale CASHUP; licenze d'uso delimitate.

### J. BRAIN e AI
- 550 profili attualmente progettati, tutti non attivi; nessuna attivazione automatica.
- Definire tassonomia, compiti, permessi, isolamento, audit, approvazione umana e arresto di emergenza.
- Prima usare flussi deterministici, test locali e modelli simulati; valutare provider e costi solo con autorizzazione.
- Verificare privacy, sicurezza, prompt injection, accesso ai dati e responsabilità.

### K. Creator, Media, Music e Social
- Strumenti creator, pubblicazione, diritti, licensing, monetizzazione e moderazione.
- Ricerca/riconoscimento musicale solo tramite provider e diritti autorizzati.
- Creazione immagini/video/documenti con costi e limiti trasparenti.
- Distribuzione media, abbonamenti, pubblicità e gestione dei diritti.

### L. Divisioni verticali e mobilità
- Travel, Food, Home, Jobs, Sports, Motor, Fishing, Kids, Sim, Machines & Mobility e tutte le altre divisioni storiche.
- Conservare aste, caccia/sport/animali, motorsport, macchine, aviazione, spazio, nautica e altre categorie approvate.
- Ogni verticale deve avere scheda prodotto, utenti, flussi, rischi, dipendenze, modello ricavi e criteri di verifica.

### M. Accessibilità, inclusione e localizzazione
- Accessibilità per disabilità motorie, sensoriali e cognitive; controlli alternativi, leggibilità e tempi regolabili.
- Minori: privacy by design, sicurezza, moderazione e controlli adeguati.
- Preparazione multilingua, multi-valuta, fusi orari e formati locali; validazione Paese per Paese.

### N. Legal, fiscale e governance
- Verificare forma individuale/societaria, ATECO, IVA, INPS, contratti, proprietà IP, licenze, consumer law e obblighi digitali.
- Per vendite digitali UE, valutare IVA OSS e gestione aliquote/registri; non assumere che un marketplace elimini ogni obbligo.
- Nessun lancio commerciale prima dell'inquadramento fiscale e legale verificato.
- Separare ricavi, margini, utile, imposte, riserve e liquidità.

### O. Crescita, analytics e qualità prodotto
- Funnel, retention, attivazione, engagement, conversione, churn, ARPU/ARPPU e margine per prodotto.
- Metriche privacy-conscious, consenso e retention minima.
- Test con utenti autorizzati, feedback, supporto, incidenti e miglioramento continuo.
- Non inventare audience, conversioni, vendite o partnership.

## Stato di base noto al 24/12/2026
- PR #32: aperta, draft, non merged; ultimo addendum recuperato indica head a0d583d885873717877efd9f96c2338359e69a86. Verificare head corrente prima di ogni scrittura successiva.
- Sul commit a0d583d: dependency security SUCCESS; cross-platform e native CANCELLED. Non equivalgono a release gate superato.
- 84 moduli registrati: 1 active, 10 beta, 73 planned; il registro non prova implementazione completa.
- 16 prototipi di gioco; non sono il catalogo completo né tutti collaudati.
- 550 profili BRAIN progettati, zero attivi.
- 20.000 concept di giochi principali e 20.000 concept mini-game storicamente indicizzati; non giochi completi/giocabili. Target di lancio in conflitto tra documenti e decisioni storiche.
- Supabase live: 20 tabelle applicative con RLS; quattro non FORCE RLS; RPC cloud game progress assente; migrazione non applicata.
- Pedometer overcount ancora aperto.
- Privacy/terms, cancellazione account E2E, pagamenti, payout, ads live, contratti partner e QA store restano gate.
- 5.000 opportunità profit-oriented e 1.230 record advertising/affiliate sono backlog di ipotesi, non mercato validato, prodotti o ricavi.
- CASHUP SOFTWARE, LICENSING & TECHNOLOGY approvato; issue #35 aperta; non dichiarare prodotti commerciali pronti prima dell'inventario e dei gate.

## Criteri di completamento
Un modulo è completato soltanto quando:
1. requisiti e proprietario funzionale sono documentati;
2. implementazione reale esiste nel branch;
3. test automatici e manuali pertinenti passano sullo stesso commit;
4. sicurezza, privacy, accessibilità e costi sono verificati;
5. dipendenze e procedure operative sono disponibili;
6. eventuale QA reale su dispositivi/provider è registrata;
7. stato e prove sono aggiornati nel registro;
8. il rilascio è autorizzato separatamente.

## Primo ciclo di lavoro ad alto impatto
1. Verificare head corrente PR #32 e riavviare/verificare CI completa sullo stesso commit.
2. Produrre matrice unica delle 84 componenti con stato, file, test, dipendenze e blocker.
3. Fare audit gap dei flussi Auth/Account deletion, game progress, step validation, commerce/checkout, payments, ads/affiliate e licensing.
4. Creare inventario IP/software vendibili e matrice prodotto × segmento × licenza × ricavo.
5. Consolidare i registri di mercato e rimuovere duplicati senza cancellare la cronologia.
6. Costruire una dashboard locale read-only per lo stato globale e i gate, senza collegamenti live o costi.
7. Aprire task paralleli per le aree indipendenti e aggiornare questo documento con prove, non con stime di avanzamento.

## Nota di rilascio
Questo programma non autorizza spese, contatti, contratti, merge, deploy, migrazioni live o attivazioni di pagamenti/premi. Tutte le attività qui descritte sono obiettivi e controlli finché non risultano documentate come implementate e verificate.
