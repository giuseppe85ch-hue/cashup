# CASHUP — nuova ricognizione metadata della Library
Data: 25 dicembre 2026  
Fonte: Library ChatGPT, elenco ricorsivo `files__list`, `next_cursor=null`.

## Conteggio verificato
La Library restituisce nuovamente **102 elementi** in una sola risposta completa, senza warning e senza cursore successivo. Conteggio per MIME:
- JPEG: 36
- PNG: 32
- ZIP: 15
- HTML: 7
- TXT: 3
- PDF: 2
- APK / octet-stream: 2 (più un APK senza MIME dichiarato)
- XLSX: 1 (più una copia senza MIME dichiarato)
- JSON: 1
- Totale: 102.

Nota: il precedente inventario del 24/12 riporta quattro APK e due XLSX; il listing corrente classifica due APK con MIME esplicito, un APK senza MIME e una quarta voce? L'elenco completo contiene `app-debug(1).apk`, `app-debug.apk`, `CASHUP-Android-debug.apk`, `cashup-steps-debug.apk`: quindi 4 APK totali. Analogamente i due XLSX sono `CASHUP_piano_economico.xlsx` e `CASHUP_piano_economico(1).xlsx`, uno senza MIME dichiarato. Le categorie sono conteggiate per estensione/contenuto riconoscibile, non solo MIME.

## Pertinenza nominale e cautela
- 45 file hanno nel nome CASHUP/CashUp.
- Gli altri 57 includono immagini JPEG numeriche, asset grafici senza CASHUP nel nome, prototipi HTML generici, APK con nomi generici e documenti non di progetto.
- 21 nomi contengono suffissi di variante `(1)`/simili; il suffisso da solo non prova duplicazione binaria.
- La ricerca semantica mirata ha restituito 93 risultati rilevanti/affini, con ripetizioni dello stesso file fra query; non equivale a 93 file distinti né a lettura integrale.
- L'inventario storico documenta 53 artefatti CASHUP pertinenti (45 per nome + 8 generici identificati in una precedente analisi). Questa ripartizione è una classificazione storica da riconciliare sui contenuti, non viene qui dichiarata nuovamente verificata per tutti gli otto file generici.

## Materiali da non incorporare automaticamente
La Library contiene immagini numeriche non classificate, APK debug, versioni duplicate/alternative, vecchie demo HTML e documenti amministrativi personali estranei a CASHUP. Non importare nel repository, non cancellare e non sovrascrivere questi materiali senza classificazione e verifica. I documenti personali non pertinenti restano esclusi dal repository CASHUP.

## Limiti
Questa ricognizione aggiorna il conteggio e i metadati dell'intera Library, ma non costituisce lettura integrale di tutti i 102 file. Restano da verificare contenuto, provenienza, duplicati binari e pertinenza dei file non classificati; i vecchi ZIP/APK non sono automaticamente build o release valide. Nessun file Library è stato modificato o eliminato.
