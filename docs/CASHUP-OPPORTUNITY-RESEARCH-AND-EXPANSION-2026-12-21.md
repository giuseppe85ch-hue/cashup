# CASHUP — Ricerca e ulteriore espansione dell'ecosistema
**21 dicembre 2026 — Backlog aggiuntivo, non implementato**

## Risultato di questa espansione
È stato aggiunto il file `ecosystem/opportunity-backlog-2026-12-21.json` con **200 nuove opportunità in 20 aree**, in aggiunta alle 114 idee del documento precedente. Ogni voce è marcata `idea-backlog` e `not-implemented`. Il conteggio misura idee catalogate, non funzioni software, servizi live, partner, giochi o ricavi.

## Le 20 aree aggiuntive
1. Vita quotidiana e gestione domestica.
2. Shopping intelligence e comparazione.
3. Moda e stile.
4. Profumi, beauty e cura personale.
5. Food, agricoltura e filiera locale.
6. Casa, proprietà e manutenzione.
7. Mobilità e automotive.
8. Viaggi e ospitalità.
9. Territorio, comunità e servizi locali.
10. Benessere e cura personale.
11. Formazione e competenze.
12. Lavoro e strumenti per imprese.
13. Finanza personale informativa e protezione.
14. Creator, strumenti e proprietà intellettuale.
15. Media, cultura e intrattenimento.
16. Gaming ed esports.
17. Sport e outdoor.
18. Famiglia, inclusione e accessibilità.
19. Sostenibilità e circolarità.
20. Servizi globali e connettività.

## Dieci opportunità ad alto potenziale trasversale
1. **Everyday Graph:** archivio opzionale di prodotti, garanzie, manutenzioni, abbonamenti, liste e servizi; ricavi premium/referral, mai vendita di dati personali.
2. **Product Passport:** provenienza, seriale, documenti, garanzia, ricambi e riparabilità; certificazioni solo da fonti verificabili.
3. **Local Network:** rete di negozi, artigiani, professionisti, mercati ed eventi; lead fee e visibilità sponsorizzata trasparente.
4. **Agent Shopping:** ricerca, confronto e carrello assistito; acquisto sempre confermato dall'utente, con supporto umano e possibilità di annullare.
5. **Repair & Reuse:** riparatori, ricambi, usato, ricondizionato, trade-in e donazione; referral senza gestire stock o logistica.
6. **Creator IP Exchange:** registro di opere, versioni, licenze e asset originali; marketplace di template, giochi e strumenti.
7. **Family & Care:** agenda e liste condivise, turni caregiver e servizi locali; protezione rafforzata dei dati sensibili.
8. **Business Procurement:** preventivi, fornitori, comparazione e riordini B2B; SaaS/lead/commissioni con consenso.
9. **Accessible City:** mappa collaborativa di percorsi, ingressi, bagni e servizi accessibili con fonte e livello di verifica.
10. **Skills-to-Work:** micro-corsi, portfolio con prove, simulazioni e matching; niente promesse di assunzione o qualifiche non riconosciute.

## Segnali della ricerca 2026
- **AI e commercio agentico:** Mastercard descrive l'emergere di agenti che scoprono e confrontano prodotti, con attenzione a identità, autorizzazione e fiducia. Worldpay rileva che molti consumatori vogliono comunque approvare individualmente gli acquisti, avere assistenza umana e possibilità di annullamento. CASHUP dovrebbe partire da ricerca e comparazione, non da pagamenti autonomi. Fonti: https://www.mastercard.com/news/europe/en/newsroom/press-releases/en/2026/mastercard-report-predicts-that-one-in-10-people-will-routinely-use-ai-agents-to-shop-and-pay-by-2030/ ; https://www.worldpay.com/en/insights/articles/agentic-commerce-report-2026-out-now
- **Valore e fiducia:** BCG individua valore, longevità, fiducia e decisioni guidate dall'AI tra i temi di consumo; McKinsey evidenzia maggiore attenzione al budget, percorsi d'acquisto frammentati e crescita di esperienze e soluzioni pratiche. CASHUP può dare priorità a confronto costo totale, riparazione, garanzia, riuso e utilità quotidiana. Fonti: https://www.bcg.com/publications/2026/five-consumer-shifts-reshaping-growth ; https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/state-of-consumer
- **Commerce omnicanale:** VML Future Shopper 2026 descrive marketplace, social commerce, mobile, AI discovery e loyalty; NIQ osserva la convergenza di live, social, quick commerce, retail media e agentic commerce. CASHUP può collegare scoperta, offerte, negozi locali e creator, distinguendo sempre gli annunci. Fonti: https://www.vml.com/insight/the-future-shopper-2026 ; https://nielseniq.com/global/en/insights/report/2026/commerce-trends-intelligence/
- **Gaming e community:** Unity segnala l'attenzione a multiplayer, cross-play, missioni, classifiche e partnership. Per CASHUP questo supporta sistemi condivisi e strumenti UGC moderati, non la produzione automatica di milioni di giochi completi. Fonte: https://unity.com/resources/gaming-report
- **AI e privacy:** OECD riporta diffusione crescente dell'AI e attenzione alle tecnologie di protezione della privacy. CASHUP deve applicare minimizzazione dei dati, permessi granulari, log e revoca delle integrazioni. Fonte: https://www.oecd.org/en/publications/oecd-digital-economy-and-society-outlook-2026_022ed474-en/full-report/executive-summary_98d03f1f.html

Queste fonti sono segnali di mercato, non prove di domanda, margini o successo per CASHUP. Ogni proposta va validata con utenti, merchant e test misurabili.

## Criterio di selezione
Ogni idea deve ricevere una scheda con problema e segmento, alternativa attuale, differenza CASHUP, flusso completo, dati/diritti, partner e autorizzazioni, costi fissi/variabili, modello di ricavo, margine ipotetico, KPI, dipendenze, test di usabilità, sicurezza e accessibilità, criterio di stop.

Stati obbligatori: idea, specificata, prototipo, implementata, testata, integrata, verificata su dispositivo, pronta al rilascio, pubblicata. Nessun elemento può saltare da idea a pronto.

## Guardrail
- Nessun canone, API a pagamento, licenza, stock, logistica, minimo garantito o contratto senza approvazione esplicita.
- Preferire referral/affiliate senza costi fissi quando il partner gestisce ordine, spedizione, resi e assistenza.
- Nessun cashback finanziato da CASHUP; fondi partner ricevuti e riconciliati prima di promuovere il premio.
- Nessun acquisto, pagamento, pubblicazione, messaggio, firma o cancellazione da parte di un agente senza autorizzazione esplicita.
- Proteggere minori, dati sanitari, localizzazione e dati finanziari con accessi minimi e policy dedicate.
- Non usare contenuti, cataloghi, immagini, musica o marchi senza diritti.
- Aste: server autoritativo, anti-manipolazione e dispute. UGC: moderazione, segnalazioni e tutela minori.

## Stato tecnico
Il nuovo JSON e il test di integrità sono nel branch di sviluppo. È stato aggiunto `npm run test:opportunity-backlog` e un passaggio CI. La CI deve ancora confermare il risultato sul commit aggiornato. Nessun servizio descritto è stato attivato e nessuna modifica al database live o al sito pubblicato è stata eseguita.
