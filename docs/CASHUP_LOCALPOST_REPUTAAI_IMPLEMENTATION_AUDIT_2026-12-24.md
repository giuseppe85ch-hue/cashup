# CASHUP LocalPost AI & ReputaAI Hospitality — audit implementazione
**Data:** 24 dicembre 2026  
**Stato:** due prodotti approvati come direzione; prototipi deterministici locali, non SaaS AI operativo.  
**Nessun modello, provider social/review, abbonamento o servizio esterno attivato.**

## 1. LocalPost AI
Fonti: `localpost/core.js`, `localpost/index.html`, `scripts/test-localpost-workspace.cjs`, `docs/LOCALPOST_AI_PRODUCT_SPEC_2026-12-24.md`.
### Presente
- Generatore deterministico di copy basato su settore, tono, città, offerta e obiettivo.
- Tono/settore con template statici, bozze salvabili localmente, modifica/cancellazione e export JSON.
- Validazione del nome attività e output escaping nella UI.
- Test automatici di generazione, input mancanti, normalizzazione bozza, CRUD locale, export ed escaping.
### Assente
- Nessun modello AI/LLM o API; nessun costo AI effettivo.
- Nessun account, tenant, multi-sede, team o backend.
- Nessun calendario editoriale con versioning/approvazioni cloud.
- Nessun OAuth o connettore social; nessuna pubblicazione reale o analytics dai canali.
- Nessuna libreria media/brand asset e nessuna generazione immagini/video.
- Nessun billing, abbonamento, crediti o cliente pagante verificato.
- Dati bozze in localStorage, quindi browser/device-local e non sistema di record SaaS.

## 2. ReputaAI Hospitality
Fonti: `reputai/core.js`, `reputai/index.html`, `scripts/test-reputaai-workspace.cjs`, `docs/REPUTAAI_HOSPITALITY_PRODUCT_SPEC_2026-12-24.md`.
### Presente
- Generatore di risposta deterministico in base a nome attività, voto 1–5 e testo recensione.
- Risposte predefinite per recensioni positive/negative, archivio locale e azioni UI locali.
- Test automatici di risposta positiva/negativa, validazione input e presenza funzioni UI.
- La UI include escaping `esc`; non equivale a security review completa.
### Assente
- Nessun modello AI/LLM; il core usa template fissi e un semplice controllo rating/keyword.
- Nessun collegamento a Google, Booking.com, TripAdvisor o altri provider di recensioni.
- Nessuna ingestion, deduplicazione, autenticazione, tenant isolation o audit cloud.
- “Mark as published” cambia soltanto lo stato locale; non pubblica una risposta esternamente.
- KPI e numeri demo non derivano da fonti reali; non sono metriche verificabili.
- Nessun billing, abbonamento o cliente pagante verificato.

## 3. Verifica test e maturità
I test `test-localpost-workspace.cjs` e `test-reputaai-workspace.cjs` verificano funzioni deterministiche e presenza di elementi UI. Il workflow product-workspaces ha superato la suite su un commit del branch; questo non prova qualità di un modello AI, connettori social/review, sicurezza multi-tenant, pubblicazione o SaaS production.
Le due divisioni restano prototipi interni da completare. Non presentarle agli utenti come AI generativa connessa a provider o come sistema che pubblica/risponde realmente.

## 4. Priorità di sviluppo interno
1. Definire schema multi-tenant, account/ruoli, RLS, audit e retention.
2. Persistenza server-side, versioni, backup/restore e export/delete.
3. Per LocalPost: AI copy controllata con valutazione qualità, guardrail, cost controls e revisione umana; planner, media studio e API social ufficiali in sandbox.
4. Per ReputaAI: provider feasibility matrix, ingestione autorizzata, deduplicazione, attribuzione fonte e AI reply grounded sulla recensione/profilo attività; human approval e publish confirmation.
5. Analytics solo da dati provider verificati; etichettare stime e campioni.
6. Billing e piani dopo misurazione dei costi e approvazione.
7. Test sicurezza, privacy, accessibilità, localizzazione e QA end-to-end.
Nessuno scraping o bypass delle policy dei provider. Nessuna spesa, contratto, OAuth scope o pubblicazione senza approvazione specifica.

## 5. Stato conclusivo
LocalPost AI e ReputaAI sono prodotti di proprietà CASHUP approvati come direzione, ma l'implementazione attuale è un prototipo locale template-based. Non sono ancora prodotti AI connessi, servizi multi-tenant o prodotti commerciali operativi.
