import { users } from '../data/data.js';

export const getUserById = (userId) => new Promise((resolve, reject) => {
  setTimeout(() => {
    const user = users.find(item => item.id === userId);
    user ? resolve(user) : reject(new Error(`User not found ${userId}`));
  }, Math.random() * 300);
});

export const validateEvent = (event) => new Promise((resolve, reject) => {
  setTimeout(() => {
    if (!event.id || !event.userId || !event.type)
      return reject(new Error('Invalid event structure'));
    if (event.amount <= 0)
      return reject(new Error('Amount should be positive'));
    if (event.type !== 'payment' && event.type !== 'refund')
      return reject(new Error('Unsupported event type: ' + event.type));
    resolve(true);
  }, Math.random() * 200);
});

export const saveTransaction = (transaction) => new Promise((resolve, reject) => {
  setTimeout(() => {
    if (Math.random() < 0.2) return reject(new Error('Temporary DB error'));
    resolve({
      id: 'tx_' + transaction.eventId,
      userId: transaction.userId,
      amount: transaction.amount,
      type: transaction.type,
      createdAt: new Date().toISOString(),
    });
  }, Math.random() * 400);
});

export function calculateNewBalance(user, event) {
  if (event.type === 'payment') return user.balance + event.amount;
  if (event.type === 'refund' && user.balance < event.amount)
    throw new Error('Insufficient funds');
  if (event.type === 'refund') return user.balance - event.amount;
  return user.balance;
}