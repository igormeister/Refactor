import { EventEmitter } from 'node:events';
import { processPayments } from '../service/service.js';

export class PaymentProcessor extends EventEmitter {
  #payments;
  constructor(payments) {
    super();
    this.#payments = payments;
  }

  run() {
    const results = [];
    const errors = [];

    Promise.allSettled(this.#payments.map(payment => {
      return processPayments(payment)
        .then(result => {
          results.push(result);
          this.emit('paymentSuccess', result);
        })
        .catch(error => {
          errors.push(error);
          this.emit('paymentFailed', error.message);
        });
    }))
      .finally(() => {
        this.emit('paymentFinished', {
          success: results.length,
          failed:  errors.length,
          results,
          errors,
        });
      });
  }
}