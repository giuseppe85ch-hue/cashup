const fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..");
const contract=fs.readFileSync(path.join(root,"supabase/functions/_shared/payment-provider.ts"),"utf8");
const finance=fs.readFileSync(path.join(root,"ecosystem/financial-core-contract.json"),"utf8");
for(const token of ["PaymentProviderAdapter","createHostedCheckout","verifyWebhook","getPaymentStatus","createRefund","createSellerPayout",
 "hostedCheckout: boolean","signedWebhooks: boolean","idempotency: boolean","connectedSellerAccounts: boolean","splitSettlement: boolean",
 "resolvePaymentProvider","if (!providerId) return null","isAuthoritativePaymentEvent","rawPayloadSha256","Number.isSafeInteger"])
 if(!contract.includes(token))throw Error("Missing provider adapter contract requirement: "+token);
if(/STRIPE_SECRET|PAYPAL_SECRET|MOLLIE_SECRET|sk_live_|whsec_/.test(contract))
 throw Error("Provider secrets must never appear in the provider-neutral contract");
for(const token of ['"status": "not-selected-not-connected"',"Signed webhooks with replay protection","Idempotency support","Refund and dispute APIs","Marketplace seller onboarding"])
 if(!finance.includes(token))throw Error("Financial contract is missing provider release requirement: "+token);
console.log("CASHUP payment adapter contract checks verified: explicit provider selection, hosted checkout, signed events, idempotency, refunds and seller payouts; no live provider or secrets.");
