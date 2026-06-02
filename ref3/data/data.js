export const events = [
  { id: 'e1', userId: 'u1', type: 'payment', amount: 30 },
  { id: 'e2', userId: 'u2', type: 'payment', amount: 10 },
  { id: 'e3', userId: 'u3', type: 'refund', amount: 50 },
  { id: 'e4', userId: 'u1', type: 'payment', amount: 70 },
  { id: 'e5', userId: 'u404', type: 'payment', amount: 20 },
  { id: 'e6', userId: 'u4', type: 'refund', amount: 80 },
];

export const users = [
  { id: 'u1', name: 'Anna', active: true, balance: 100 },
  { id: 'u2', name: 'Oleg', active: false, balance: 50 },
  { id: 'u3', name: 'Ira', active: true, balance: 200 },
  { id: 'u4', name: 'Artem', active: true, balance: 50 },
];