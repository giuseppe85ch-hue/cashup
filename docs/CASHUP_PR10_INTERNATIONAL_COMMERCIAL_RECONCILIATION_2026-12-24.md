# CASHUP — riconciliazione PR storiche e piano commerciale internazionale
**Data:** 24 dicembre 2026  
**Ramo di destinazione:** `integration/cashup-main-sync-2026-12-24`  
**PR sorgente esaminata:** #10, `docs/international-launch-playbook`  
**Stato:** audit e preservazione delle decisioni; nessun invio, candidatura, pubblicazione o attivazione commerciale.

## 1. Risultato del confronto
La PR #10 contiene 8 file (1.005 aggiunte, 2 rimozioni), 9 commit, aperta e in bozza. Il confronto con PR #32 mostra:
- 1 percorso già presente in PR #32: `docs/DEVELOPMENT_REGISTER.md`.
- 7 percorsi non ancora presenti in PR #32: specifica motore commerciale, playbook internazionale, tre piani marketing/discoverability, registro prospect e `partners.html`.
- PR #10 è mergeable secondo GitHub, ma non è stata unita. Non va unita automaticamente: il suo registro di sviluppo e alcune priorità sono datati 23 novembre e contengono numeri/obiettivi storici che sono stati successivamente aggiornati.
- PR #32 resta il ramo d'integrazione principale; la presente riconciliazione evita di perdere il lavoro PR #10 e ne chiarisce lo stato.

## 2. Contenuti da preservare e stato corretto

### A. Specifica tecnica motore commerciale
File sorgente: `docs/COMMERCIAL_ENGINE_TECHNICAL_SPEC.md`.
Contenuti da mantenere: partner registry; catalogo offerte; click routing con allowlist; conversion ingestion firmata e idempotente; stati pending/approved/rejected/reversed/paid; policy cashback finanziato; inventory advertising; campaign reporting; merchant self-service futuro; ledger separati; audit, privacy, retention e controlli anti-open-redirect.
Relazione con il progetto attuale: integra la proposta CASHUP BUSINESS ENGINE e il portfolio di 30 prodotti, senza sostituirli. Non dimostra che callback, network, campagne, cashback o settlement siano attivi. Prima del live servono provider e termini verificati, schema/endpoint, HMAC, idempotenza, rimborsi, dispute e riconciliazione.

### B. Piano internazionale
File sorgente: `docs/INTERNATIONAL_LAUNCH_PLAYBOOK.md`.
Da preservare: gate di stabilità/fiducia; gate primo ricavo; gate giochi; comunicazione; asset; misurazione; checklist pubblica e approvazioni del titolare.
Da aggiornare: la base tecnica è cambiata dopo il 23 novembre. Usare l'audit cumulativo del 24 dicembre e gli esiti CI del commit corrente. Il vecchio obiettivo di 20 giochi e il vecchio conteggio di quattro prototipi sono fotografie storiche, non obiettivi correnti. Non sostituiscono le decisioni successive sul catalogo e la politica di scope completo.

### C. Piano di crescita gratuita
File sorgente: `marketing/FREE_GROWTH_EXECUTION_PLAN.md`.
Da preservare: SEO, contenuti organici, community, directory pertinenti, cross-promotion gratuita, misurazione settimanale e divieto di comprare recensioni/follower/backlink o inviare spam.
Prerequisiti: sito pubblico veritiero, contatti e privacy/termini adeguati, asset e account approvati. Nessun listing o profilo esterno è stato pubblicato da questa PR.

### D. Strategia affiliate, advertising e partnership
File sorgente: `marketing/GLOBAL_AFFILIATE_ADVERTISING_STRATEGY.md`.
Da preservare: motore outbound + inbound; CPS/CPA/CPL; sponsorship e inventory; cross-promotion; accordi ibridi; cashback solo se autorizzato e finanziato; reporting netto; governance anti-frode.
Da aggiornare: integrare i cataloghi internazionali 7.230 record e i 30 prodotti prioritari, ma mantenere distinti i record idea-backlog dai partner/ricavi reali. Nessun network o merchant è partner attivo sulla base di questa lista.

### E. Discoverability e accesso partner
File sorgente: `marketing/GLOBAL_DISCOVERABILITY_AND_PARTNER_ACCESS_PLAN.md`.
Da preservare: identità canonica, pagina partner, contatti role-based, directory e canali globali, inbound journey, outbound personalizzato, qualità e misurazione.
Gate: non inventare società, sede, partita IVA, traffico, utenti, ricavi, testimonianze o recapiti; non acquistare dominio/mailbox; non creare account con accettazione termini; non inviare outreach senza approvazione esplicita.

### F. Registro prospect
File sorgente: `marketing/GLOBAL_PARTNER_PROSPECT_REGISTER.md`.
Da preservare come longlist di candidati e rete di ricerca. Nomi come Awin, CJ Affiliate, Admitad, impact.com, Rakuten Advertising, Tradedoubler, TradeTracker, Partnerize e altri sono candidati da qualificare, non partner approvati. Copertura geografica, ammissibilità app/cashback, termini, commissioni, payout, soglie e restrizioni vanno verificati direttamente sui siti ufficiali prima di qualsiasi candidatura.

### G. Pagina `partners.html`
La pagina è un draft informativo che dichiara il programma partner in preparazione e non presenta partnership già attive. Può essere mantenuta come asset in branch, ma non è una pagina pubblicata su produzione e non va collegata pubblicamente finché contatti, privacy, termini, gestione richieste e disponibilità del servizio non sono pronti.

### H. Registro di sviluppo sovrapposto
`docs/DEVELOPMENT_REGISTER.md` è già presente in PR #32 e nella storia del repository. La versione PR #10 è datata 23 novembre 2026: conservarne le decisioni storiche, ma non sovrascrivere il registro aggiornato del 24 dicembre. Il registro storico documenta approvazioni CONNECT, giochi classici/carte/tornei, moduli CLUB/PRICE/MISSIONS/SOCIAL/AI/VIP/BRAIN e piani commerciali.

## 3. Decisioni commerciali consolidate da mantenere
1. CASHUP sviluppa sia inbound sia outbound a livello internazionale, ma non invia comunicazioni né crea account esterni senza autorizzazione.
2. Ricavi possibili: affiliate, lead, advertising, sponsor, visibility, creator/publisher, SaaS/B2B, licenze, eventi e servizi verticali.
3. Il checkout resta dal merchant salvo accordi verificati; non assumere custodia di fondi per default.
4. Cashback esclusivamente da commissioni effettivamente approvate, nette, incassate e riconciliate, con riserve per storni e rimborsi e autorizzazione esplicita del merchant.
5. Ricavi stimati, commissioni pending, lead, ordini non pagati e budget campagna non sono denaro incassato.
6. Nessun account, fee, abbonamento, contratto, esclusiva, campagna o spesa senza approvazione.
7. Nessun claim pubblico su audience, vendite, premi o funzionalità che non siano verificati.
8. Ogni canale deve essere misurato su ricavi netti e valore reale, non sul numero di listing o impression.

## 4. Integrazione con i registri più recenti
- Collegare la strategia ai 84 moduli e 33 divisioni economiche registrati in `ecosystem/modules.json` e `ecosystem/cost-funding-matrix.json`.
- Collegare la proposta di motore commerciale al crosswalk 30 prodotti: `docs/CASHUP_OPPORTUNITY_TO_MODULE_CROSSWALK_2026-12-24.md`.
- Collegare il piano internazionale all'audit cumulativo: `docs/CASHUP_CUMULATIVE_ECOSYSTEM_AUDIT_2026-12-24.md`.
- Mantenere 100 settori e 5.000 ipotesi come backlog, non 5.000 ricerche di mercato indipendenti.
- Mantenere i 32 candidati partner del registro monetization-120 e le longlist PR #10 in stato prospect, non contattati/non attivi.

## 5. Stato operativo al 24 dicembre
| Oggetto | Stato |
|---|---|
| Motore commerciale tecnico | Specifica e prototipi locali; non live |
| Affiliate networks | Longlist; nessuna candidatura/approvazione verificata |
| Merchant/brand direct | Prospect; nessun accordo verificato |
| Advertising inventory | Progettazione e strumenti locali; nessuna campagna live |
| Cashback | Non attivo; fondi partner e conversioni riconciliate richiesti |
| Pagina partner | Draft HTML; non pubblicata |
| Social/directory | Piano; nessun profilo/listing creato da questa attività |
| Media kit e asset | Da completare e approvare |
| Email/domain aziendale | Non selezionati; nessun acquisto autorizzato |
| Outbound/inbound CRM | Requisiti definiti; dati/contatti e workflow da validare |

## 6. Prossime attività senza spesa e senza contatto esterno
1. Aggiornare la pagina partner con i soli moduli e servizi effettivamente disponibili, lasciandola in branch.
2. Preparare media kit IT/EN con campi non disponibili esplicitamente marcati come da definire, senza inventare audience o KPI.
3. Trasformare la longlist in un CRM con paese, categoria, fonte ufficiale, idoneità app, incentivi consentiti, payout, cookie window, soglie, valuta, fee, requisiti fiscali, stato verifica e data di controllo.
4. Separare reti affiliate, provider ad-tech, software per advertiser e programmi referral SaaS: non sono la stessa tipologia di partner.
5. Preparare script di due diligence e comparazione termini per i candidati prioritari, senza creare account o inviare candidature.
6. Preparare il funnel inbound: richiesta → verifica identità → qualificazione → valutazione legale/commerciale → proposta → approvazione fondatore → contratto → pilot.
7. Preparare dashboard con KPI separati: visite, lead, click, conversioni pending/approved/reversed/paid, ricavi lordi, costi, commissioni nette, cashback coperto e cash incassato.

## 7. Limiti e approvazioni
Questo documento non autorizza:
- contatti, email, messaggi, candidature o registrazioni esterne;
- pubblicazione della pagina partner;
- acquisto di dominio, caselle email, pubblicità, strumenti o servizi;
- accettazione termini, accordi, fee, esclusiva o contratti;
- attivazione di affiliate tracking, advertising, cashback, payout o pagamenti.
