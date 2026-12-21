# CASHUP — Sicurezza, privacy e continuità operativa

Aggiornato: 22 dicembre 2026. Stato: standard operativo interno e prototipo locale; non è una certificazione né prova di controlli tecnici implementati.

## Regola decisionale
Una checklist non prova che un controllo tecnico esista. Modifiche agli accessi, deploy, pagamenti, acquisti, collegamenti provider, divulgazioni esterne e attivazione degli agenti richiedono approvazione esplicita separata del fondatore.

## Identità e accessi
- Account nominativi e MFA per ogni account privilegiato; vietate credenziali amministrative condivise.
- Privilegio minimo, ambienti sviluppo/test/produzione separati e revoca tempestiva degli accessi.
- Segreti solo in un secret manager approvato o nello store protetto dei segreti CI; mai nel repository, nei bundle client o nel desk locale.
- Registrare responsabile, finalità, ambito, data revisione e prova revoca senza memorizzare password, token o chiavi private.

## Sviluppo e rilascio sicuri
- Revisionare dipendenze e lockfile; dare priorità a vulnerabilità critiche e sfruttate attivamente.
- Richiedere code review e test automatici per modifiche rilevanti.
- Validare autenticazione, autorizzazione, RLS, limiti input, rate limit, firme webhook e idempotenza prima dell'attivazione.
- Credenziali test e produzione separate. Nessuna migration o Edge Function in produzione senza piano approvato, backup e rollback.
- Registrare commit, test, revisore, approvazione, esito deploy e riferimento rollback.

## Backup e ripristino
- Definire dati inclusi, responsabile, frequenza, retention, cifratura, ubicazione e obiettivi di ripristino.
- Backup reali cifrati in transito e a riposo, con accesso ristretto. Un export JSON del browser non è un backup disaster-recovery protetto.
- Provare il ripristino in ambiente isolato, verificando conteggi e integrità; registrare esito e data.
- Mai sovrascrivere dati di produzione durante una prova; revisione aggiuntiva per recuperi distruttivi.

## Gestione incidenti
1. Registrare l'evento sospetto senza copiare segreti o dati personali non necessari.
2. Contenere in sicurezza: revocare credenziali esposte e isolare il servizio solo se autorizzati.
3. Preservare log e timestamp senza alterare le evidenze.
4. Valutare ambito, dati/utenti coinvolti, giurisdizioni e obblighi contrattuali.
5. Richiedere valutazione legale/privacy e determinare le notifiche previste dalla normativa.
6. Ripristinare da stato pulito verificato, ruotare i segreti coinvolti e documentare le lezioni apprese.

Il desk è un registro manuale: non rileva, contiene o notifica incidenti.

## Privacy e governance dati
- Mappare categorie, finalità, base giuridica, retention e accessi prima della raccolta.
- Minimizzare i dati; non vendere dati personali; separare finalità analytics, advertising e premi.
- Gestire consenso ove richiesto e procedure documentate per accesso, rettifica, esportazione e cancellazione.
- Verificare responsabili esterni, trasferimenti internazionali, cookie/SDK, minori, geolocalizzazione e profilazione prima del lancio in ogni mercato.

## Governance agenti AI
- Stato predefinito inattivo. Un profilo progettato non equivale a un agente attivo.
- Nessun modello, tool, credenziale, account esterno, budget, schedulazione o permesso produzione senza approvazione individuale e delimitata.
- Allowlist strumenti, privilegio minimo, sandbox, limiti di utilizzo/spesa, audit log, revisione umana e kill switch.
- Vietato agli agenti cambiare permessi, firmare contratti, acquistare, trasferire denaro, pubblicare campagne o distribuire codice in produzione autonomamente.

## Gate di continuità e lancio
- Documentare servizi critici, responsabili, dipendenze, contatti di recupero e fallback manuali.
- Provare restore e rollback; verificare supporto e percorsi di escalation.
- Completare revisioni sicurezza/privacy/legali, test sandbox pagamenti e antifrode prima di checkout o premi monetari.
- Ogni rischio aperto deve avere severità, responsabile, mitigazione e scadenza. Nessun gate va chiuso senza evidenze.

## Prototipo
Il file ecosystem/security-continuity-desk.html è un registro locale manuale per accessi, incidenti, prove backup/restore e decisioni. Usa il browser corrente, esporta/importa JSON versionato, salta ID duplicati e non sovrascrive record esistenti. Non è IAM, SIEM, sistema backup, secret manager o strumento di certificazione legale.

Contratto: ecosystem/security-continuity-contract.json.
