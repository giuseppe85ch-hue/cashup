# CASHUP — audit delle sei divisioni senza modulo tecnico dedicato
**Data:** 29 dicembre 2026  
**Branch verificato:** `fix/cashup-steps-accuracy-and-visual-redesign-2026-12-29`  
**Head verificato prima dell'audit:** `8ae9bb0212286a64e57b92987f6b297518b2ef5c`

## Scopo e perimetro
Verificare il collegamento fra `ecosystem/modules.json`, `ecosystem/cost-funding-matrix.json`, `ecosystem/module-economic-traceability.json` e `ecosystem/commercial-crosswalk-candidates-2026-12-25.json`. Questo documento non riduce né accorpa le divisioni approvate e non trasforma una proposta in una decisione tecnica.

## Risultato verificato
- Registro moduli: 84 moduli.
- Registro di tracciabilità: 84 mapping, 84 ID modulo distinti; ogni modulo esistente è associato una sola volta.
- Matrice economica: 33 divisioni.
- Copertura diretta: 27 divisioni con almeno un modulo; 6 senza modulo tecnico dedicato.
- I controlli correnti del test `scripts/test-module-economic-traceability.cjs` verificano che tutti gli 84 moduli esistenti siano mappati una volta, ma **non** impongono che tutte le 33 divisioni abbiano un modulo.
- Le 26 voci della mappa di monetizzazione sono un livello distinto e non costituiscono una prova di copertura tecnica.

## Sei lacune, senza ambiguità

| ID | Divisione | Scope economico già registrato | Candidatura commerciale esistente |
|---|---|---|---|
| division-05 | Mini-games — separate catalogue | Catalogo mini separato; conteggio escluso dal catalogo principale; ads/rewarded/sfide sponsorizzate; QA titolo per titolo | `arcade-games` |
| division-06 | Arcade, tournaments & Competition Network | Competizioni solo/team/club/nazioni, asincrone e live; sponsor/ads/cosmetici; entry fee solo dopo review legale | `arcade-games` |
| division-23 | Education & skills | Corsi, percorsi, valutazioni e tutor; commissioni, abbonamenti e licensing istituzionale | `education` |
| division-25 | Machines & Mobility World | 16 famiglie: automotive, aviazione, nautica, ferroviario, robotica, spazio e altre; licensing, simulazione B2B e strumenti premium | `machines-mobility`, `auto` |
| division-27 | Electric Motors & Powertrain | EV, motori, batterie, ricarica e powertrain; strumenti B2B, licensing, affiliate e sponsorship | `electric-mobility`, `auto` |
| division-32 | Universal customization & creator workshop | Personalizzazione, calibrazione, diagnostica, sandbox e ripristino versioni trasversali; strumenti premium, commissioni marketplace e licensing | `creator` |

## Moduli dedicati candidati — non ancora inseriti nel registry

I seguenti ID sono proposte di design per rendere esplicita la responsabilità tecnica; non sono moduli esistenti e non vanno conteggiati fra gli 84. Prima di inserirli occorre verificare le specifiche master, le sovrapposizioni e la reale separazione funzionale.

1. **`mini-games-catalogue` — division-05.** Catalogo, tassonomia, progressi, salvataggi, QA e release gate separati dai giochi principali. Non duplicare il runtime dei giochi: condividere componenti solo se il confine dati e il conteggio restano distinti.
2. **`competition-network` — division-06.** Regole e stagioni, iscrizioni, classifiche, team/club, anti-cheat, dispute, premi con fondi verificati e risultati server-authoritative. Entry fee e premi monetari restano disabilitati finché legalità, funding e settlement non sono verificati.
3. **`education-skills` — division-23.** Corsi, percorsi, valutazioni, progressi, tutor discovery e licenze istituzionali. Separare le funzioni didattiche dai moduli simulation/languages già assegnati alla division-17; evitare doppia titolarità.
4. **`machines-mobility-world` — division-25.** Registry e workspace per famiglie macchina non riducibili alle sole auto; modelli di simulazione dedicati per ciascuna famiglia, asset/IP, sicurezza e licensing B2B. Non riutilizzare la fisica auto per aerei, treni, imbarcazioni o macchine industriali.
5. **`electric-motors-powertrain` — division-27.** Dati e strumenti per motori elettrici, batterie, ricarica e powertrain; comparazione, diagnostica non invasiva, strumenti B2B e referral autorizzati. Richiedere fonti tecniche, standard, safety review e limiti espliciti alle affermazioni.
6. **`universal-customization-workshop` — division-32.** Versioning, configurazione, calibrazione, sandbox, test, rollback e marketplace di estensioni tra divisioni. Ogni integrazione deve usare API/permessi espliciti; diagnostica o calibrazione di sistemi reali richiede safety gate e tracciabilità.

## Sequenza di completamento raccomandata
- **Gate A — specifiche:** confrontare le sei proposte con master ecosystem spec, completion program e documenti settoriali; confermare confini e nomi.
- **Gate B — architettura:** decidere se ogni divisione richiede un modulo autonomo o se è legittimo un modulo trasversale già esistente. Nessun mapping multiplo forzato per superare il test.
- **Gate C — registry:** solo dopo Gate A/B, aggiungere eventuali moduli a `modules.json`, specifiche e contratti coerenti; poi creare i mapping completi aggiornando il conteggio in modo atomico.
- **Gate D — test:** estendere il validator per rilevare anche le divisioni che, per decisione di architettura, devono avere un modulo dedicato; mantenere separato il controllo 84/84 dei moduli.
- **Gate E — readiness:** non cambiare `planned` in `beta` o `active` per il solo fatto che il modulo è registrato. Richiedere implementazione, test e QA verificati.

## Limiti e governance
- Nessun file applicativo, registry, mapping o specifica tecnica è stato modificato da questo audit.
- Nessun mapping è stato inventato o duplicato.
- Nessuna spesa, provider, contratto, partner, campagna, deploy o migrazione live autorizzata o eseguita.
- Le sei divisioni restano integralmente nel perimetro approvato. Le proposte sopra sono candidati da verificare, non decisioni dell'utente né funzionalità già implementate.

## Fonti del branch
- `ecosystem/modules.json`
- `ecosystem/cost-funding-matrix.json`
- `ecosystem/module-economic-traceability.json`
- `ecosystem/commercial-crosswalk-candidates-2026-12-25.json`
- `scripts/test-module-economic-traceability.cjs`


## Addendum 29/12/2026 — riallineamento semantico CASHUP Education

La verifica delle specifiche esistenti ha individuato una classificazione correggibile senza creare un nuovo modulo:
- Il modulo registry `education-courses` / **CASHUP Education** dichiara corsi, micro-learning, tutoring discovery, credenziali e progressi didattici.
- La divisione-23 **Education & skills** ha scope corsi, percorsi formativi, valutazioni e tutor: corrispondenza diretta più precisa.
- La divisione-17 **Simulation & education** conserva `languages`; il suo scope generale resta simulatori, apprendimento e sviluppo competenze.
- La specifica esistente `ecosystem/module-specifications.json` conferma che `education-courses` è già un modulo autonomo con route `/education` e cinque workspace.

**Correzione applicata sul branch:**
- `ecosystem/module-economic-traceability.json`: `education-courses` riallineato da division-17 a division-23, con nome, scope, modelli di ricavo e gate della divisione 23.
- `ecosystem/commercial-crosswalk-candidates-2026-12-25.json`: `education-courses` rimosso da `division-17.module_ids` e aggiunto a `division-23.module_ids`.
- `scripts/test-division-module-coverage.cjs`: baseline aggiornata e asserzione esplicita che CASHUP Education appartenga alla divisione 23.

**Conteggio aggiornato dopo la correzione:** 84 moduli, 84 mapping univoci; 28 divisioni con almeno un modulo; 5 divisioni senza modulo dedicato: division-05, division-06, division-25, division-27 e division-32. La proposta di creare un nuovo modulo `education-skills` è superseduta: non va creato un duplicato di CASHUP Education.

La correzione è una classificazione tecnica, non una dichiarazione che il prodotto Education sia implementato o pronto alla vendita. Il modulo resta `planned`; nessuna funzionalità, spesa o attivazione è stata abilitata. Il test CI aggiornato deve ancora completarsi sul commit che contiene la correzione.


## Addendum 29/12/2026 — cinque moduli dedicati registrati

Le cinque lacune strutturali residue sono state affrontate aggiungendo moduli distinti, senza riciclare i moduli Games, Auto & Motor o Creator già assegnati ad altri perimetri. La registrazione è stata applicata a registry, specifiche, traceability economica e crosswalk commerciale.

| Divisione | Nuovo modulo | Route | Workspaces |
|---|---|---|---:|
| 05 Mini-games | `mini-games-catalogue` | `/mini-games` | 5 |
| 06 Competition Network | `competition-network` | `/competition` | 5 |
| 25 Machines & Mobility | `machines-mobility-world` | `/machines` | 5 |
| 27 Electric Motors | `electric-motors-powertrain` | `/electric-mobility` | 5 |
| 32 Universal Customization | `universal-customization-workshop` | `/customize` | 5 |

**Conteggio di progetto aggiornato:** 89 moduli nel registry, 89 specifiche e 89 mapping economici univoci; tutte le 33 divisioni hanno ora almeno un modulo dedicato o associato.

**Importante distinzione di stato:** i cinque moduli sono registrati e specificati, ma tutti restano `planned`. Le route sono identificatori di prodotto pianificati, non prova di pagine funzionanti. Non vengono dichiarati giochi giocabili, tornei live, simulazioni ingegneristiche operative o strumenti di calibrazione realmente eseguibili.

**Confini e gate principali:**
- Mini-games: conteggio separato dai giochi principali, QA titolo per titolo, accessibilità, anti-cheat e diritti.
- Competition Network: risultati server-authoritative, regole e ricorsi, no pay-to-win, premi non attivati senza fondi e revisione legale.
- Machines & Mobility: separazione concept/prototipo/release, sicurezza, provenienza dati e licenze.
- Electric Motors: sicurezza batterie/alta tensione, standard e validazione tecnica qualificata.
- Universal Customization: sandbox, preview, test, versioning/restore, compatibilità e autorizzazioni; nessun controllo dispositivo rischioso abilitato.

Il test `test:division-module-coverage` è stato esteso per richiedere 89 registry entries, 89 specifiche, mapping per tutte le 33 divisioni e la presenza esatta dei cinque nuovi moduli con cinque workspace ciascuno. Esito CI da verificare.
