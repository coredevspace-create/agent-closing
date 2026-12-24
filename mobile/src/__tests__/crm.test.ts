import { initials } from '@/domain/crm';

it.each([
  ['Marie Dupont', 'MD'],
  ['@lucas_dev', 'LD'],
  ['élodie', 'É'],
  ['Jean Marc De La Tour', 'JT'],
  ['🔥boss', '🔥'],
  ['  ', '?'],
  ['', '?'],
])('initiales de « %s »', (name, expected) => {
  expect(initials(name)).toBe(expected);
});
