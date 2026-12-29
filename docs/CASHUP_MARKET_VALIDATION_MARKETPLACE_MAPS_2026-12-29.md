# CASHUP — benchmark marketplace, seller e mappe — 2026-12-29

## Perimetro
Divisioni interessate: division-07 Seller, division-08 Luxury & verified goods, division-26 Marketplace & product catalogues, division-33 Maps & Discovery. Questo dossier confronta fee pubbliche di piattaforme esistenti e costi mappe; non seleziona un provider, non prova domanda e non autorizza spese o transazioni.

# 1. Marketplace / seller economics

## Benchmark pubblico

| Piattaforma | Prezzi/fee pubblici osservati | Lettura per CASHUP |
|---|---|---|
| Etsy | Commissione transazione 6,5% sull'ordine; Etsy Payments Italia 4% + €0,30 per ordine; listing fee separata in USD; per Italia può applicarsi anche una regulatory operating fee; conversione valuta 2,5% quando applicabile | Il costo effettivo supera già 10,5% + €0,30 prima delle fee addizionali, ads, rimborsi e IVA sulle fee. Non copiare il take-rate senza includere i costi. |
| eBay — venditore privato SEE | Dal 1/9/2026, 150 inserzioni gratuite/mese e nessuna commissione sul valore finale per venditori privati SEE su eBay.it; extra listing €0,35 oltre quota. Le tariffe professionali sono diverse. | Il modello privato non è benchmark valido per CASHUP B2B/pro seller; dimostra però che la concorrenza può offrire listing a costo zero a privati. |
| Shopify Basic (prezzi euro pubblici per Irlanda, piano annuale/mensile) | €24/mese annuale o €32/mese mensile; piani superiori €69/€92 e €289/€384 | Benchmark di costo per merchant-owned store, non marketplace. CASHUP deve differenziarsi con discovery, loyalty e audience, non solo con una vetrina. |

## Implicazioni economiche
- Non costruire subito un marketplace con custodia fondi, payout seller, resi, dispute e KYC completi se non c'è domanda verificata e capacità di supporto.
- La via a minor esposizione è seller SaaS: abbonamento per strumenti, catalogo, CRM/offerte e analytics, con pagamenti del venditore gestiti dal suo provider; CASHUP non custodisce fondi e non anticipa rimborsi.
- Seconda via: catalogo affiliate/lead senza checkout CASHUP; commissione solo su transazioni/lead tracciati e pagati dal merchant/program partner.
- Terza via, più costosa: marketplace transazionale con take-rate, solo dopo provider due diligence, KYC, seller onboarding, rimborsi/chargeback, ledger e margine netto provati.
- Per prodotti luxury/verified goods, la verifica autenticità ha un costo: tariffare seller verification o servizio per listing, senza promettere autenticità se non esiste un processo, personale e responsabilità adeguati.
- Non usare GMV come ricavo. Ricavo CASHUP = commissione effettivamente incassata o canone netto, meno PSP, partner share, refund, chargeback, supporto, antifrode, verifica e costo acquisizione.

## Esperimento senza spesa
1. Demo seller catalog con 5 seller fittizi, 20 listing sintetici e flussi manuali.
2. Misurare il tempo di onboarding e supporto, qualità dei feed e tasso di errori.
3. Intervistare seller solo dopo autorizzazione e senza promettere volumi o vendite.
4. Testare willingness-to-pay per SaaS seller prima del marketplace transazionale.
5. Confrontare canone fisso vs commissione per ordine con unit economics e break-even.
6. Nessun checkout, payout, escrow, inventario o stock CASHUP finché i gate non sono superati.

# 2. Maps & Discovery — costo API

## Benchmark Google Maps Platform
La pagina ufficiale distingue SKU e categorie con quote gratuite mensili per singolo SKU, non un credito unico:
- Essentials: 10.000 eventi billable gratuiti/mese per la maggior parte degli SKU.
- Pro: 5.000/mese per SKU.
- Enterprise: 1.000/mese per SKU.
- Esempi Essentials oltre soglia: Dynamic Maps $7/1.000 eventi, Geocoding $5/1.000, Autocomplete Requests $2,83/1.000, Place Details Essentials $5/1.000. Maps Embed e Maps SDK sono indicati senza tariffa nella tabella consultata; Maps Embed ha uso illimitato gratuito, soggetto ai termini.
- Dal 1/3/2025 il precedente credito mensile USD $200 è stato sostituito dalle quote gratuite per SKU. I prezzi sono in USD e l'uso oltre le soglie viene fatturato pay-as-you-go.

## Implicazioni per CASHUP
- La directory iniziale può usare dati/POI verificati manualmente e link esterni, senza API a pagamento.
- Per una mappa statica o incorporata, valutare prima le opzioni Embed/SDK gratuite e i limiti di utilizzo/attribuzione; non assumere che tutte le API Places/Routes siano gratuite.
- Ogni API key va limitata per API, dominio/app e quota; impostare budget/alert e hard cap dove supportati prima di abilitare billing.
- Evitare chiamate ripetute a Place Details, Autocomplete e Geocoding; misurare costo per ricerca, sessione e merchant acquisito.
- Non memorizzare o riutilizzare dati Google oltre i limiti dei termini; la strategia di cache/retention deve essere controllata sulla policy vigente.
- Confrontare alternative OpenStreetMap/self-host o provider regionali solo con costo di hosting, aggiornamento dati, attribuzione, licenza e qualità inclusi; "open data" non significa costo operativo zero.

## Esperimento senza spesa
1. Demo con dataset sintetico e coordinate test; nessuna API Google a pagamento.
2. Misurare query per sessione e POI per area; definire un budget mensile massimo e costo per lead.
3. Testare discovery organica e pagine merchant senza mappe dinamiche.
4. Solo dopo prova di domanda, confrontare map embed/SDK, Places, Geocoding e provider alternativi su prezzo, coverage e condizioni.
5. Nessun API billing account o carta collegati senza approvazione specifica.

# 3. Decisione candidata per divisione

| Divisione | Via da testare per prima | Via da rinviare finché non è sostenibile |
|---|---|---|
| division-07 Seller | SaaS seller a canone + onboarding manuale | marketplace con checkout e payout multi-venditore |
| division-08 Luxury & verified goods | fee di verifica/servizi seller con processo documentato e catalogo senza transazione | escrow, garanzia autenticità e resi complessi senza partner/assicurazione |
| division-26 Marketplace & catalogues | affiliate/link-out e catalogo merchant, poi seller SaaS | magazzino, logistica, checkout/custodia fondi CASHUP |
| division-33 Maps & Discovery | directory organica e listing merchant con mappe/embed a costo zero | chiamate Places/Routes pay-as-you-go senza tetto |

## Fonti ufficiali consultate il 29/12/2026
- Etsy Italia — tariffe e commissioni: https://help.etsy.com/hc/it/articles/115014483627-Quali-sono-le-tariffe-le-commissioni-e-le-imposte-per-vendere-su-Etsy
- Etsy Payments — commissioni di elaborazione per paese: https://help.etsy.com/hc/it/articles/115015628847-Cosa-sono-le-commissioni-per-l-elaborazione-dei-pagamenti-per-vendere-su-Etsy
- eBay Italia — tariffe venditori privati: https://www.ebay.it/help/selling/fees-credits-invoices/fees-private-sellers?id=4822
- Shopify EUR — pricing EU: https://www.shopify.com/ie/pricing
- Google Maps Platform — pricing: https://developers.google.com/maps/billing-and-pricing/pricing
- Google Maps Platform — quote e categorie: https://developers.google.com/maps/billing-and-pricing/pricing-categories
- Google Maps Platform — pay as you go: https://developers.google.com/maps/billing-and-pricing/pay-as-you-go

## Stato
Benchmark pubblico desk completato; non sono stati contattati seller/merchant, non è stato scelto provider, non è stata attivata API key, billing, checkout o campagna. Le fee sono snapshot pubblici e vanno riconfermate prima di qualsiasi proposta.
