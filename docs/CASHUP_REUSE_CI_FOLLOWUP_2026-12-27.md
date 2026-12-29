# CASHUP — follow-up CI riuso 27/12/2026
- Il workflow product-workspaces ora include shared/** sia nei path filter pull_request sia nei push su integration/**, così modifiche future ai componenti comuni richiedono la suite dei workspace.
- Verificati i run push associati allo snapshot precedente: product-workspaces e cross-platform-check risultavano FAILURE. Il connettore non ha restituito job né log per quei run; causa non determinata. Non attribuire il fallimento al nuovo helper senza log.
- I test specifici ReputaAI/LocalPost non sono stati eseguiti localmente in questa sessione. Restano da eseguire dopo i cambiamenti.
- Nessun deploy, merge, spesa o modifica live.
