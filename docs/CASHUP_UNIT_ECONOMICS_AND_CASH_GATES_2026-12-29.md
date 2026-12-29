# CASHUP — modello unit economics, break-even e disciplina di cassa — 2026-12-29

## Scopo
Modello obbligatorio per valutare tutte le divisioni senza ridurne lo scope. Ogni strategia A/B/C deve compilare questa scheda prima dell'approvazione di un pilota. Importi e volumi non sono precompilati: vanno ottenuti da preventivi, prezzi pubblici datati, test e incassi reali.

## Regola fondamentale di sostenibilità
Il costo totale incrementale autorizzato deve essere coperto da ricavi netti già incassati e disponibili o da fondi partner irrevocabilmente ricevuti e riconciliati. Pipeline, forecast, click, utenti, GMV, commissioni maturate ma non liquidate e cashback promesso non sono cassa disponibile. Nessun budget può basarsi su ricavi futuri non garantiti.

## Formule standard
- **Ricavo netto incassato (RNI):** denaro effettivamente liquidato, al netto di IVA/imposte riscosse per conto terzi, rimborsi, storni, sconti e quota spettante ai partner/merchant.
- **Costo variabile unitario (CVU):** PSP + API/AI + hosting/storage/egress + delivery ads + commissioni + moderazione/supporto variabile + frodi/chargeback + costi di produzione per unità.
- **Margine di contribuzione unitario (MCU):** RNI per unità − CVU. Se MCU ≤ 0, il modello è bloccato; riprezzare/riprogettare o scartare la route, non compensare con volume teorico.
- **Margine mensile incrementale:** unità pagate × MCU − costi fissi incrementali del mese.
- **Break-even unità/mese:** arrotonda per eccesso (costi fissi incrementali / MCU), solo se MCU > 0.
- **CAC cash:** spesa effettivamente pagata per acquisire un cliente pagante / nuovi clienti paganti attribuibili; distinguere da ore founder e traffico organico.
- **Payback CAC:** CAC cash / margine mensile ricorrente attribuibile al cliente. Non assumere retention futura senza dati osservati.
- **Cassa netta di progetto:** incassi liquidati e fondi partner disponibili − uscite pagate − rimborsi/passività scadute − impegni già autorizzati.
- **TCO 12 mesi:** setup + ricorrenze + consumo variabile previsto prudente + supporto/manutenzione + compliance/assicurazione + costi di uscita; scenario downside incluso.

## Regole di stop / go
1. STOP se costi non quotati, costo variabile sconosciuto o margine non positivo.
2. STOP se serve anticipare cashback, premi, stock, campagne o payout non coperti da fondi già ricevuti.
3. STOP se provider richiede minimi, impegni annuali, fee fisse o penali non coperte da ricavi contrattualizzati e approvazione specifica.
4. STOP se il CAC non è misurabile o il payback dipende da retention/ricavi non provati.
5. GO al solo test gratuito/local/sandbox quando non tratta dati reali, non crea obblighi e non produce spese; GO a un pilota pagato solo dopo approvazione specifica, budget massimo, clausola di uscita e gate legali/tecnici superati.
6. GO commerciale solo dopo incassi riconciliati e margine positivo osservato; mantenere riserva per rimborsi, imposte e costi ricorrenti.
7. Il costo condiviso di infrastruttura va allocato alle divisioni con driver trasparenti (account, GB, richieste, transazioni, token, ticket supporto), evitando di dichiarare artificialmente profittevole una divisione trasferendo costi altrove.

## Checklist obbligatoria per ogni proposta
- Cliente pagante e problema concreto; prova della disponibilità a pagare.
- Prezzo netto, piano, unità di fatturazione, sconti e imposte.
- Costo setup, mensile, variabile, supporto, sicurezza, compliance e uscita.
- Quota partner/merchant e tempi di liquidazione.
- PSP e fee effettive per paese, carta, valuta, rimborsi e payout.
- CAC, conversione misurata, churn/retention osservati, payback.
- Scenario base, downside e stress (volumi dimezzati, costi +30%, ritardo payout).
- Margine per unità e mensile; break-even; cassa massima esposta.
- Dipendenze tecniche, QA, SLA, privacy, minori, IP e responsabilità.
- Evidenza test, approvatore, tetto budget e condizioni di arresto.

## KPI economico per divisione
### division-01 — Core platform, accounts & identity
**KPI primario:** Costo per account attivo, costo assistenza/account, conversione a prodotti paganti downstream; non monetizzare l'accesso base.
**Ricavi ipotizzati nella matrice:** none directly; enables all divisions
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; hosting/domain/app-store and security costs require invoice audit), ricorrenti (not-audited-not-assumed-free; hosting, monitoring, email, storage, maintenance), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** release/security/privacy and device QA
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-02 — Steps, movement & health integrations
**KPI primario:** Costo per utente attivo verificato, accuratezza passi, costo antifrode, sponsor netto per missione completata.
**Ricavi ipotizzati nella matrice:** partner-funded missions, sponsorship, ads where lawful
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; native QA, device matrix, sensor validation; quote required), ricorrenti (not-audited-not-assumed-free; support, telemetry if approved, maintenance), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** physical accuracy, anti-fraud, accessibility, funding
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-03 — Rewards, wallet & loyalty
**KPI primario:** Margine netto per ordine/redemption, commissione incassata, costo PSP, frodi, rimborsi, passività e fondi partner riconciliati.
**Ricavi ipotizzati nella matrice:** partner-funded cashback, funded offers, loyalty sponsorship
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; provider/legal/security integration; quote required), ricorrenti (not-audited-not-assumed-free; payment fees, fraud, support, refunds), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** funds segregation, ledger, KYC/AML applicability, payout tests
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-04 — Games — main catalogue
**KPI primario:** Margine per titolo/sessione pagante, ricavo netto per 1.000 sessioni, retention, costo hosting e moderazione per giocatore.
**Ricavi ipotizzati nella matrice:** ads, rewarded ads, subscriptions, cosmetics, sponsorship, licensing
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; internal founder time, QA, art/audio/tooling; no reliable total quoted), ricorrenti (not-audited-not-assumed-free; hosting, moderation, updates, support, content ops), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** each title playable, QA, IP, child safety, accessibility, unit economics
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-05 — Mini-games — separate catalogue
**KPI primario:** Costo per mini-game completato, ricavo sponsor/ads netto per sessione, retention e costo QA/manutenzione.
**Ricavi ipotizzati nella matrice:** ads, rewarded ads, sponsored challenges
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; internal build and QA time; no total quoted), ricorrenti (not-audited-not-assumed-free; hosting, content updates, moderation), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** separate count and per-title QA
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-06 — Arcade, tournaments & Competition Network
**KPI primario:** Ricavo netto per torneo/club, costo moderazione/anti-cheat per partecipante, sponsor o licenze incassati.
**Ricavi ipotizzati nella matrice:** sponsors, ads, premium cosmetics; entry-fee model requires legal review
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; competition backend, moderation, anti-cheat; quote required), ricorrenti (not-audited-not-assumed-free; event operations, support, infrastructure), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** fairness, anti-cheat, rules, prize funding, dispute handling
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-07 — Market, Seller, Deals & Auctions
**KPI primario:** MRR per seller, churn, costo onboarding/supporto, GMV, take rate effettivo e margine netto per ordine.
**Ricavi ipotizzati nella matrice:** seller fees, promoted listings, transaction commissions, ads
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; KYC/KYB, payments, legal, marketplace testing; quote required), ricorrenti (not-audited-not-assumed-free; payment fees, fraud, support, disputes, storage), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** seller verification, listing moderation, checkout, refunds, settlement
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-08 — Luxury & collectibles
**KPI primario:** Ricavo netto per inserzione verificata/servizio premium, costo verifica e contestazioni, tasso conversione seller.
**Ricavi ipotizzati nella matrice:** commissions, premium placement, seller services
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; authentication, insurance/logistics integrations if offered; quote required), ricorrenti (not-audited-not-assumed-free; verification, disputes, support, payment fees), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** authenticity claims, consumer rights, fraud, insurance scope
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-09 — Live, events & experiences
**KPI primario:** Ricavo netto per evento/prenotazione, commissione liquidata, rimborsi, supporto e costo feed.
**Ricavi ipotizzati nella matrice:** sponsorship, ticket commissions, premium visibility
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; streaming/ticketing rights and infrastructure; quote required), ricorrenti (not-audited-not-assumed-free; bandwidth, moderation, ticket fees, support), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** rights, moderation, safety, ticket refunds
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-10 — Social, Community & messaging
**KPI primario:** MRR per community/organizzazione, churn, costo moderazione/storage/supporto per membro.
**Ricavi ipotizzati nella matrice:** ads (age/consent compliant), premium features, sponsorship
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; moderation, safety and privacy engineering; quote required), ricorrenti (not-audited-not-assumed-free; moderation, storage, abuse response, support), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** privacy, reporting, moderation, child safety, abuse response
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-11 — Creator, Media & publishing
**KPI primario:** Margine per creator seat/workflow, costo elaborazione file, retention, supporto e licenza per workspace.
**Ricavi ipotizzati nella matrice:** subscriptions, licensing, creator commerce, sponsorship
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; generation/storage/compute only if connected; quote required), ricorrenti (not-audited-not-assumed-free; media storage, bandwidth, model/API costs if approved), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** IP rights, consent, content safety, compute unit economics
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-12 — AI, Brain, Labs, Studio, Translate & Agents
**KPI primario:** Margine per task/API, costo token/infrastruttura per task, tasso errore/ripetizione, utilizzo per tenant.
**Ricavi ipotizzati nella matrice:** subscriptions, B2B SaaS, licensing, usage-based services
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; model/API/compute and security costs unquoted; no activation approved), ricorrenti (not-audited-not-assumed-free; token/compute, storage, monitoring, human review), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** data protection, model evaluation, human oversight, positive margin
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-13 — Motor, Auto & Motorsports
**KPI primario:** Ricavo netto per referral/lead e MRR officina, payout partner, costo verifica tecnica e assistenza.
**Ricavi ipotizzati nella matrice:** sponsorship, affiliate, listings, premium tools
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; licensing, data, maps, insurance and event costs unquoted), ricorrenti (not-audited-not-assumed-free; moderation, data, support, event operations), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** trademarks, safety, vehicle data rights, insurance
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-14 — Fishing & Outdoor
**KPI primario:** Commissione affiliate liquidata per visita qualificata, costo contenuti aggiornati, conversione e resi.
**Ricavi ipotizzati nella matrice:** affiliate, sponsored gear, listings, subscriptions
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; maps/weather/data/licensing costs unquoted), ricorrenti (not-audited-not-assumed-free; content, support, moderation), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** local rules, safety, protected species, advertising disclosures
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-15 — Kids & Family
**KPI primario:** MRR per famiglia/istituto, costo contenuti/moderazione/supporto, rinnovo e costo compliance minori.
**Ricavi ipotizzati nella matrice:** contextual sponsorship only where lawful; family subscriptions
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; child-safety/privacy review and QA unquoted), ricorrenti (not-audited-not-assumed-free; moderation, safeguarding, support), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** age assurance, child privacy, parental controls, no behavioural ads
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-16 — Sports & Performance
**KPI primario:** MRR per squadra/club, costo analytics/supporto per squadra, rinnovi e sponsor incassati.
**Ricavi ipotizzati nella matrice:** sponsorship, affiliate, premium analytics
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; sports data and rights licences unquoted), ricorrenti (not-audited-not-assumed-free; data, moderation, support), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** rights, health claims, fairness, safeguarding
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-17 — Simulation & education
**KPI primario:** Ricavo licenza per corso/seat, costo produzione e aggiornamento contenuti, completamento e rinnovo.
**Ricavi ipotizzati nella matrice:** subscriptions, course/licensing, B2B
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; content expertise, QA and specialist assets unquoted), ricorrenti (not-audited-not-assumed-free; content maintenance, support), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** accuracy, accessibility, age appropriateness, IP
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-18 — Travel & Local services
**KPI primario:** MRR per operatore/destinazione, commissione booking liquidata, costo aggiornamento POI e assistenza.
**Ricavi ipotizzati nella matrice:** affiliate commissions, sponsored local placements
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; maps, inventory and booking API costs unquoted), ricorrenti (not-audited-not-assumed-free; API calls, support, refunds if intermediary), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** travel seller/intermediary role, consumer law, availability accuracy
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-19 — Food & restaurants
**KPI primario:** MRR per ristorante, costo onboarding/supporto, commissione ordine realmente incassata e churn.
**Ricavi ipotizzati nella matrice:** affiliate/referral, sponsored placements, merchant tools
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; catalogue/menu integrations unquoted), ricorrenti (not-audited-not-assumed-free; support, data updates, payment fees if checkout), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** allergen accuracy, food safety, delivery role, refunds
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-20 — Home, living & energy
**KPI primario:** Costo per lead qualificato, ricavo incassato per lead accettato, contestazioni, conversione e CAC.
**Ricavi ipotizzati nella matrice:** qualified leads, affiliate, sponsored supplier listings
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; supplier/data integrations and regulatory review unquoted), ricorrenti (not-audited-not-assumed-free; lead verification, support, data), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** claims substantiation, lead consent, regulated advice boundaries
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-21 — Jobs & opportunities
**KPI primario:** MRR per recruiter/azienda, costo verifica annunci e moderazione, churn e ricavo per annuncio.
**Ricavi ipotizzati nella matrice:** employer listings, sponsored jobs, B2B services
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; job feed integrations and moderation unquoted), ricorrenti (not-audited-not-assumed-free; listing moderation, support), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** employment law, discrimination, scam controls, privacy
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-22 — Finance & payments
**KPI primario:** MRR per merchant per reporting/riconciliazione, costo integrazione e supporto; nessun margine da fondi custoditi.
**Ricavi ipotizzati nella matrice:** referral only where permitted, B2B tools
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; regulated partner/legal/security costs unquoted), ricorrenti (not-audited-not-assumed-free; provider fees, compliance, disputes), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** regulated activity boundary, licensing, AML/KYC, no custody without approval
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-23 — Education & skills
**KPI primario:** Ricavo licenza per istituto/learner, costo aggiornamento e supporto, completion e rinnovo.
**Ricavi ipotizzati nella matrice:** course commissions, subscriptions, institutional licensing
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; content creation and assessment QA unquoted), ricorrenti (not-audited-not-assumed-free; hosting, tutor support, updates), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** content rights, qualifications claims, child safety
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-24 — Fragrance & daily-use products
**KPI primario:** Commissione affiliate effettivamente pagata per categoria, resi/storni, costo feed e gestione catalogo.
**Ricavi ipotizzati nella matrice:** affiliate, seller commission, sponsored discovery
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; supplier sampling, compliance, inventory avoided unless approved), ricorrenti (not-audited-not-assumed-free; returns, fulfilment only if seller role, product liability), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** product safety, labelling, cosmetics compliance, claims
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-25 — Machines & Mobility World
**KPI primario:** Margine per configurazione/progetto/licenza, ore delivery, costo aggiornamento tecnico e supporto.
**Ricavi ipotizzati nella matrice:** licensing, B2B simulation, sponsorship, premium tools
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; specialist simulation/content/licensing and QA unquoted), ricorrenti (not-audited-not-assumed-free; data, simulation compute, support), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** real-world safety, IP, export/sanctions where relevant
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-26 — Electronics & Technology
**KPI primario:** MRR merchant + commissioni liquidate, costo feed/catalogo, resi e costo acquisizione merchant.
**Ricavi ipotizzati nella matrice:** affiliate, marketplace commission, B2B licensing
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; engineering/prototyping and compliance unquoted), ricorrenti (not-audited-not-assumed-free; support, updates, warranty if seller), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** product compliance, warranties, cybersecurity, IP
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-27 — Electric Motors & Powertrain
**KPI primario:** Ricavo licenza per flotta/sede, costo aggiornamento dati e validazione tecnica, supporto e responsabilità.
**Ricavi ipotizzati nella matrice:** B2B tools, licensing, affiliate, sponsorship
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; specialist engineering/data/testing unquoted), ricorrenti (not-audited-not-assumed-free; technical support, data, updates), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** battery safety, standards, technical claims, IP
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-28 — Advertising & publisher network
**KPI primario:** Ricavo netto per campagna erogata, fill rate, CPM effettivo, brand safety, ad fraud e costi delivery.
**Ricavi ipotizzati nella matrice:** CPM/CPC/CPL/fixed sponsorship, publisher share
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; ad serving/measurement integration and privacy review unquoted), ricorrenti (not-audited-not-assumed-free; fraud, measurement, support, ad operations), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** consent, disclosures, invalid traffic, child safety, proof of delivery
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-29 — Affiliate & partner commerce
**KPI primario:** MRR/fee per merchant, commissioni affiliate liquidate, costo tracking/reporting e supporto.
**Ricavi ipotizzati nella matrice:** commission on approved and paid referrals
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; integration/attribution costs unquoted), ricorrenti (not-audited-not-assumed-free; reversals, tracking, support, compliance), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** terms, geo eligibility, attribution, reversal, payment evidence
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-30 — Internationalization & localization
**KPI primario:** Margine per lingua/progetto, costo revisione umana, aggiornamenti locali e assistenza per mercato.
**Ricavi ipotizzati nella matrice:** enables all revenue streams; localization services/licensing
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; translation QA, legal localization, tax review unquoted), ricorrenti (not-audited-not-assumed-free; ongoing translations, support, FX/payment costs), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** country-by-country legal, tax, consumer and data requirements
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-31 — Trust, safety, legal & operations
**KPI primario:** Costo per audit interno completato, incidenti, remediation; eventuale ricavo B2B separato con costo responsabilità.
**Ricavi ipotizzati nella matrice:** risk reduction; B2B trust/compliance services only if separately validated
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; professional legal/accounting/security review unquoted), ricorrenti (not-audited-not-assumed-free; support, monitoring, audits, incident response), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** mandatory before affected launch; no automated legal/tax conclusions
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-32 — Universal customization & creator workshop
**KPI primario:** MRR per workspace, costo storage/versioning/supporto, churn e costo isolamento/sicurezza.
**Ricavi ipotizzati nella matrice:** premium tools, creator marketplace commission, licensing
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; engineering and compatibility QA unquoted), ricorrenti (not-audited-not-assumed-free; compatibility maintenance, storage, support), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** safety, interoperability, IP, test evidence
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

### division-33 — Maps, discovery & recommendations
**KPI primario:** MRR per merchant locale, costo dati/mappe/supporto, lead qualificati e valore incassato per merchant.
**Ricavi ipotizzati nella matrice:** sponsored discovery, affiliate, merchant visibility
**Costi da valorizzare:** setup (not-quoted-no-approved-spend; map/search API and privacy costs unquoted), ricorrenti (not-audited-not-assumed-free; API usage, indexing, moderation), variabili (Da misurare per utente, ordine, transazione o contenuto prima del pilot; non stimato senza dati.)
**Gate della matrice:** location consent, ranking transparency, API cost caps
**Decisione:** nessun GO economico finché MCU, break-even, downside e cash exposure non sono compilati con evidenze.

## Esempio fee PSP — non è una scelta provider
La pagina prezzi pubblica Stripe Italia consultata il 29/12/2026 riporta per carte standard SEE 1,5% + €0,25 e per carte premium SEE 2,8% + €0,25; la tariffa dipende dal tipo di carta e dal prodotto. Per una transazione standard SEE, il costo esemplificativo è €0,325 su €5 (6,5%), €0,40 su €10 (4,0%) e €0,55 su €20 (2,75%). Questi valori sono un riferimento illustrativo, non una tariffa negoziata o una decisione di integrare Stripe. Verificare sempre prezzo effettivo, IVA sulle fee, rimborsi, chargeback, payout, Connect/Billing e paese prima di un test live.

## Fonti esterne da aggiornare prima di ogni decisione
- Stripe Italia — prezzi Payments: https://stripe.com/it/payments/pricing (consultato 2026-12-29).
- Stripe — prezzi prodotti aggiuntivi: https://stripe.com/it/pricing (consultato 2026-12-29).
- Commissione europea — DSA, obblighi pubblicità trasparente e protezione minori: https://eur-lex.europa.eu/eli/reg/2022/2065/oj/eng (consultato 2026-12-29).
- Commissione europea — garanzie dati dei minori e consenso: https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/legal-grounds-processing-data/are-there-any-specific-safeguards-data-about-children_en (consultato 2026-12-29).
- Commissione europea — timeline AI Act: https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act (consultato 2026-12-29).
- Queste fonti non sostituiscono consulenza legale/fiscale né analisi paese per paese; per i mercati extra UE occorre una matrice normativa distinta.

