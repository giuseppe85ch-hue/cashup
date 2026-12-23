# CASHUP Trust & Safety — esercizio e attivazione

## Componenti presenti nel branch

- `ecosystem/report.html`: modulo per utenti autenticati.
- `ecosystem/moderation.html`: console operativa con controllo del ruolo.
- `supabase/functions/cashup-trust-review/index.ts`: API per consultazione e revisione.
- `supabase/migrations/20261220210000_cashup_trust_reports.sql`: schema, RLS, rate limit e audit.
- `supabase/tests/trust_reports_security_test.sql`: regressione PostgreSQL.
- `scripts/test-trust-reports.cjs`: controlli statici e sintassi.

## Modello di accesso

1. Un utente autenticato può inviare una segnalazione tramite la RPC invoker.
2. La tabella consente SELECT e INSERT soltanto secondo le policy RLS; il reporter può leggere i propri casi e inserire soltanto con `reporter_user_id = auth.uid()`.
3. Il limite di 10 segnalazioni per ora è applicato da un trigger, serializzato per utente, con funzione helper nello schema non esposto `private`.
4. L'utente non può aggiornare o cancellare segnalazioni o eventi di revisione.
5. La console non concede privilegi: mostra l'interfaccia soltanto se il JWT contiene `app_metadata.cashup_roles` con `trust_moderator`.
6. L'Edge Function verifica nuovamente il JWT con Auth e il ruolo server-side. Il client non riceve mai la service-role key.
7. Le decisioni sono eseguite da una RPC SECURITY INVOKER eseguibile soltanto da `service_role`; ogni transizione crea un evento di audit.
8. Le transizioni ammesse sono: received → triage/dismissed; triage → investigating/dismissed; investigating → actioned/dismissed; actioned/dismissed → closed.

## Procedura per autorizzare un moderatore

L'abilitazione deve essere effettuata da un amministratore autorizzato nel pannello Supabase Auth, aggiornando i soli `app_metadata` dell'account selezionato con:

```json
{
  "cashup_roles": ["trust_moderator"]
}
```

Non usare `user_metadata`: è modificabile dall'utente e non è una fonte attendibile per autorizzazioni. Dopo la modifica, revocare/aggiornare la sessione dell'operatore e far ri-autenticare l'account affinché il JWT contenga il claim aggiornato. Registrare esternamente chi ha approvato l'accesso e quando; la console non permette auto-promozioni.

## Attivazione controllata — non ancora eseguita

Prima di usare il servizio reale:

1. Eseguire la migration su un ambiente di staging e poi verificare le policy e i privilegi effettivi con gli advisor Supabase.
2. Eseguire `supabase/tests/trust_reports_security_test.sql` su PostgreSQL 16 con `ON_ERROR_STOP=1`.
3. Eseguire `npm run test:trust-reports` e l'intera CI.
4. Distribuire l'Edge Function `cashup-trust-review` e verificare CORS, JWT, ruolo moderatore e limiti di richiesta.
5. Abilitare il ruolo soltanto a operatori identificati e autorizzati.
6. Verificare cancellazione account, conservazione della cronologia e gestione delle richieste privacy.
7. Pubblicare le pagine soltanto dopo i test end-to-end con account utente e account moderatore distinti.

**Stato attuale:** implementazione nel branch di lavoro e PR #28. La migration non è applicata al database live; la Edge Function non è distribuita; nessun ruolo moderatore è stato assegnato; nessuna segnalazione reale è stata elaborata. Non presentare il sistema come operativo prima del completamento della procedura sopra.

## Limiti funzionali da mantenere espliciti

- La revisione non sospende automaticamente account o contenuti.
- Nessun allegato viene raccolto; non chiedere password, documenti o dati di pagamento nelle segnalazioni.
- Non esiste ancora un sistema di appello, SLA, turnazione, escalation o notifiche agli operatori.
- La lista API restituisce al massimo 100 casi per richiesta; serve una paginazione prima di un volume elevato.
- Le segnalazioni non costituiscono una verifica legale o una certificazione dell'identità.
