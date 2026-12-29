# CASHUP Pricing & Unit Economics

## Scope
A browser-local planning simulator for products, services, subscriptions, commissions, advertising, affiliate models and digital premium products. It estimates unit contribution, a break-even price, a target-margin price, contribution margin and period result.

## Model
- Inputs are manually entered per-unit costs, payment percentage/fixed fee, affiliate/partner percentage, refund/reversal rate, illustrative VAT-inclusive rate, expected volume and fixed period costs.
- Retained net sales are estimated as price × (1 − expected refunds) ÷ (1 + illustrative VAT rate).
- Payment and affiliate percentages are applied to the entered gross price; fixed payment fee and variable costs are deducted.
- Unit contribution = retained net sales − percentage fees − fixed payment fee − variable costs.
- The target price solves for the selected contribution margin against retained net sales. If the denominator is zero or negative, the target is reported as unreachable.
- Break-even units use current-price unit contribution and period fixed costs.

## Founder allocation planner
The separate distribution planner applies 30% founder compensation, 25% development/reinvestment, 20% company reserve, 15% marketing/acquisition and 10% innovation/technology only to an amount the operator has already determined is distributable after costs, taxes and mandatory reserves. It does not determine legal distributability or tax treatment.

## Guardrails
- No price is published or pushed to checkout.
- No payment, tax, invoice, bank, affiliate, ad or subscription provider is connected.
- No accounting/tax advice or statutory VAT calculation.
- Currency is selected per scenario; no cross-currency totals.
- Local scenarios remain in the current browser and domain; JSON/CSV exports can contain confidential commercial assumptions.
- Inputs are estimates, not actual revenue, and must be replaced with verified contracts, supplier quotes, payment-provider terms and measured conversion/refund data before decisions.

## Validation
Run `npm run test:pricing-unit-economics`. The test exercises the pure calculation function for baseline, unreachable target margin, negative inputs and an illustrative VAT scenario. It does not replace browser, tax or production testing.
