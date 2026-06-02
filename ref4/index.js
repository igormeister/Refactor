import { payments } from './data/data.js';
import { Logger } from './logger/logger.js';
import { PaymentProcessor } from './processor/PaymentProcessor.js';
import { ProcessingResulCollection } from './processor/PaymentResultCollection.js';

const logger = new Logger('[PaymentProcessor]');
const processorPayments = new PaymentProcessor(payments);

processorPayments.on('paymentFailed', (error) => {
  logger.error(error);
});

processorPayments.on('paymentSuccess', (result) => {
  logger.info(result);
});

processorPayments.once('paymentFinished', (summary) => {
  const collection = new ProcessingResulCollection(summary);
  for (const result of collection) {
    console.log(result);
  }

  logger.info(`Processed: ${collection.getSuccessful()}`);
  logger.info(`Failed: ${collection.getFailed()}`);
  logger.info(`Total processed amount: ${collection.getTotalAmount()}`);
  console.log(collection.groupByProvider());
});

processorPayments.run();