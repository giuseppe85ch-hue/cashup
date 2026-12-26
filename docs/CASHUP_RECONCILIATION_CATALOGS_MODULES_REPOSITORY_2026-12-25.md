# CASHUP — addendum di riconciliazione cataloghi, moduli e snapshot repository
**Data:** 25 dicembre 2026  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Head osservato prima del presente addendum:** `99be351627bc3363b95d14527831c8e966af079f`

## 1. Nuova fotografia del repository
La Git Trees API ricorsiva ha restituito **662 entry**, `truncated=false`. La fotografia include file e directory; non è equivalente al numero di blob né a una lettura contenutistica.
La PR #32 è rimasta OPEN, DRAFT, NOT MERGED, mergeable=true; al controllo il suo head coincideva con il branch, con 2.250 commit e 573 file modificati. La base main era `6da2bb95e02e9672db23509475d2f611666fe3d2`.
Gli inventari del 24/12 registrano 644/645 entry e 604/605 blob, quindi sono snapshot storici superati dal tree corrente. Devono essere rigenerati e non citati come conteggio corrente.

## 2. CI sul nuovo head osservato
Workflow pull_request sul commit `99be351627bc3363b95d14527831c8e966af079f`:
- Product workspace checks: SUCCESS (run 51692766565).
- Dependency security verification: SUCCESS (run 51692766494).
- Native app validation: IN_PROGRESS (run 51692766490). Il job expo-check è SUCCESS e include validazione catalogo giochi, sintassi config plugin Steps, test diagnostica/anti-doppio conteggio, sintassi mini-game e cloud progress module, compatibilità Expo e Expo Doctor. Il job android-release è ancora IN_PROGRESS prima della generazione progetto/build APK.
- Cross-platform checks: PENDING (run 51692766491); nessun job disponibile al momento della lettura.
La CI non è globalmente verde. Ricontrollare le run: gli stati sono dinamici.

## 3. Riconciliazione quantitativa giochi — fonte decisionale specifica
Riletto `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md`:
- Target catalogo principale: **oltre 25.000.000** giochi distinti e completi; 25 milioni esatti non sono il target finale.
- Target mini-giochi: **20.000**, in sezione separata e non conteggiati nel catalogo principale.
- Nessuna soglia numerica primaria recuperata per il numero di giochi principali completi obbligatori al lancio.
- Le cifre storiche 1,5M, 2M, 10M, 25M, 60M e le varie soglie mini-game (incluso 6,5M) restano storia, non tutte contemporaneamente vigenti.
- Il registry e i conteggi di concept/prototipi non costituiscono giochi finiti. Ogni gioco deve avere build indipendente, giocabilità, originalità/IP, QA, sicurezza, accessibilità e prova di release.
Questa fonte decisionale specifica prevale sulle sintesi generiche precedenti quando descrive i requisiti quantitativi.

## 4. Riconciliazione moduli — fonti macchina
Riletti `ecosystem/modules.json`, `ecosystem/module-specifications.json` e `docs/CASHUP_MODULE_SPECIFICATION_AND_WORKSPACE_AUDIT_2026-12-24.md`:
- 84 moduli registrati, 84 ID unici.
- Registro: 1 active, 10 beta, 73 planned.
- Specifiche: 84 record unici; readiness 1 active, 2 beta, 81 planned.
- Tracciabilità economica: 84 mapping unici.
- Otto moduli hanno status beta nel registry ma readiness planned nelle specifiche: discrepanza semantica da riconciliare, non da risolvere sovrascrivendo i dati senza audit.
- Il precedente numero 76 moduli del registro storico 20/12 è superato dalla fonte del 24/12.
Il fatto che un modulo sia beta nel registro non prova che sia completo o rilasciato.

## 5. Riconciliazione Library
Riletto `docs/CASHUP_LIBRARY_INVENTORY_2026-12-24.md`: inventario ricorsivo di 102 file unici; 53 artefatti CASHUP riconoscibili, con copie e varianti mantenute distinte. Gli APK elencati sono artefatti debug e non prove di release certificata. Gli HTML sono generazioni differenti; ZIP sorgente/prototipi devono essere confrontati prima di ogni sostituzione.
La ricerca semantica recente ha restituito 102 elementi e nessun cursore residuo. Resta necessario esame del contenuto dei 53 artefatti CASHUP, inclusi APK/ZIP/XLSX/PDF e immagini; il semplice inventario non equivale a tale esame.

## 6. Nuovi gap espliciti da mantenere aperti
1. Rigenerare inventario repository completo a partire dal tree 662 entry e aggiornare blob/file/directory, hash e dimensioni.
2. Revisionare il contenuto dei 573 file PR, non soltanto il loro elenco; mantenere review per area e rischi.
3. Risolvere gli otto disallineamenti registry beta vs specification planned con provenienza e test, preservando entrambi i valori originali.
4. Aggiornare le mappe di moduli e readiness in base a test/route/API effettivamente funzionanti.
5. Esaminare i 53 artefatti CASHUP Library; confrontare ZIP/APK e generazioni HTML, non eliminare duplicati.
6. Attendere esito finale Android e cross-platform sul nuovo head; conservare run URL, artifact e test report.
7. Mantenere 20.000 mini-giochi come obiettivo vigente separato; non riproporre 6,5M come decisione corrente.
8. Non convertire conteggi di catalogo, moduli, partner o opportunità in dichiarazioni di completamento.

## 7. Sicurezza delle operazioni
Nessun merge, deploy, migrazione live, provider, spesa o contratto eseguito. Restano valide le approvazioni e i limiti già registrati. Questo addendum è una riconciliazione documentale verificata, non certificazione di completezza.
