export class PaypalProvider {
  charge(payment) {
    return new Promise((resolve) => {
      setTimeout(() => resolve({
        paymentId:  payment.id,
        userId:     payment.userId,
        provider:   'paypal',
        externalId: `paypal_${payment.id}`,
        status:     'success',
        amount:     payment.amount,
      }), 300);
    });
  }
}