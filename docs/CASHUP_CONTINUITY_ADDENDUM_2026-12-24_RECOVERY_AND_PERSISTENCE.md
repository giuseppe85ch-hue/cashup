# CASHUP — Addendum di continuità e conservazione
## 24 dicembre 2026 — richiesta di recupero integrale, aggiornamento cumulativo e salvataggio permanente

Repository: giuseppe85ch-hue/cashup  
Branch di conservazione: integration/cashup-main-sync-2026-12-24  
Head osservato prima di questo addendum: a3032f9e370814f508a8acc13fddd5d816d19d59  
PR: #32 verso main, aperta e draft al controllo; non merged.

### 1. Nuova istruzione esplicita del fondatore
Il fondatore richiede di:
- recuperare nuovamente e in modo molto approfondito l'intero ecosistema e progetto CASHUP, in tutte le sue parti;
- aggiornare il progetto con ogni informazione recuperata;
- salvare nel repository CASHUP ogni nuova idea, decisione, approvazione, correzione, modifica e passaggio, conservando la cronologia;
- non perdere le versioni precedenti: usare registri append-only, riferimenti a fonti, date, commit e stati;
- dichiarare «RECUPERO COMPLETO: È CONCLUSO» solo dopo aver verificato realmente la completezza delle fonti accessibili e la riconciliazione delle aree.

Questa disposizione diventa regola di continuità documentale. Non equivale ad autorizzazione a spese, abbonamenti, provider, contratti, merge su main, deploy, migrazioni live o pubblicazioni.

### 2. Regola di persistenza e audit
Per ogni nuovo elemento CASHUP registrare:
1. data/ora e fonte (messaggio, file, issue, PR, commit, test);
2. testo/decisione originale o sintesi fedele;
3. area/divisione/modulo interessato;
4. stato separato: idea, proposta, approvata, specificata, implementata, testata, operativa, pubblicata;
5. eventuale decisione precedente e motivo per cui è superata;
6. impatti su IP, costi, sicurezza, compliance, ricavi, dipendenze e piattaforme;
7. commit SHA e percorso file dove è conservata.

Aggiornare prima o contestualmente il registro master nel branch di conservazione. Non affermare che le informazioni sono salvate nel progetto se esistono soltanto in chat o memoria. Non promettere processi in background: la persistenza avviene tramite modifiche e commit effettivamente verificati.

### 3. Nuovo recupero di archivi storici dalla Library — evidenze ispezionate
Sono stati materializzati e ispezionati cinque archivi storici:
- CASHUP_piano_lancio_globale(1).zip
- CASHUP_mobile_supabase_v2(1).zip
- CASHUP_backend_starter(1).zip
- CASHUP_mobile_v1(1).zip
- CASHUP_v2_prototipo(1).zip

#### 3.1 Piano di lancio globale
File individuati nell'archivio:
- REQUISITI_MVP.md
- MODELLO_ECONOMICO.md
- PIANO_LANCIO_GLOBALE.md
- CHECKLIST_PRIMA_DEL_LANCIO.md

Estratti verificati: onboarding con lingua/Paese, account, Home, Steps, offerte, Wallet, Profilo, privacy e assistenza; regola storica 1.000 passi = 10 punti e massimo 100 punti al giorno; rapporto punti/euro lasciato non definito; stati offerte demo/in attesa approvazione/attive/sospese; premi vincolati a budget disponibile; modello economico con ricavi, costi premi, pubblicità, tecnologia, assistenza, commissioni, frodi e spese amministrative. Le simulazioni di reddito personale e margine per utente sono ipotesi storiche, non risultati o garanzie. Il piano pilota Italia/espansione progressiva è una versione storica e va mantenuto nella cronologia, riconciliandolo con la successiva visione globale.

#### 3.2 Mobile V1
Archivio con applicazione React Native/Expo e schermate Home, wallet dimostrativo, Steps, negozi, premi, profilo e navigazione. Passi/punti simulati tramite pulsante; non prova lettura sensori, pagamenti, premi o produzione.

#### 3.3 Mobile V2 Supabase
Expo circa 54, React Native 0.81.4, Supabase JS 2.57.0. Autenticazione email/password, lettura profilo e ledger. Persistenza sessione configurata come persistSession:false nell'archivio ispezionato. Servizio Steps restituisce steps:null e source:not_connected; nessuna integrazione HealthKit/Health Connect in questo pacchetto. Nessun pagamento o riscatto monetario dimostrato. Nessuna service-role key nell'app. È stata rilevata una possibile discrepanza tra i campi letti dal Wallet (points_delta/reason) e i campi dello schema starter (points/entry_type): richiede confronto puntuale con gli schemi e il codice correnti prima di correggere.

#### 3.4 Backend starter
Schema per profiles, affiliate_clicks, commissions, reward_budget, points_ledger, daily_steps e reward_redemptions. Stati commissione: pending/approved/paid/rejected/reversed. Principio storico: budget premi finanziato da commissioni effettivamente pagate. Limite storico 100 punti/giorno. Rapporto punti/euro non definito. Mancano nel pacchetto prova di flussi completi server-side, webhook firmati, idempotenza, audit completo, backup, GDPR e revisione legale. Non confondere lo starter storico con lo schema corrente nel repository.

#### 3.5 Prototipo web V2
HTML/CSS/JavaScript dimostrativo; dati locali e flussi demo non provano transazioni, premi o contapassi reale.

### 4. Materiali visuali del brand recuperati
Library contiene tavole storiche: “Collage Neon Verde di Icone CASHUP.png”, “Ecosistema CASHUP tra Stelle e Neon.png”, “Identità Cashup: Ecosistema Premium Regali.png”, “Presentazione del brand CASHUP,Moda.png”. Documentano varianti del marchio, emblema C/freccia, slogan “IL MOVIMENTO PREMIA”, palette verde smeraldo/verde notte/oro/bianco e icone divisioni. Valori cromatici storici variano tra tavole: #00C896/#00D693, #08110C, #D4AF37/#F4D03F, #FFFFFF; serve normalizzazione in token unificati. Le tavole sono riferimenti visuali, non UI operative.

### 5. Nuova verifica GitHub del 24 dicembre 2026
Al controllo live:
- Branch integration/cashup-main-sync-2026-12-24 HEAD: a3032f9e370814f508a8acc13fddd5d816d19d59.
- PR #32: aperta, draft, base main, head sul branch di integrazione, non merged.
- Commit head riporta messaggio “Index repeated Supabase live audit addendum”.
- La descrizione PR vieta di inferire rilascio: nessun merge in main, deploy, migrazione Supabase live, pagamento, pubblicazione o attivazione provider.
- Il precedente registro recuperato nel repository include lo snapshot storico caf6aa0 e i relativi stati CI; tali stati non vanno presentati come CI del nuovo head a3032f9 senza nuova verifica.

### 6. Stato di questo addendum
Questo addendum registra la nuova richiesta e le evidenze storiche appena ispezionate. Non certifica il recupero integrale di tutte le conversazioni, di ogni file della Library o di ogni area del repository. Non certifica l'implementazione completa dell'ecosistema. Restano necessarie riconciliazione di tutte le fonti accessibili, matrice divisione/modulo/funzione, confronto delle versioni storiche, verifica del codice e dei test sul commit corrente e inventario delle decisioni non ancora registrate.

### 7. Regole di sicurezza immutate
- Nessuna spesa, upgrade, abbonamento, assunzione o provider a pagamento senza approvazione esplicita.
- Nessun merge in main, deploy, migrazione live, pubblicazione store, attivazione pagamenti/premi/wallet monetario/cashback senza approvazione esplicita.
- Nessun contratto, esclusiva, fee, minimo garantito o impegno vincolante senza approvazione.
- IP e sviluppo dei giochi/prodotti proprietari restano CASHUP; non pagare studi esterni per creare il catalogo.
- Cashback e premi solo con copertura partner/commissioni realmente incassate e verificate; mai a carico di CASHUP.
- Distinguere sempre concept, prototipo, gioco completo, testato e release-verified.
