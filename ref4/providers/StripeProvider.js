export class StripeProvider {
  charge(payment) {
    return new Promise((resolve) => {
      setTimeout(() => resolve({
        paymentId:  payment.id,
        userId:     payment.userId,
        provider:   'stripe',
        externalId: `stripe_${payment.id}`,
        status:     'success',
        amount:     payment.amount,
      }), 200);
    });
  }
}