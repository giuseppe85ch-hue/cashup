# CASHUP — inventario completo della Library disponibile
**Data:** 24 dicembre 2026  
**Metodo:** `files__list` sulla Library, paginazione completata fino a `next_cursor=null`.  
**Risultato:** 102 file unici restituiti su due pagine. Questo è l'inventario della Library accessibile alla data di audit; non include repository GitHub, contenuti di account esterni o chat non indicizzate.

## 1. Conteggio per estensione
- ZIP: 15 file, 9 contenuti binari unici verificati con SHA-256; 6 copie sono duplicati byte-per-byte di altre copie.
- HTML: 7 file; `index(2).html` e `index(2)(1).html` sono identici byte-per-byte. Le altre versioni hanno contenuti differenti.
- APK: 4 APK debug, 3 contenuti binari unici; `app-debug.apk` e `cashup-steps-debug.apk` sono identici byte-per-byte.
- PNG: 32.
- JPEG: 36.
- PDF: 2.
- XLSX: 2 copie del workbook economico.
- TXT: 3, di cui le due istruzioni Android sono identiche byte-per-byte.
- JSON: 1 (`package.json`).
- Totale: 102 file.

## 2. ZIP — deduplicazione binaria verificata
15 file ZIP contengono 9 contenuti unici. Duplicati esatti:
- `CASHUP_mobile_supabase_v2.zip` e `CASHUP_mobile_supabase_v2(1).zip`.
- `CASHUP_piano_lancio_globale.zip` e `CASHUP_piano_lancio_globale(1).zip`.
- `CASHUP_backend_starter.zip` e `CASHUP_backend_starter(1).zip`.
- `CASHUP_v2_prototipo.zip` e `CASHUP_v2_prototipo(1).zip`.
- `CASHUP_mobile_v1.zip` e `CASHUP_mobile_v1(1).zip`.
- `CASHUP_web_prototype.zip` e `CASHUP_web_prototype(1).zip`.
I contenuti unici sono: piano lancio globale, mobile v1, backend starter, mobile Supabase v2, prototipo V2, web prototype, Android Project, Android Source, pacchetto completo avvio. I pacchetti sorgente sono stati aperti e analizzati nelle rispettive tranche; non sono prodotti release-ready.

## 3. APK — verifica binaria
- `CASHUP-Android-debug.apk`: 115.749.006 byte; SHA-256 `63666cdb15b04ec3b2d92d6ba6a486635a884d031815e2a1777f32491a9c51d5`.
- `cashup-steps-debug.apk`: 114.830.433 byte; SHA-256 `6ec0c85afa808abf82782f6b9a769d7a978df531881bb592958153332bd02d99`.
- `app-debug.apk`: 114.830.433 byte; SHA-256 identico a `cashup-steps-debug.apk`.
- `app-debug(1).apk`: 117.023.151 byte; SHA-256 `9081fdcbb35b9c3576a9d54d0403a0e5c5bb8bba34ebe0bd3c858f70309afb2c`.
Sono artefatti con nomi debug; il loro possesso o la dimensione non dimostrano firma di release, compatibilità, installazione, test o pubblicazione. Non sostituire la build attuale con questi APK senza confronto e QA.

## 4. HTML e mini-game storico
- `index.html`, `index(1).html`, `index(2).html`, `index(3).html`, `index(4).html` sono generazioni diverse della demo CASHUP.
- `index(2).html` e `index(2)(1).html` sono copie identiche.
- `index(3).html` e `index(4).html` integrano Supabase Auth/profilo in modo diverso; non sono la build PWA corrente e non dimostrano funzionalità reali di passi/pagamenti.
- `tap-rush.html` è un mini-game autonomo locale di 30 secondi, con bersaglio, punteggio e record in localStorage. Non contiene server, account, anti-cheat, sincronizzazione o premi; non risulta incluso nel catalogo release-verified e non va contato come gioco approvato.
- Le due istruzioni `ISTRUZIONI_CASHUP_ANDROID.txt` e `ISTRUZIONI_CASHUP_ANDROID(1).txt` sono identiche.
- `CASHUP_scheda_stato_tecnico_2026-11-19.txt` è una fotografia storica, non backup completo.

## 5. Asset grafici e altri documenti
- 32 PNG comprendono proposte di logo, icone, palette, banner e interfacce CASHUP/KIDS/Market/Deals. Sono concept/asset di brand: non sono automaticamente approvati come sistema finale né verificati per licenze/diritti.
- 36 JPEG hanno nomi numerici e non sono classificati come asset di progetto sulla sola base del nome. Non vengono importati nel repository finché non se ne verifica pertinenza e provenienza.
- `Guida_primo_passaggio_CASHUP.pdf` è stata letta: guida iniziale per creare il progetto Supabase, selezionare la regione europea e iniziare dal piano gratuito; specifica che la creazione del progetto non pubblica l'app né attiva Steps/premi.
- `INPS_CassettaPostale_07092026. (1).pdf` è documento amministrativo personale, non materiale tecnico CASHUP; escluso dal repository di progetto.
- Due file XLSX sono copie del piano economico storico; la simulazione è illustrativa e non approvazione di budget/ricavi.
- `package.json` è un manifesto Expo storico; non definisce da solo la build nativa attuale.

## 6. Limiti dell'inventario
- La lista copre i 102 elementi della Library visibili e paginati; non prova che ogni chat o fonte esterna sia presente nella Library.
- I 36 JPEG non sono stati classificati visivamente; nessun contenuto personale non pertinente è stato importato.
- I 32 PNG sono stati identificati come gruppo di asset grafici dal nome/indicizzazione, ma il confronto visivo completo e la scelta finale del brand restano aperti.
- Gli APK non sono stati installati o eseguiti in questo audit.
- I contenuti storici e i duplicati sono conservati; non è stata cancellata alcuna fonte.

## 7. Elenco file Library (102)
| File | MIME dichiarato | Byte | Data creazione |
|---|---|---:|---|
| index(2)(1).html | text/html | 7111 | 2026-12-09T00:48:32+00:00 |
| CASHUP_piano_lancio_globale(1).zip | application/zip | 4166 | 2026-12-09T00:48:32+00:00 |
| CASHUP_piano_economico(1).xlsx | application/vnd.openxmlformats-officedocument.spreadsheetml.sheet | 7711 | 2026-12-09T00:48:32+00:00 |
| CASHUP_mobile_v1(1).zip | application/zip | 4660 | 2026-12-09T00:48:32+00:00 |
| CASHUP_backend_starter(1).zip | application/zip | 3409 | 2026-12-09T00:48:32+00:00 |
| CASHUP_mobile_supabase_v2(1).zip | application/zip | 7597 | 2026-12-09T00:48:32+00:00 |
| CASHUP_v2_prototipo(1).zip | application/zip | 4957 | 2026-12-09T00:48:32+00:00 |
| CASHUP_web_prototype(1).zip | application/zip | 4625 | 2026-12-09T00:48:31+00:00 |
| Banner futuristico CashUp nello spazio.png | image/png | 2682199 | 2026-11-22T17:14:38.756187+00:00 |
| Ecosistema CASHUP tra Stelle e Neon.png | image/png | 2757064 | 2026-11-22T17:13:11.138809+00:00 |
| Griglia futuristica CASHUP nello spazio.png | image/png | 2813387 | 2026-11-22T17:10:22.400659+00:00 |
| CASHUP Kids: Il Movimento Premia.png | image/png | 2660715 | 2026-11-22T17:10:20.363130+00:00 |
| Icona Neon KIDS: Avventura Spaziale.png | image/png | 2637001 | 2026-11-22T17:08:23.376681+00:00 |
| Emblema neon KIDS: avventura spaziale fantastica.png | image/png | 2590364 | 2026-11-22T17:08:21.577251+00:00 |
| CASHUP: Il movimento premia(1).png | image/png | 2481804 | 2026-11-22T17:05:04.774077+00:00 |
| CashUp: Il movimento premia.png | image/png | 2301415 | 2026-11-22T17:05:03.318749+00:00 |
| Emblema Market Oro e Neon.png | image/png | 2167872 | 2026-11-22T17:02:09.183945+00:00 |
| Emblema Market Futuristico Oro e Verde.png | image/png | 2064041 | 2026-11-22T17:01:00.124392+00:00 |
| Dashboard tecnologico di lusso CASHUP.png | image/png | 1987441 | 2026-11-22T16:55:53.801300+00:00 |
| Interfaccia futuristica CASHUP premium, icone 3D e neon.png | image/png | 2051711 | 2026-11-22T16:53:42.256563+00:00 |
| Interfaccia Neon CASHUP Premium.png | image/png | 1993653 | 2026-11-22T16:48:23.882778+00:00 |
| Offerte lampo CashUp Deals.png | image/png | 1835625 | 2026-11-22T16:45:23.794483+00:00 |
| CashUp Deals: Offerte Lampo Neon.png | image/png | 1990281 | 2026-11-22T16:45:22.417828+00:00 |
| Presentazione Brand CASHUP,Moda Neon e Oro.png | image/png | 2424661 | 2026-11-22T16:43:34.279110+00:00 |
| Presentazione del brand CASHUP,Moda.png | image/png | 2437706 | 2026-11-22T16:43:32.728681+00:00 |
| Identità Cashup: Ecosistema Premium Regali.png | image/png | 2378020 | 2026-11-22T16:43:31.164111+00:00 |
| Brand identity CASHUP: ecosistema neon vele con oro.png | image/png | 1933225 | 2026-11-22T16:40:47.063234+00:00 |
| CASHUP: Ecosistema digitale globale.png | image/png | 1879574 | 2026-11-22T16:38:25.096667+00:00 |
| 72709.jpg | image/jpeg | 135774 | 2026-11-22T14:24:30+00:00 |
| INPS_CassettaPostale_07092026. (1).pdf | application/pdf | 98834 | 2026-11-22T14:21:14+00:00 |
| 72708(1).jpg | image/jpeg | 93789 | 2026-11-22T14:08:28+00:00 |
| 72708.jpg | image/jpeg | 93789 | 2026-11-22T14:08:19+00:00 |
| app-debug(1).apk | non dichiarato | 117023151 | 2026-11-20T00:02:59.389631+00:00 |
| CASHUP-Android-debug.apk | application/octet-stream | 115749006 | 2026-11-19T19:55:15+00:00 |
| cashup-steps-debug.apk | non dichiarato | 114830433 | 2026-11-19T13:38:43.502513+00:00 |
| app-debug.apk | application/octet-stream | 114830433 | 2026-11-19T13:23:00+00:00 |
| CASHUP_scheda_stato_tecnico_2026-11-19.txt | text/plain | 3708 | 2026-11-19T02:35:49.334941+00:00 |
| 72111(1).jpg | image/jpeg | 73340 | 2026-11-18T22:46:37+00:00 |
| 72112.jpg | image/jpeg | 134076 | 2026-11-18T22:46:37+00:00 |
| 72113.jpg | image/jpeg | 126528 | 2026-11-18T22:46:37+00:00 |
| 72111.jpg | image/jpeg | 73340 | 2026-11-18T22:44:54+00:00 |
| 72110.jpg | image/jpeg | 125173 | 2026-11-18T22:43:59+00:00 |
| 72109.jpg | image/jpeg | 96932 | 2026-11-18T22:42:55+00:00 |
| 72108.jpg | image/jpeg | 107420 | 2026-11-18T22:41:51+00:00 |
| 72107.jpg | image/jpeg | 86835 | 2026-11-18T22:40:32+00:00 |
| 72106.jpg | image/jpeg | 140993 | 2026-11-18T22:35:33+00:00 |
| 72105.jpg | image/jpeg | 88661 | 2026-11-18T22:34:15+00:00 |
| 72103(1).jpg | image/jpeg | 93781 | 2026-11-18T22:31:31+00:00 |
| 72102(1).jpg | image/jpeg | 134740 | 2026-11-18T22:31:31+00:00 |
| 72104(1).jpg | image/jpeg | 84658 | 2026-11-18T22:31:31+00:00 |
| 72103.jpg | image/jpeg | 93781 | 2026-11-18T22:31:21+00:00 |
| 72104.jpg | image/jpeg | 84658 | 2026-11-18T22:31:21+00:00 |
| 72102.jpg | image/jpeg | 134740 | 2026-11-18T22:20:23+00:00 |
| 72101.jpg | image/jpeg | 93417 | 2026-11-18T22:19:37+00:00 |
| Icona “C” verde e freccia dorata.png | image/png | 1971916 | 2026-11-18T19:13:47.575795+00:00 |
| Emblema C verde e oro in ascesa.png | image/png | 1769779 | 2026-11-18T19:13:00.513926+00:00 |
| Confronto icone 3D e minimal dai toni verde e oro.png | image/png | 1735649 | 2026-11-18T19:11:12.134779+00:00 |
| Icon finanziaria con C e freccia dorata in crescita.png | image/png | 1859492 | 2026-11-18T19:10:33.528598+00:00 |
| Logo C smeraldo con freccia dorata.png | image/png | 2015397 | 2026-11-18T17:07:10.316311+00:00 |
| Emblema C con corona dorata e globo luminoso.png | image/png | 2150133 | 2026-11-18T17:06:17.767110+00:00 |
| Emblema CashUp con Corona Dorata.png | image/png | 2221502 | 2026-11-18T17:04:54.189541+00:00 |
| Emblema CashUp: crescita dorata nello spazio.png | image/png | 2377967 | 2026-11-18T17:02:43.141836+00:00 |
| Collage Neon Verde di Icone CASHUP.png | image/png | 2387822 | 2026-11-18T16:29:10.012676+00:00 |
| Icone CASHUP: lusso neon e crescita.png | image/png | 1958750 | 2026-11-18T16:28:23.424096+00:00 |
| Icone CASHUP Neon e Oro.png | image/png | 2442408 | 2026-11-18T16:28:06.959733+00:00 |
| tap-rush.html | text/html | 4569 | 2026-11-18T15:32:14.282623+00:00 |
| Logo promozionale CashUp: premi e cashback.png | image/png | 1608112 | 2026-11-18T02:39:29.123762+00:00 |
| CASHUP_Android_Project.zip | application/zip | 7477 | 2026-11-18T01:36:04+00:00 |
| package.json | application/json | 386 | 2026-11-18T01:17:11+00:00 |
| ISTRUZIONI_CASHUP_ANDROID(1).txt | text/plain | 794 | 2026-11-18T01:07:00.957628+00:00 |
| ISTRUZIONI_CASHUP_ANDROID.txt | text/plain | 794 | 2026-11-18T01:06:56.664700+00:00 |
| CASHUP_Android_Source.zip | application/zip | 6429 | 2026-11-18T01:06:54.172752+00:00 |
| index(4).html | text/html | 13398 | 2026-11-17T23:11:44.689919+00:00 |
| index(3).html | text/html | 11480 | 2026-11-17T21:40:28.974753+00:00 |
| index(2).html | text/html | 7111 | 2026-11-17T20:41:33.420527+00:00 |
| 71760.jpg | image/jpeg | 58568 | 2026-11-17T16:13:09+00:00 |
| 71749.jpg | image/jpeg | 93377 | 2026-11-17T15:38:51+00:00 |
| 71748.jpg | image/jpeg | 84064 | 2026-11-17T15:37:43+00:00 |
| 71747.jpg | image/jpeg | 60369 | 2026-11-17T15:37:02+00:00 |
| 71746.jpg | image/jpeg | 68735 | 2026-11-17T15:35:53+00:00 |
| 71745.jpg | image/jpeg | 70416 | 2026-11-17T15:33:24+00:00 |
| 71744.jpg | image/jpeg | 134692 | 2026-11-17T15:27:11+00:00 |
| 71743.jpg | image/jpeg | 116850 | 2026-11-17T15:24:03+00:00 |
| 71742.jpg | image/jpeg | 86501 | 2026-11-17T15:20:54+00:00 |
| 71741.jpg | image/jpeg | 88277 | 2026-11-17T15:19:15+00:00 |
| 71740.jpg | image/jpeg | 105457 | 2026-11-17T15:18:24+00:00 |
| 71739.jpg | image/jpeg | 148797 | 2026-11-17T15:16:43+00:00 |
| 71738.jpg | image/jpeg | 72874 | 2026-11-17T15:15:07+00:00 |
| 71737.jpg | image/jpeg | 93840 | 2026-11-17T15:12:54+00:00 |
| 71736.jpg | image/jpeg | 138544 | 2026-11-17T15:08:06+00:00 |
| 71735.jpg | image/jpeg | 95628 | 2026-11-17T15:05:22+00:00 |
| CASHUP_piano_lancio_globale.zip | application/zip | 4166 | 2026-11-17T14:58:09.558073+00:00 |
| CASHUP_pacchetto_completo_avvio.zip | application/zip | 4696 | 2026-11-17T14:45:13.117680+00:00 |
| Guida_primo_passaggio_CASHUP.pdf | application/pdf | 28018 | 2026-11-17T14:42:42.098311+00:00 |
| CASHUP_mobile_supabase_v2.zip | application/zip | 7597 | 2026-11-17T14:41:38.603284+00:00 |
| CASHUP_backend_starter.zip | application/zip | 3409 | 2026-11-17T14:39:02.268326+00:00 |
| CASHUP_piano_economico.xlsx | non dichiarato | 7711 | 2026-11-17T14:37:34.200553+00:00 |
| CASHUP_mobile_v1.zip | application/zip | 4660 | 2026-11-17T14:34:19.311577+00:00 |
| index(1).html | text/html | 11484 | 2026-11-17T14:33:09.173539+00:00 |
| CASHUP_v2_prototipo.zip | application/zip | 4957 | 2026-11-17T14:33:07.702467+00:00 |
| index.html | text/html | 11460 | 2026-11-17T14:29:13.108197+00:00 |
| CASHUP_web_prototype.zip | application/zip | 4625 | 2026-11-17T14:29:11.309205+00:00 |


## Aggiornamento di copertura Library
L'audit di prosecuzione `CASHUP_CONTINUATION_AUDIT_2026-12-24_1934.md` distingue 102 elementi totali della Library da 53 artefatti CASHUP rilevanti: 45 identificati da nome e 8 con nomi generici ma contenuto CASHUP. La lista completa dei 102 include anche file personali/amministrativi e immagini JPEG non attribuite; questi restano fuori dal repository CASHUP. Il presente inventario è un elenco metadata, non una certificazione che tutti i 102 contenuti siano stati letti integralmente.
