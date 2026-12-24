# CASHUP — riconciliazione divisioni economiche e mappa monetizzazione
**Data:** 24 dicembre 2026  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Tipo:** audit di coerenza strutturale; nessuna modifica alle 33 o alle 26 voci sorgente.

## 1. Fonti e conteggi verificati
- `ecosystem/cost-funding-matrix.json`: 33 divisioni economiche (`division-01` … `division-33`).
- `ecosystem/division-monetization-map.json`: 26 voci di monetizzazione, con ID funzionali (market, luxury, live, deals, seller, arcade-games, motor, fishing, kids, sports, sim, social, creator, media, travel, food, home, auto, jobs, ai, machines-mobility, electronics-technology, electric-mobility, education, finance, community-services).
- Differenza aritmetica: 7 voci. **Non significa che siano già identificati esattamente sette settori mancanti.**
- Le due strutture non condividono una chiave primaria comune: il registro economico usa `division-NN`; la mappa usa slug funzionali. I nomi e gli ambiti hanno granularità diversa e in più casi una voce monetization accorpa più divisioni o una divisione è trasversale.
- Sette etichette sono identiche o sostanzialmente identiche tra le due fonti (Fishing & Outdoor, Kids & Family, Sports & Performance, Jobs & Opportunities, Machines & Mobility World, Electronics & Technology, Electric Motors & Powertrain). Questo è un confronto testuale, non un crosswalk approvato.

## 2. Integrità moduli e tracciabilità
- `ecosystem/modules.json`: 84 moduli, 84 ID unici.
- Distribuzione di stato: 1 active, 10 beta, 73 planned.
- `ecosystem/module-economic-traceability.json`: 84 mapping, uno per ciascun modulo.
- Verifiche eseguite: nessun ID modulo duplicato nella tracciabilità; nessun modulo del registro senza mapping; nessun mapping verso una divisione economica inesistente; tutti gli 84 riferimenti puntano a uno dei 33 ID economici.
- Pertanto la tracciabilità **modulo → divisione economica** è completa a livello di registro. Ciò non dimostra che il modulo sia implementato o operativo.
- Distribuzione dei mapping per divisione economica: 26 delle 33 divisioni hanno almeno un modulo associato; sette divisioni non hanno un modulo assegnato nell'attuale traceability registry. La lista è determinata dai mapping effettivi: division-05, division-06, division-23, division-25, division-27, division-28, division-32. (La division-25 compare nel registro ma non ha un modulo collegato; la mappa monetization ha invece una voce Machines & Mobility World.)

## 3. Regola di riconciliazione
Non rinominare, cancellare o fondere le 26 voci della mappa. Non assegnare automaticamente una monetizzazione a una divisione solo perché i nomi sembrano simili. Il crosswalk definitivo deve contenere per ciascuna voce:
1. source ID e nome originale;
2. una o più divisioni economiche collegate;
3. tipo relazione (one-to-one, one-to-many, many-to-one, shared infrastructure, cross-cutting);
4. motivazione funzionale;
5. revenue models compatibili;
6. activation gates e cost/funding owner;
7. stato (confirmed / proposed / unresolved) e fonte di approvazione.

Fino alla revisione, le relazioni non dimostrate restano `unresolved`. Le 26 voci restano intatte; le 33 divisioni restano intatte. La differenza di sette è un segnale di riconciliazione, non una licenza a inventare sette voci o a rinominare l'ecosistema.

## 4. Decisioni di governance
- La matrice delle 33 divisioni definisce ambito economico e funding/cost controls.
- La mappa delle 26 voci descrive modelli di monetizzazione per verticali/prodotti.
- I moduli 84 sono unità funzionali, non divisioni e non voci monetization.
- Lo stato active/beta/planned non certifica il rilascio commerciale.
- Nessun modello di monetizzazione abilita automaticamente pagamenti, pubblicità, cashback, affiliate, commissioni o contratti live.
