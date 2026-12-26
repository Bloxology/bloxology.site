import { test } from 'node:test';
import assert from 'node:assert/strict';
import { connectWalletOnce, getWalletConnectionError } from './walletConnection.js';

test('only one connection attempt runs at a time and the lock is released', async () => {
  let finish;
  const first = connectWalletOnce(() => new Promise(resolve => { finish = resolve; }));
  let invoked = false;
  await assert.rejects(connectWalletOnce(() => { invoked = true; }), /already pending/);
  assert.equal(invoked, false);
  finish('connected');
  assert.equal(await first, 'connected');
  assert.equal(await connectWalletOnce(() => 'retry'), 'retry');
});

test('a failed connection releases the lock', async () => {
  await assert.rejects(connectWalletOnce(() => { throw new Error('rejected'); }), /rejected/);
  assert.equal(await connectWalletOnce(() => 'retry'), 'retry');
});

test('pending provider errors are actionable, including wrapped viem errors', () => {
  const message = /open your wallet extension or app/i;
  assert.match(getWalletConnectionError({ cause: { code: -32002 } }), message);
  assert.match(getWalletConnectionError(new Error("Request of type 'wallet_requestPermissions' already pending")), message);
  assert.equal(getWalletConnectionError(new Error('User rejected the request')), 'User rejected the request');
  assert.match(getWalletConnectionError(new Error('Provider not found')), /No wallet provider detected/);
});
