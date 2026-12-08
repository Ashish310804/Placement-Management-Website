import test from 'node:test';
import assert from 'node:assert/strict';
import Otp from '../models/otp.js';

test('OTP uniqueness is scoped to email, purpose, and role', () => {
  const indexes = Otp.schema.indexes();

  assert.ok(
    indexes.some(
      ([keys, options]) =>
        keys.email === 1 &&
        keys.purpose === 1 &&
        keys.role === 1 &&
        options.unique === true
    )
  );
});
