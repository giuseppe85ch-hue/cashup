# CASHUP — Registro di riconciliazione e lacune storiche
**Data:** 15 dicembre 2026  
**Scopo:** evitare che i riepiloghi futuri dichiarino complete informazioni ancora incomplete.

## A. Lacune di contenuto storico
1. Elenco nominativo completo delle 56 opportunità originarie.
2. Elenco nominativo completo delle 44 opportunità successive.
3. Trascrizioni o note originali delle sessioni di brainstorming non presenti nei documenti attuali.
4. Specifiche musicali complete, comprese tutte le richieste relative a Music ID, ascolto, video, creazione musicale e diritti.
5. Elenco completo dei giochi, categorie, meccaniche e concept, con date e revisioni numeriche.
6. Dettaglio funzionale di CASHUP CONNECT.
7. Contenuto integrale della roadmap descritta come 172 righe.
8. Inventario completo di idee su profumi, prodotti quotidiani, moda, lusso, beauty, servizi e prodotti proprietari.
9. Elenco integrale delle richieste UI/UX e delle modifiche schermata per schermata.
10. Storico completo delle email: destinatario, data, testo, invio verificato, risposta, stato e prossima azione.

## B. Incongruenze da non risolvere inventando
- Conteggio moduli: in un riepilogo è indicata una roadmap di 26 prodotti/app, ma i nomi recuperati non rendono perfettamente riconciliabile il conteggio; mantenere i nomi e segnare il conteggio da verificare.
- Catalogo giochi: documenti precedenti riportano 10.000 concept, 600 categorie pianificate e quattro prototipi; decisione successiva del fondatore: 2.000.000 di concept/catalogo e 1.000 giochi completi al lancio. Sono obiettivi di date diverse e stati diversi.
- Conteggio giochi nel codice: README di main e cataloghi nei rami/PR possono non corrispondere. Verificare sempre branch e commit prima di comunicare il numero attuale.
- Agenti AI: 550 specifiche/ruoli non significano agenti attivi; 10.000 attivi è un obiettivo, 15 milioni è un obiettivo architetturale.
- Punti: il tetto storico di 100 punti/giorno è una proposta da riconciliare con la versione definitiva delle regole.
- Sicurezza: scheda tecnica del 19 novembre e verifiche successive hanno date e risultati diversi; non trasferire lo stato MFA di una data a un'altra.

## C. Regole di qualità
- Ogni voce deve avere una fonte o essere marcata “da confermare”.
- Distinguere “utente ha chiesto”, “utente ha approvato”, “assistente ha proposto”, “codice presente”, “test superato”, “rilasciato”.
- Non usare conteggi di concept come conteggi di prodotti funzionanti.
- Non usare candidature partner come contratti, né commissioni pendenti come denaro incassato.
- Non dire che un messaggio è stato inviato senza prova dell'invio.
- Non dichiarare una funzione operativa senza test e rilascio.
- Conservare sempre la decisione precedente quando una nuova decisione la modifica.

## D. Prossime attività di recupero documentale
1. Confrontare tutti i documenti `docs/` esistenti e linkarli nell'Archivio Maestro.
2. Recuperare dalle conversazioni storiche ulteriori dettagli per ciascuna lacuna, senza chiedere al fondatore di riscriverli se sono già recuperabili.
3. Per ogni nuovo dettaglio, aggiungere una voce datata al registro append-only.
4. Riconciliare i cataloghi giochi per ramo e commit, mantenendo separati concept, prototipi, giochi completi e giochi QA.
5. Riconciliare tutte le opportunità 56+44 e creare un indice nominativo.
6. Riconciliare partner, email, risposte, approvazioni, contratti e ricavi.
7. A ogni nuova sessione, aggiornare l'archivio e comunicare il commit.
