import assert from 'node:assert/strict';
import { test } from 'node:test';
import validateContactForm from './contactValidation.js';

test('accepts valid contact details', () => {
  assert.deepEqual(
    validateContactForm({
      firstName: 'Anna',
      lastName: 'Kowalska',
      email: 'anna@example.com',
    }),
    {}
  );
});

test('reports short names and an invalid email', () => {
  assert.deepEqual(
    validateContactForm({
      firstName: 'Al',
      lastName: 'K',
      email: 'not-an-email',
    }),
    {
      firstName: 'Imię musi mieć co najmniej 3 znaki.',
      lastName: 'Nazwisko musi mieć co najmniej 2 znaki.',
      email: 'Podaj poprawny adres e-mail.',
    }
  );
});
