# CASHUP LocalPost AI — Specifica prodotto
**Data:** 24 dicembre 2026  
**Divisione:** CASHUP BUSINESS & MARKETING  
**Stato:** approvato come prodotto da sviluppare; non ancora operativo.

## 1. Visione e proprietà
LocalPost AI è un prodotto autonomo dell'ecosistema CASHUP per la creazione, gestione, approvazione, pianificazione e analisi di contenuti destinati alle attività locali e alle organizzazioni multi-sede. CASHUP mantiene proprietà intellettuale, codice, marchio e controllo del prodotto. I clienti acquistano diritti d'uso secondo licenze e piani definiti, non la proprietà del software.

## 2. Clienti e mercati
- Professionisti, negozi, ristoranti, bar, officine, strutture ricettive e servizi locali.
- PMI, catene multi-sede, franchising e gruppi.
- Agenzie marketing e consulenti che gestiscono più clienti.
- Mercato internazionale, multilingue e multi-valuta.

## 3. Moduli funzionali
1. **Workspace e aziende:** tenant, brand, sedi, profili, ruoli, permessi e separazione rigorosa dei dati.
2. **Content planner:** calendario editoriale, campagne, bozze, stati, versioni, commenti e approvazioni.
3. **AI copy studio:** testi, varianti, CTA, hashtag, localizzazione linguistica, tono e adattamento per canale.
4. **Visual studio:** brief e creazione/gestione di immagini e video, template, brand kit, libreria asset e provenienza/licenze.
5. **Industry packs:** modelli specifici per ristorazione, hospitality, automotive, retail, beauty, professionisti e altri settori.
6. **Social connectors:** connessioni OAuth e pubblicazione/lettura insight solo tramite API ufficiali, nei limiti dei permessi concessi e delle policy di ciascuna piattaforma.
7. **Analytics:** risultati effettivamente restituiti dai canali, copertura, interazioni, click e conversioni quando disponibili; indicare fonte, periodo e copertura dei dati.
8. **Agency & multi-location:** gestione clienti e sedi, approvazione del cliente, report e permessi granulari.
9. **Billing & plans:** abbonamenti, piani per sede/brand/agenzia, limiti trasparenti, crediti e fatturazione tramite provider approvati.
10. **Integrations:** collegamento con ReputaAI Hospitality, CASHUP Seller, Market, Creator e AI Studio mediante API interne documentate.

## 4. Flussi principali
- Onboarding dell'attività e creazione del brand kit.
- Scelta di settore, obiettivo, pubblico, sede, lingua e canale.
- Generazione di più proposte; l'utente può modificare, rifiutare o approvare.
- Salvataggio versionato e pianificazione.
- Pubblicazione soltanto dopo autorizzazione esplicita e connessione valida del canale.
- Recupero degli insight realmente disponibili e report con provenienza dei dati.

## 5. Modello commerciale da validare
- Free/trial con limiti sostenibili.
- Abbonamento professionista/singola attività.
- Piani multi-sede e team.
- Piano agenzia multi-cliente.
- Crediti per funzionalità AI/produzione media, con costi e limiti espliciti.
- Enterprise, API e white-label.
- Servizi aggiuntivi e marketplace di template.
Prezzi, margini e costi variabili devono essere calcolati prima di pubblicare offerte. Il simulatore MRR del prototipo è uno strumento aritmetico; il valore aziendale non può essere dedotto automaticamente da 3x ARR.

## 6. Sicurezza, privacy e conformità
- Autenticazione robusta, MFA opzionale/obbligatoria per ruoli privilegiati.
- Isolamento tenant e Row Level Security verificati con test negativi.
- OAuth con scope minimi; token cifrati e revocabili.
- Audit log per accessi, approvazioni, connessioni e pubblicazioni.
- Sanitizzazione di tutti i contenuti e output; prevenzione XSS/CSRF e abuso.
- GDPR: informative, basi giuridiche, consensi dove necessari, retention, export e cancellazione.
- Trasparenza sull'uso di AI e revisione umana predefinita.
- Nessun accesso o scraping non autorizzato alle piattaforme.

## 7. Migrazione dal prototipo
Il prototipo attuale usa template statici e localStorage. Riutilizzabili come riferimento UX:
- parametri attività (nome, settore, città, tono);
- generazione di copy e hashtag;
- idea visiva;
- bozze salvate;
- calcolo dimostrativo MRR.
Da sostituire/rafforzare:
- template statici con servizio AI controllato;
- localStorage con persistenza server-side e sincronizzazione;
- rendering HTML non sanitizzato con rendering sicuro;
- metriche e stime statiche con dati reali e fonti;
- assenza di account con autenticazione e multi-tenancy;
- assenza di connettori con API ufficiali e sandbox.

## 8. Fasi di implementazione
A. Inventario del prototipo, requisiti e threat model.  
B. Modello dati multi-tenant, RLS, autenticazione e audit.  
C. Content planner e libreria bozze con test.  
D. AI copy studio con guardrail, cost controls e valutazioni qualità.  
E. Brand kit e visual studio.  
F. Connettori social in modalità sandbox e gestione OAuth.  
G. Analytics, report e attribuzione.  
H. Billing e piani dopo analisi costi e approvazione.  
I. QA end-to-end, accessibilità, localizzazione, privacy e sicurezza.  
J. Pilot controllato e lancio solo dopo approvazione.

## 9. Criteri di accettazione
- Nessuna fuga di dati tra tenant, provata da test automatici.
- Bozze/versioni/approvazioni persistenti e recuperabili.
- Output AI etichettato, modificabile e verificato; nessuna affermazione inventata su offerte, prezzi o disponibilità.
- Pubblicazione disattivata finché il titolare non autorizza il canale e la singola azione/pianificazione.
- Analytics mostrano solo dati verificati e la relativa fonte.
- Test di sicurezza, privacy, accessibilità, performance e compatibilità mobile superati.
- Costi per utente/azione misurati prima della definizione dei piani.
- Nessuna dichiarazione di prodotto operativo prima del collaudo end-to-end.

## 10. Vincoli inderogabili
Nessuna spesa, abbonamento, contratto, contatto vincolante, attivazione di provider, pubblicazione, deploy di produzione o modifica distruttiva senza approvazione esplicita. Sviluppo sul ramo di integrazione; nessun merge su main non autorizzato.
