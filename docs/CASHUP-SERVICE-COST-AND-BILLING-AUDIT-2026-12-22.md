# CASHUP — Registro servizi, piani e verifica fatturazione

**Aggiornato:** 22 dicembre 2026  
**Ambito:** riferimenti pubblici di prezzo e controllo degli account effettivi.  
**Stato:** registro di audit nel branch, non prova delle fatture dell'utente.

## Regola di lettura

Un prezzo pubblico non prova il piano sottoscritto, il consumo, la fattura o il metodo di pagamento del tuo account. Perciò il registro separa: piano noto da conversazioni precedenti, piano non verificato, tariffa pubblica, stato di fatturazione e controllo ancora necessario. Gli importi restano nella valuta ufficiale della fonte: non sommare USD ed EUR e non applicare conversioni senza tasso e data.

## Riferimenti pubblici rilevati

| Servizio | Riferimento pubblico | Stato effettivo CASHUP |
|---|---|---|
| Cloudflare Pages | Le richieste agli asset statici Pages sono gratuite e illimitate; Pages Functions sono fatturate come Workers. Workers Paid parte da 5 USD/mese per account. | Account e uso Functions/Workers da controllare; il sito pages.dev non prova una fattura pari a zero. |
| Supabase | Free 0 USD/mese con limiti e pausa dopo inattività; Pro da 25 USD/mese. | Il progetto è stato precedentemente indicato come Free; verificare organizzazione, piano, uso e fatture. |
| GitHub | Free include un'allocazione di compute Actions e storage; eccedenze e prodotti a consumo possono essere fatturati. | Piano Free precedentemente riportato; verificare utilizzo, budget e fatture. |
| Expo/EAS | Free 0 USD/mese con 15 build Android e 15 iOS; Starter 19 USD/mese più eventuale uso. | SDK e comandi EAS presenti nel repo, ma account EAS, piano e build cloud non confermati. |
| Google Play Console | 25 USD una tantum per la registrazione. | Iscrizione non confermata; controllare account esistente prima di pagare. |
| Apple Developer Program | 99 USD/anno, con valuta locale indicata da Apple. | L'utente aveva dichiarato di non essere ancora iscritto; nessuna iscrizione va effettuata senza autorizzazione. |
| Dominio/email | Prezzo dipende dal registrar e dal provider. | Da verificare; l'URL pages.dev non dimostra l'assenza di altri rinnovi. |
| API/AI/Maps/ads/affiliate | Prezzi variabili per provider e consumo. | Nessun provider a pagamento autorizzato nel quadro tecnico noto; verificare eventuali abbonamenti esterni. |

## Fonti ufficiali

- Cloudflare Pages Functions pricing: https://developers.cloudflare.com/pages/functions/pricing/ (accesso 22/12/2026).
- Cloudflare Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/ (pagina aggiornata 02/10/2026).
- Supabase pricing: https://supabase.com/pricing ; billing: https://supabase.com/docs/guides/platform/billing-on-supabase (aggiornato 18/12/2026).
- GitHub usage included: https://docs.github.com/en/billing/reference/product-usage-included ; Actions billing: https://docs.github.com/en/billing/concepts/product-billing/github-actions.
- Expo pricing: https://expo.dev/pricing.
- Google Play Console registration: https://support.google.com/googleplay/android-developer/answer/6112435?hl=en-en.
- Apple Developer membership: https://developer.apple.com/it/help/account/membership/program-enrollment/.

## Procedura per chiudere l'audit reale

Per ciascun servizio registrare soltanto dati verificati:
1. Piano attivo e intestatario/account corretto.
2. Fatture pagate, eventuali crediti e addebiti in sospeso.
3. Consumo corrente e quota inclusa, con periodo di misurazione.
4. Carta/metodo di pagamento e rinnovo automatico.
5. Data del prossimo rinnovo e procedura di cancellazione/limite di spesa.
6. Dipendenze tecniche: prima di disdire, verificare che nessuna funzione live dipenda dal servizio.

**Non cancellare o degradare servizi alla cieca.** Prima si identifica la funzione che dipende dal servizio, si esportano i dati e si prepara un piano di continuità. Non inserire password, token, numeri completi di carta o altri segreti nel registro Git.

## Decisioni economiche attuali

- Nuove spese e nuovi impegni ricorrenti: massimale autorizzato 0 EUR fino a specifica approvazione.
- Nessuna iscrizione a Apple Developer, Google Play Console, Expo Starter o piani Supabase/Cloudflare a pagamento viene autorizzata da questo registro.
- Il fatto che un piano abbia una quota gratuita non significa che l'account CASHUP sia dentro la quota.
- Il fatto che una funzionalità sia nel repository non prova che sia attiva, usata o fatturata.
- Non si modifica il perimetro dell'ecosistema: questo audit controlla i costi e protegge le risorse, non elimina divisioni o funzionalità.

## Stato

Il registro è stato aggiunto al branch della PR #28. Non sono state aperte pagine account, cambiate impostazioni di billing, cancellate sottoscrizioni, aggiunti metodi di pagamento, effettuati acquisti o distribuiti aggiornamenti. L'audit delle fatture personali richiede accesso ai relativi account da parte del titolare.
