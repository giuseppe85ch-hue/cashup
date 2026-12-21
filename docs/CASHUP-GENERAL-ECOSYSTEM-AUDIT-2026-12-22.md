# CASHUP — Audit generale dell'ecosistema
**Data:** 22 dicembre 2026  
**Ramo esaminato:** `feature/cashup-200k-games-200-launch`  
**Commit esaminato dopo le correzioni:** `ca70e7d4c8319271fa3aa6d0b4719e8cd0f5cc94`  
**PR:** #28 — draft, non unita, mergeability non disponibile/false.

## Esito sintetico
L'audit ha coperto il ramo GitHub, i workflow Actions, l'inventario Supabase live, RLS, RPC di ricompensa, Edge Function webhook, catalogo giochi, registri dei moduli e i gate di rilascio. Sono state corrette tre cause di fallimento nei test del ramo. Non è stato eseguito alcun merge, deploy, aggiornamento dello schema di produzione, attivazione di provider o movimento di denaro.

## Correzioni apportate nel ramo
1. **Validatore opportunità frontier:** i campi `monetization` e `geography` accettano ora valori enumerati brevi ma non vuoti (ad esempio `subscription` e `global`); i campi descrittivi mantengono il controllo di contenuto. Prima il controllo `length > 12` respingeva valori validi.
2. **Test import cloud Business Operations:** aggiunti mock `auth.uid()` e relativi grant al fixture PostgreSQL. Il test applicava policy RLS che chiamano `auth.uid()`, ma non definiva la funzione di test.
3. **Test PostgreSQL ordini/checkout:** corretta la delimitazione dollar-quoted della funzione di test del carrello scaduto (`as $` / `$;` → `as $$` / `$$;`), che impediva il parsing SQL.

Queste modifiche sono state committate nel branch. La nuova esecuzione CI sul commit correttivo non era ancora visibile al momento dell'audit: le correzioni non sono quindi dichiarate verificate da CI.

## Backend Supabase live
- Inventario: **19 tabelle nello schema public; RLS attivo su 19/19**.
- Migrazioni registrate in produzione: **16**. Le migrazioni commerce/financial più recenti presenti nel branch non sono state applicate alla produzione.
- Edge Functions live: **4**.
- Gli advisor riportano:
  - protezione password compromesse disattivata;
  - tre RPC `SECURITY DEFINER` eseguibili da `authenticated`;
  - 13 indici segnalati come non usati (informazione, non prova che siano inutili).
- Le tre RPC esaminate verificano `auth.uid()` e filtrano le righe per il proprietario. La RPC di visita non attribuisce punti; le RPC di claim richiedono un evento/verifica già marcato `verified`, bloccano la riga e registrano il claim. `anon` non ha EXECUTE. La modalità privilegiata appare necessaria per scrivere nel ledger con i grant client limitati; il warning va quindi trattato come hardening da riesaminare, non corretto revocando alla cieca le funzioni che l'app può usare.
- `cashup-ad-reward-verify` è live con `verify_jwt=false`. Il codice usa HMAC-SHA256 e confronto a tempo costante; la chiave mancante fa fallire la verifica con 503 e la coppia provider/event ID è univoca, rendendo idempotente il replay dello stesso evento. Questo schema è compatibile con webhook server-to-server firmati, ma richiede segreto configurato e custodito, test di firma/replay e un provider approvato. Non è prova di integrazione pubblicitaria live.
- Non è stato modificato il database live durante l'audit.

## CI, build e pubblicazione
- Sul commit precedente all'ultima correzione, la suite ha segnalato tre job/step falliti: validazione frontier, test import Business Operations e test PostgreSQL ordini/checkout. Le cause note sono state corrette come sopra.
- Sullo stesso ciclo, il controllo Expo/compatibilità nativa è passato; la build Android era ancora in corso e la validazione iOS era in coda. Non equivalgono a una release installabile collaudata su dispositivi fisici.
- Il branch GitHub non ha protezione branch/required status checks attivi secondo l'endpoint GitHub consultato. La PR #28 resta draft e non unita.
- Il workflow cross-platform contiene molti controlli sequenziali: una prima failure fa saltare i successivi step dello stesso job. È opportuno suddividerli in job indipendenti/matrice per rendere i risultati più leggibili, senza indebolire i gate.

## Prodotto e stato effettivo
- Il registro contiene 76 moduli dichiarati nel test di coerenza; molti restano `planned`.
- Il catalogo giochi include concetti e prototipi, non milioni di giochi completi. I target di 25 milioni di giochi principali, 20 milioni pronti al lancio e 6,5 milioni di mini-giochi sono obiettivi, non risultati attuali.
- Il contapassi deve ancora superare test fisici di falsi positivi, precisione, background, reboot e gestione batteria sui dispositivi reali. I punti e i premi monetari non devono essere abilitati prima.
- Desk commerciali, advertising, affiliate, sponsor, media kit, fiscalità e strumenti amministrativi sono in larga parte registri/prototipi locali o contratti di progetto; non costituiscono sincronizzazione cloud, contratti, fatture, incassi, attribuzione o campagne operative.
- Nessun provider di pagamento, wallet con denaro, payout o cashback finanziato da CASHUP risulta attivo. I premi partner devono restare subordinati a fondi verificati e controlli antifrode.
- iOS non dispone ancora di una build IPA/TestFlight/App Store verificata.

## Interventi necessari prima del rilascio
1. Abilitare la protezione password compromesse in Supabase Auth e verificare il flusso di registrazione/reset.
2. Riesaminare le tre RPC privilegiate con test di grant, ownership e abuso; mantenere solo il minimo privilegio necessario e documentare il motivo di ogni `SECURITY DEFINER`.
3. Verificare in modo controllato la presenza/rotazione del segreto HMAC e aggiungere test end-to-end con provider sandbox prima di accettare eventi reali.
4. Rendere obbligatori CI verdi e revisione prima del merge mediante branch ruleset/protezione; dividere i test in job indipendenti.
5. Ottenere esito verde della nuova CI, build APK completa, installazione/emulatore e test fisici Android; preparare e collaudare la build iOS separatamente.
6. Completare test del contapassi e antifrode, inclusi replay, idempotenza, hold, storni, contestazioni e finanziamento partner.
7. Applicare le migrazioni branch-only solo dopo test PostgreSQL completi, revisione RLS, backup e approvazione esplicita.
8. Prima di attivare pagamenti, pubblicità, affiliazioni o campagne: accordi, verifiche legali/fiscali, disclosure, privacy/consenso, riconciliazione e test sandbox.
9. Non eliminare automaticamente i 13 indici non usati: misurare workload e piani query prima di qualsiasi rimozione.

## Limiti dell'audit
L'audit è una verifica tecnica del branch e del progetto Supabase collegato, non una certificazione di sicurezza, un penetration test, una revisione legale/fiscale o un collaudo di tutti i dispositivi/mercati. I warning e i gate aperti sopra non sono stati nascosti né marcati come risolti senza prova.


## Secondo ciclo di audit — webhook premi pubblicitari
- Confrontato il codice Edge Function presente su Supabase live con quello del branch: la versione live non controlla `x-cashup-timestamp` e non applica la finestra anti-replay di 5 minuti che il branch già richiedeva.
- La versione live è attiva con `verify_jwt=false`; questa scelta è compatibile con callback server-to-server solo se l'autenticazione HMAC è robusta e configurata. Non sono stati verificati i secret di produzione perché non sono leggibili tramite gli strumenti disponibili.
- Rafforzato nel branch `supabase/functions/cashup-ad-reward-verify/index.ts`: timestamp firmato e finestra di 300 secondi, payload massimo 16 KiB, JSON/object validation, UUID canonico, header CORS per timestamp, cache disabilitata e distinzione tra errori di input (4xx) e persistenza (500). Duplicati provider/event restano idempotenti.
- Aggiornato `scripts/test-ad-reward-webhook.cjs` per verificare anche dimensione massima, no-store e distinzione degli errori.
- Non deployato su Supabase live: prima occorre confermare il protocollo di firma del provider e configurare/ruotare il secret in modo sicuro, poi eseguire un test sandbox end-to-end. Nessuna campagna o provider risulta attivato.

## Limiti di accesso e azioni non eseguibili automaticamente
- Supabase Auth non espone, tra le azioni disponibili, un comando per modificare la protezione password compromesse; resta da attivare dalle impostazioni Auth e verificare con test registrazione/reset.
- Il collegamento GitHub consente lettura di ruleset ma non accesso amministrativo alla branch protection; i ruleset API leggibili risultano vuoti. Non è stato possibile imporre required checks o review obbligatoria.
- I workflow Actions più recenti risultano `pending` ma l'endpoint jobs restituisce zero job; non è una prova di test superati né un errore applicativo diagnosticabile dai log disponibili.
