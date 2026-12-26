/**
 * CASHUP provider-neutral payment contract.
 *
 * Contract only: no provider SDK, credentials, network calls or live payment capability.
 * Concrete adapters must be implemented and sandbox-tested before registration.
 */
export type CurrencyCode = string & { readonly __currencyCode: unique symbol };

export type PaymentIntentRequest = {
  orderId: string;
  amountMinor: number;
  currency: CurrencyCode;
  idempotencyKey: string;
  successUrl: string;
  cancelUrl: string;
  customerReference?: string;
  sellerReference?: string;
  metadata: Record<string, string>;
};

export type HostedCheckoutSession = {
  provider: string;
  providerIntentId: string;
  checkoutUrl: string;
  expiresAt: string | null;
  amountMinor: number;
  currency: CurrencyCode;
};

export type VerifiedPaymentEvent = {
  provider: string;
  eventId: string;
  eventType: "payment_succeeded" | "payment_failed" | "payment_processing" |
    "refund_succeeded" | "refund_failed" | "dispute_opened" | "dispute_closed";
  providerIntentId: string;
  amountMinor: number;
  currency: CurrencyCode;
  occurredAt: string;
  rawPayloadSha256: string;
};

export type RefundRequest = {
  providerIntentId: string;
  amountMinor: number;
  currency: CurrencyCode;
  idempotencyKey: string;
  reason: "requested_by_customer" | "duplicate" | "fraudulent" | "other";
};

export type SellerPayoutRequest = {
  providerSellerReference: string;
  amountMinor: number;
  currency: CurrencyCode;
  idempotencyKey: string;
  settlementReference: string;
};

export type ProviderCapabilities = {
  hostedCheckout: boolean;
  signedWebhooks: boolean;
  idempotency: boolean;
  refunds: boolean;
  disputes: boolean;
  connectedSellerAccounts: boolean;
  splitSettlement: boolean;
  payouts: boolean;
  supportedCountries: string[];
  supportedCurrencies: CurrencyCode[];
};

export interface PaymentProviderAdapter {
  readonly providerId: string;
  readonly capabilities: ProviderCapabilities;
  createHostedCheckout(request: PaymentIntentRequest): Promise<HostedCheckoutSession>;
  verifyWebhook(rawBody: Uint8Array, headers: Headers): Promise<VerifiedPaymentEvent>;
  getPaymentStatus(providerIntentId: string): Promise<VerifiedPaymentEvent | null>;
  createRefund(request: RefundRequest): Promise<{ providerRefundId: string; status: "pending" | "succeeded" }>;
  createSellerPayout(request: SellerPayoutRequest): Promise<{ providerPayoutId: string; status: "pending" | "paid" }>;
}

/** CASHUP must never pick a default provider silently. */
export const resolvePaymentProvider = (
  providerId: string | undefined,
  adapters: ReadonlyMap<string, PaymentProviderAdapter>,
): PaymentProviderAdapter | null => {
  if (!providerId) return null;
  const adapter = adapters.get(providerId);
  if (!adapter || adapter.providerId !== providerId) return null;
  const c = adapter.capabilities;
  if (!c.hostedCheckout || !c.signedWebhooks || !c.idempotency) return null;
  return adapter;
};

/** Redirects and client callbacks are navigation only, never proof of settlement. */
export const isAuthoritativePaymentEvent = (event: VerifiedPaymentEvent): boolean =>
  Boolean(event.provider && event.eventId && event.providerIntentId &&
    Number.isSafeInteger(event.amountMinor) && event.amountMinor > 0 &&
    /^[A-Z]{3}$/.test(event.currency) && /^[0-9a-f]{64}$/.test(event.rawPayloadSha256));
