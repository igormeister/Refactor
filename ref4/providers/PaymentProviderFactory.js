import { StripeProvider } from './StripeProvider.js';
import { PaypalProvider } from './PaypalProvider.js';

export class PaymentProviderFactory {
  static create(providerName) {
    const providers = {
      stripe: StripeProvider,
      paypal: PaypalProvider,
    };

    const Provider = providers[providerName];

    if (!Provider) {
      throw new Error('UNSUPPORTED_PROVIDER');
    }

    return new Provider();
  }
}