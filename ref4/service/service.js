import { users } from '../data/data.js';
import { PaymentProviderFactory } from '../providers/PaymentProviderFactory.js';

export const getUser = (userId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(u => u.id === userId);
      if (!user) {
        return reject(new Error('USER_NOT_FOUND'));
      }
      resolve(user);
    }, 100);
  });
};

export const savePaymentResult = (result) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) {
        return reject(new Error('DB_TEMPORARY_ERROR'));
      }
      resolve(result);
    }, 150);
  });
};

export async function processPayments(payment) {
  const getUserById = await getUser(payment.userId);
  if (!getUserById.active) {
    throw new Error('USER_NOT_ACTIVE');
  }

  const provider = PaymentProviderFactory.create(payment.provider);
  const chargeResult = await provider.charge(payment);
  return savePaymentResult(chargeResult);
}