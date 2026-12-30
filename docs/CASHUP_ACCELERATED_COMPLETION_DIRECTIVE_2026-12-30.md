# CASHUP — Accelerazione straordinaria e nuova scadenza complessiva (30/12/2026)

## Decisione aggiornata
La scadenza-obiettivo complessiva richiesta dal fondatore è anticipata dal 30 giugno 2027 al **28 febbraio 2027**. La precedente data resta nella cronologia come target superato, non va cancellata né presentata come vigente.

## Regole di esecuzione dal 30 dicembre 2026
1. Tutte le 33 divisioni restano nel perimetro integrale: nessuna eliminazione, fusione o riduzione.
2. Avvio immediato e lavoro parallelo su implementazione, contenuti, test, sicurezza, monetizzazione e integrazione; i gruppi di lavoro condividono infrastruttura e componenti, non sospendono le altre divisioni.
3. Ogni ciclo deve produrre artefatti verificabili: codice funzionante, test automatizzati, risultati CI, test manuali/device quando necessari, documentazione e criteri di accettazione.
4. Priorità giornaliera ai blocchi che impediscono più divisioni: account/identità, dati/RLS, sicurezza, contratti API, build e pipeline di test. Le attività dipendenti procedono comunque con mock/local harness senza fingere integrazione live.
5. Le divisioni commerciali devono arrivare a un percorso operativo misurabile e a unit economics verificabili; pipeline, prospect e ricavi stimati non sono ricavi incassati.
6. Nessuna spesa, contratto, account esterno, invio a store, migrazione Supabase live, attivazione provider, pagamento, merge o deploy di produzione senza la specifica approvazione richiesta.
7. I conteggi dei giochi distinguono sempre concept, prototipo, gioco completo, QA superato e release approvata. Il target resta oltre 25.000.000 giochi principali completi distinti e 20.000 mini-giochi distinti, separati. Nessun prototipo o variante generata viene conteggiato come gioco completo.

## Piano di compressione e checkpoint
- **30–31 dicembre 2026:** baseline completa per tutte le 33 divisioni; inventario file/runtime/test; blocchi e dipendenze; owner tecnico per workstream; backlog ordinato per impatto e rischio. Avvio simultaneo delle implementazioni.
- **1–7 gennaio 2027:** fondamenta condivise e contratti minimi; test di regressione; vertical slice eseguibili per i workstream prioritari; definizione di acceptance test per ogni divisione.
- **8–14 gennaio:** integrazione dei primi vertical slice; prove end-to-end account, profilo, steps, wallet/rewards in modalità sicura, marketplace e monetizzazione non-live; giochi con loop giocabile e test automatizzati.
- **15–31 gennaio:** completamento funzionale dei perimetri V1 di tutte le divisioni, integrazione cross-divisione, hardening di sicurezza/privacy, localizzazione iniziale, test di compatibilità e misurazione costi.
- **1–14 febbraio:** feature freeze dei perimetri V1, risoluzione difetti critici/alti, test end-to-end, accessibilità, recovery/backup, test device e audit delle dipendenze esterne.
- **15–21 febbraio:** release candidate, regressione completa, verifiche legali/operative e commerciali, documentazione operativa e piani di rollback.
- **22–28 febbraio:** chiusura dei blocker, accettazione per evidenza, decisione di rilascio. Il rilascio live resta subordinato a sicurezza, compliance, QA, fondi partner e approvazioni esplicite.

## Milestone verificabili
- M0 — 31/12: 33/33 divisioni inventariate con stato reale, deliverable, dipendenze, test e rischio.
- M1 — 07/01: contratti condivisi e pipeline di test eseguibili per i workstream attivi.
- M2 — 14/01: vertical slice dimostrabili dei workstream prioritari, con test e limiti dichiarati.
- M3 — 31/01: perimetro V1 implementato per ciascuna divisione o blocco residuo documentato con causa, alternativa e piano.
- M4 — 14/02: feature freeze e regressione integrata.
- M5 — 21/02: release candidate e dossier di verifica.
- M6 — 28/02: accettazione finale per componente e decisione informata sul rilascio.

## Limite di fattibilità e trasparenza
Il 28 febbraio è un obiettivo di compressione straordinaria, non una garanzia tecnica. Con l'inventario corrente, non è credibile certificare entro tale data l'intero catalogo di oltre 25 milioni di giochi completi distinti e 20.000 mini-giochi, né dichiarare ogni servizio globale pronto senza capacità di sviluppo, QA, contenuti, compliance e budget proporzionati. Il lavoro sui cataloghi parte immediatamente e il target resta invariato; la consegna sarà dichiarata solo titolo per titolo sulla base delle prove. Se una parte non supera i gate, viene segnalata come non completata: non si falsificano conteggi o test.

## Reporting obbligatorio
Ogni aggiornamento deve riportare: divisione, deliverable, commit/file, test effettivamente eseguiti e risultato, stato CI, test manuali mancanti, blocker, dipendenze, costi noti/ignoti e approvazioni richieste. Usare stati distinti: pianificato, in implementazione, prototipo, integrato, testato, release-ready, rilasciato. Non usare “completato” per un piano o un prototipo.

## Cronologia
- 30/12/2026: il fondatore approva l'impostazione parallela e chiede accelerazione massima, produzione effettiva immediata e completamento complessivo entro 28/02/2027.
- Questa direttiva aggiorna il target temporale precedente del 30/06/2027; non modifica i target di catalogo, il perimetro delle 33 divisioni o i gate di sicurezza e approvazione.
