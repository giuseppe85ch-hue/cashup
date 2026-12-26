// CASHUP partner-funded cashback: integer cents, no platform-funded rewards.
// Amounts exclude tax/shipping unless explicitly included in eligibleCents.
export function quoteCashback({eligibleCents, commissionBps, rewardBps, fixedCostCents = 0}) {
  for (const [k,v] of Object.entries({eligibleCents, commissionBps, rewardBps, fixedCostCents})) {
    if (!Number.isSafeInteger(v) || v < 0) throw new RangeError(k);
  }
  if (commissionBps > 10000 || rewardBps > 10000) throw new RangeError('bps');
  const commissionCents = Math.floor(eligibleCents * commissionBps / 10000);
  const rewardCents = Math.floor(eligibleCents * rewardBps / 10000);
  if (!Number.isSafeInteger(eligibleCents * commissionBps) || !Number.isSafeInteger(eligibleCents * rewardBps)) throw new RangeError('amount too large');
  const marginCents = commissionCents - rewardCents - fixedCostCents;
  return {commissionCents, rewardCents, marginCents, eligible: marginCents >= 0};
}
