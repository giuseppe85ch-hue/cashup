import assert from 'node:assert/strict';
import {quoteCashback} from './cashback-quote.mjs';
assert.deepEqual(quoteCashback({eligibleCents:10000,commissionBps:1000,rewardBps:600,fixedCostCents:100}),{commissionCents:1000,rewardCents:600,marginCents:300,eligible:true});
assert.equal(quoteCashback({eligibleCents:10000,commissionBps:500,rewardBps:600}).eligible,false);
assert.equal(quoteCashback({eligibleCents:0,commissionBps:0,rewardBps:0}).marginCents,0);
assert.throws(()=>quoteCashback({eligibleCents:100,commissionBps:10001,rewardBps:0}),RangeError);
assert.throws(()=>quoteCashback({eligibleCents:-1,commissionBps:0,rewardBps:0}),RangeError);
console.log('Cashback quote tests passed');
