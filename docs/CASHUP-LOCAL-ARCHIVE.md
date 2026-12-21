# CASHUP — Archivio locale multi-settore

## Funzioni
- Pagina: `ecosystem/archive.html`.
- Esporta un unico JSON dei workspace locali presenti nel browser corrente.
- Importa soltanto il formato `cashup-content-archive` versione 1.
- Controlla che ogni settore esista nel catalogo corrente, che gli ID siano univoci e che titolo, descrizione, stato e numero di record rispettino i limiti.
- Mostra un'anteprima prima di modificare i dati.
- Ripristina con merge non distruttivo: gli ID già presenti vengono mantenuti, si aggiungono soltanto i record mancanti.
- In caso di errore di scrittura tenta il rollback delle chiavi locali già modificate.

## Limiti
- Backup esclusivamente locale: non comprende record cloud, profili, credenziali, pagamenti, allegati o file esterni.
- Non sincronizza dispositivi e non sostituisce un backup server-side.
- Limite file importato: 5 MB; limite archivio: 200 settori, 10.000 record per settore e 20.000 record totali.
- Il file esportato può contenere informazioni personali scritte nelle bozze: conservarlo in modo sicuro.

## Uso
1. Aprire Ecosistema → Archivio oppure il collegamento Archivio backup nel workspace.
2. Selezionare Crea e scarica backup JSON per salvare una copia.
3. Per ripristinare, selezionare il file, eseguire Verifica e mostra anteprima e controllare il numero di nuovi elementi e duplicati.
4. Confermare soltanto se l'anteprima è corretta.

## Test
- `npm run test:content-archive` verifica esportazione, validazione rigorosa, preview, merge non distruttivo, gestione duplicati e rollback.
- Il test è inserito nel workflow `CASHUP cross-platform checks`.
- I controlli statici e l'esecuzione delle funzioni di archivio sono stati verificati sul codice del branch. La CI GitHub per l'ultimo commit è ancora in coda/in attesa.