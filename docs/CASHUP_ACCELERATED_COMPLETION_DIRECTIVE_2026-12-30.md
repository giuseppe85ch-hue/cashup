# CASHUP — Accelerazione straordinaria e nuova scadenza complessiva (30/12/2026)

## Decisione aggiornata
La scadenza-obiettivo complessiva vigente, aggiornata il 30/12/2026, è **7 gennaio 2027**. Questa data sostituisce i precedenti target 10 gennaio, 31 gennaio, 28 febbraio e 30 giugno 2027, che restano nella cronologia come versioni superate. La data del 28 febbraio 2027 e quella del 30 giugno 2027 restano nella cronologia come target superati, non vanno cancellate né presentate come vigenti.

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
- **1–7 gennaio 2027:** fondamenta condivise e contratti minimi; test di regressione; vertical slice eseguibili per tutti i workstream; definizione di acceptance test per ogni divisione.
- **8–14 gennaio:** integrazione trasversale dei vertical slice; prove end-to-end account, profilo, steps, wallet/rewards in modalità sicura, marketplace, creator, AI, servizi, community e monetizzazione non-live; giochi con loop giocabile e test automatizzati.
- **15–24 gennaio:** completamento funzionale dei perimetri V1 di tutte le divisioni, integrazione cross-divisione, hardening di sicurezza/privacy, localizzazione iniziale, test di compatibilità e misurazione costi.
- **25–31 gennaio:** feature freeze, regressione integrata, correzione blocker critici/alti, dossier di accettazione e decisione esplicita sul rilascio.
- **25–31 gennaio:** feature freeze dei perimetri V1, risoluzione dei blocker critici, regressione integrata, accessibilità, recovery/backup, test device e audit delle dipendenze esterne. Il rilascio live resta subordinato a sicurezza, compliance, QA, fondi partner e approvazioni esplicite.

## Milestone verificabili
- M0 — 31/12: 33/33 divisioni inventariate con stato reale, deliverable, dipendenze, test e rischio.
- M1 — 07/01: contratti condivisi e pipeline di test eseguibili per i workstream attivi.
- M2 — 14/01: vertical slice dimostrabili dei workstream prioritari, con test e limiti dichiarati.
- M3 — 14/01: vertical slice implementato per tutte le 33 divisioni, con test e dipendenze dichiarate.
- M4 — 21/01: integrazione cross-divisione e regressione su tutti i workstream.
- M5 — 27/01: feature freeze e release candidate per i componenti che superano i gate.
- M6 — 31/01: accettazione per evidenza, elenco esplicito dei residui e decisione informata sul rilascio.

## Limite di fattibilità e trasparenza
Il 31 gennaio è un obiettivo di compressione straordinaria, non una garanzia tecnica. Con l'inventario corrente, non è credibile certificare entro tale data l'intero catalogo di oltre 25 milioni di giochi completi distinti e 20.000 mini-giochi, né dichiarare ogni servizio globale pronto senza capacità di sviluppo, QA, contenuti, compliance e budget proporzionati. Il lavoro sui cataloghi parte immediatamente e il target resta invariato; la consegna sarà dichiarata solo titolo per titolo sulla base delle prove. Se una parte non supera i gate, viene segnalata come non completata: non si falsificano conteggi o test.

## Reporting obbligatorio
Ogni aggiornamento deve riportare: divisione, deliverable, commit/file, test effettivamente eseguiti e risultato, stato CI, test manuali mancanti, blocker, dipendenze, costi noti/ignoti e approvazioni richieste. Usare stati distinti: pianificato, in implementazione, prototipo, integrato, testato, release-ready, rilasciato. Non usare “completato” per un piano o un prototipo.

## Cronologia
- 30/12/2026: il fondatore approva l'impostazione parallela e chiede accelerazione massima, produzione effettiva immediata e completamento complessivo entro 28/02/2027.
- Questa direttiva aggiorna il target temporale precedente del 30/06/2027; non modifica i target di catalogo, il perimetro delle 33 divisioni o i gate di sicurezza e approvazione.

- 30/12/2026: il fondatore anticipa nuovamente la scadenza-obiettivo al **31/01/2027** e richiede lavoro concreto simultaneo su tutti i fronti, non concentrato su un singolo programma. La data del 28/02/2027 è superata e resta soltanto come decisione storica.


## Aggiornamento del 30 dicembre 2026 — scadenza anticipata al 7 gennaio 2027
La nuova scadenza-obiettivo complessiva è il **7 gennaio 2027**. Il board operativo assegna vertical slice entro il 4 gennaio, integrazione entro il 5 gennaio, feature freeze entro il 6 gennaio e decisione finale basata su evidenze il 7 gennaio. Tutte le 33 divisioni restano nel perimetro e devono avanzare in parallelo. La data non sostituisce i gate di sicurezza, QA, compliance, costi e approvazione; non costituisce garanzia di completamento.


## Accelerazione ulteriore — 30 dicembre 2026
Su richiesta del fondatore, l'intero lavoro pianificato tra il 30 dicembre e il 2 gennaio viene compresso nella giornata del 30 dicembre: inventario 33/33, ownership e dipendenze, blocker, contratti condivisi, test harness/pipeline, criteri di accettazione e gate economici/sicurezza. I checkpoint 31/12 e 02/01 sono soppressi come date future. Il 04/01 resta il target per i vertical slice, il 05/01 per integrazione/regressione, il 06/01 per feature freeze e il 07/01 per l'accettazione. La ripianificazione non equivale a completamento: ogni risultato richiede evidenza tecnica. Tutte le 33 divisioni restano in perimetro.
