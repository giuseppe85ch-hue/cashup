# CASHUP — audit dipendenze PR e CI — 2026-12-29

## Perimetro e metodo
Snapshot GitHub REST del repository `giuseppe85ch-hue/cashup` del 29/12/2026. Sono state lette PR aperte, head/base SHA, stato draft/mergeability, statistiche diff, elenco file e run Actions recenti. Questo audit non modifica PR, branch, merge o deploy.

## Matrice PR

| PR | Titolo sintetico | Head | Base | Diff file | Stato |
|---|---|---|---|---:|---|
| #32 | Integrazione main + ecosistema | `integration/cashup-main-sync-2026-12-24` @ `bb516ef5ce9f86a4b358136bd5b936c2a07b7404` | `main` | 633 | open, draft, mergeable=true, mergeable_state=unstable |
| #41 | Allineamento readiness 84 moduli | `fix/module-readiness-alignment-2026-12-26` @ `974d74998a381d942e4eb20e97c6a77de5917cc5` | integration @ `4deeafdee648589f52601cee0caa11ca637adc33` | 5 | open, draft, mergeable=false, dirty |
| #42 | Policy game factory | `fix/game-factory-target-policy-2026-12-26` @ `cb070c3d0c5b4e06259d42deef674b7bd4ab12c4` | integration @ `4deeafdee648589f52601cee0caa11ca637adc33` | 6 | open, draft, mergeable=false, dirty |
| #43 | CI product workspaces | `integration/product-workspaces-hardening-2026-12-26` @ `b68bf573f01cd3fcdc4ab9e65810cbe42ff51260` | integration @ `4deeafdee648589f52601cee0caa11ca637adc33` | 1 | open, draft, mergeable=true, clean |
| #44 | Prima wave mini-games | `feat/cashup-mini-games-wave-01-2026-12-26` @ `6d876b13c0cdeac6fcf0d095d015b8f471d071bf` | integration @ `3e2d8311a831a530f3d7d3279d6698d0fab90b7a` | 24 | open, draft, mergeable=false, dirty |
| #45 | Prototipo Circuit Sprint | `feat/cashup-main-game-circuit-sprint-wave-01-2026-12-26` @ `4dcaf5a0373526cdc47bea5f71c68411fbd8d1bc` | integration @ `3e2d8311a831a530f3d7d3279d6698d0fab90b7a` | 31 | open, draft, mergeable=false, dirty |
| #46 | Motorsport World foundation | `feature/cashup-motorsport-world-foundation-2026-12-27` @ `ea71b1fa058ae02df461b8313e0a78740689162f` | integration @ `bb516ef5ce9f86a4b358136bd5b936c2a07b7404` | 31 | open, draft, mergeable=true, clean |
| #47 | Steps accuracy and visual refresh | `fix/cashup-steps-accuracy-and-visual-redesign-2026-12-29` @ `c8feed915503f1eb0864e43b4ce051e04d0b2911` | #46 head @ `ea71b1fa058ae02df461b8313e0a78740689162f` | 21 | open, draft, mergeable=true, mergeable_state=unstable |

## Dipendenze ricostruite
- #32 è la base di integrazione verso `main`; il suo diff è molto ampio (633 file e oltre 340k aggiunte). Richiede revisione per aree, non merge monolitico non verificato.
- #46 dichiara come base esattamente l'head corrente di #32. È quindi in sequenza sopra il branch d'integrazione, ma la mergeability "clean" non sostituisce test e revisione.
- #47 dichiara come base esattamente l'head corrente di #46. È figlia di #46; non va trattata come PR indipendente da #46.
- #41, #42, #43 sono basate su un commit storico `4deeaf...` del branch integration, non sull'head attuale #32 `bb516e...`.
- #44 e #45 sono basate su un altro commit storico `3e2d831...`; inoltre #45 include file introdotti anche nella wave mini-games, quindi la dipendenza funzionale e la sovrapposizione devono essere verificate.
- #41, #42, #44 e #45 risultano `dirty` alla snapshot: richiedono aggiornamento/rebase controllato e nuova verifica dei conflitti, non merge diretto.
- #43 è `clean`, ma il suo diff è una sola modifica al workflow product-workspaces; verificare che la base/CI copra le versioni effettivamente da integrare.
- Le PR legacy aperte su `main` (es. #29, #28, #27, #26, #25, #19, #18, #16, #15, #13, #12, #10, #8, #7, #6, #5, #3, #1) sono ulteriori candidati da classificare; non sono state valutate nel dettaglio in questo snapshot.

## CI snapshot sul branch #47
Head verificato: `c8feed915503f1eb0864e43b4ce051e04d0b2911`.
- `product-workspaces.yml`, run `52581215009`: completed / failure.
- `cross-platform-check.yml`, run `52581212915`: completed / failure.
- `native-app-check.yml`, run `52581217425`: in_progress al momento della lettura.
- Le API jobs per i due run falliti hanno restituito `total_count=0`; non sono disponibili job/step logs in questa lettura. Non si attribuisce quindi una causa non verificata.
- Run più vecchie sui commit precedenti: diversi failure/cancelled; non sostituiscono il risultato sul head corrente.

## Decisioni di sicurezza
1. Nessuna PR viene unita in base al solo stato mergeable.
2. Non fare cherry-pick/merge/rebase automatico su PR dirty senza analisi file-per-file e backup del riferimento.
3. Prima classificare ogni PR per area e dipendenza, poi selezionare un percorso d'integrazione lineare.
4. Per PR #32, eseguire gate separati su core, security/privacy, commerce/payments, rewards, games, AI, verticali e operations; i test devono dimostrare comportamento reale, non solo presenza di file.
5. Le modifiche a Supabase live, produzione, distribuzione APK e store restano bloccate senza approvazione specifica.

## Limiti
Questo è un audit di metadati GitHub e topologia dichiarata delle PR, non una revisione completa di ogni riga di codice. La mergeability può cambiare. Lo stato CI è uno snapshot; i run possono terminare dopo la consultazione. Nessuna PR è stata modificata, unita o chiusa.


## Addendum 2026-12-29 — verifica CI dopo Competition Network deadline guard

- Native app validation push sul commit codice `0e01ce3308c622490dd60d2f8c0c06e871b9e83b`: **SUCCESS**. Job `expo-check` SUCCESS; `android-release` SKIPPED perché manual-only. Il test di regressione del nuovo gate è incluso nel workflow.
- Native app validation pull_request sul successivo commit documentale `9e0b946513801eda6bb42a6fad052c16044a7ac3`: avviata e in corso al momento della verifica; non anticipare l'esito.
- `cross-platform-check` e `product-workspaces` per push sul branch continuano a riportare `failure` con zero job disponibili nell'API GitHub. Non esiste un log di job da cui dedurre la causa; lo stato è **diagnosi aperta**, non un test applicativo fallito identificato.
- Nessun rerun o modifica alle definizioni workflow effettuato alla cieca; prima occorre recuperare la causa del mancato avvio dei job.
