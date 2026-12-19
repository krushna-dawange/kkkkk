import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeTenders, paidStatus } from '../src/lib/tenders';

test('normalizes split tenders and trims references', () => {
  assert.deepEqual(
    normalizeTenders(
      [
        { mode: 'cash', amount: 125.5, ref_no: ' till 2 ' },
        { mode: 'UPI', amount: '74.5', ref_no: 'UPI-123' },
      ],
      200,
    ),
    [
      { mode: 'CASH', amount: 125.5, ref_no: 'till 2' },
      { mode: 'UPI', amount: 74.5, ref_no: 'UPI-123' },
    ],
  );
});

test('rejects invalid methods, non-positive amounts and overpayment', () => {
  assert.throws(() => normalizeTenders([{ mode: 'WALLET', amount: 10 }], 100), /unsupported method/);
  assert.throws(() => normalizeTenders([{ mode: 'CASH', amount: 0 }], 100), /greater than zero/);
  assert.throws(() => normalizeTenders([{ mode: 'CASH', amount: 100.01 }], 100), /exceed/);
  assert.throws(() => normalizeTenders('cash', 100), /list/);
});

test('treats unpaid balances as open and computes paid status at currency precision', () => {
  assert.equal(paidStatus(250, 0), 'SENT');
  assert.equal(paidStatus(250, 100), 'PARTIAL');
  assert.equal(paidStatus(250, 250), 'PAID');
  assert.equal(paidStatus(250, 249.999), 'PAID');
  assert.throws(() => paidStatus(250, 250.01), /exceed/);
});
