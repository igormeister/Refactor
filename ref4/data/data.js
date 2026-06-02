export const payments = [
  { id: 'p1', userId: 'u1', provider: 'stripe', amount: 100, currency: 'USD' },
  { id: 'p2', userId: 'u2', provider: 'paypal', amount: 50,  currency: 'EUR' },
  { id: 'p3', userId: 'u1', provider: 'manual', amount: 70,  currency: 'USD' },
  { id: 'p4', userId: 'u404', provider: 'stripe', amount: 25, currency: 'USD' },
  { id: 'p5', userId: 'u3', provider: 'paypal', amount: 100, currency: 'EUR' },
];

export const users = [
  { id: 'u1', name: 'Anna',  active: true  },
  { id: 'u2', name: 'Oleg',  active: false },
  { id: 'u3', name: 'Artem', active: true  },
];

export const getUser = (userId) => new Promise((resolve, reject) => {
  setTimeout(() => {
    const user = users.find(u => u.id === userId);
    user ? resolve(user) : reject(new Error('USER_NOT_FOUND'));
  }, 100);
});

export const savePaymentResult = (result) => new Promise((resolve, reject) => {
  setTimeout(() => {
    if (Math.random() < 0.2) return reject(new Error('DB_TEMPORARY_ERROR'));
    resolve(result);
  }, 150);
});