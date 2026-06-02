import { events } from './data/data.js';
import { Logger } from './logger/logger.js';
import { EventProcessor } from './processor/EventProcessor.js';
import { ProcessingResultCollection } from './processor/ProcessingResultCollection.js';

const logger = new Logger('[EventProcessor]');
const processor = new EventProcessor(events);

processor.on('eventProcessed', ({ event, user, transaction }) => {
  logger.info(`Processed event ${event.id} for user ${user.name} Transaction: ${transaction.id}`);
});

processor.on('eventFailed', (error) => {
  logger.error(error);
});

processor.once('finished', (summary) => {
  const collection = new ProcessingResultCollection(summary);
  for (const result of collection) console.log(result);

  logger.info(`Processed: ${collection.getSuccessful()}`);
  logger.info(`Failed: ${collection.getFailed()}`);
  logger.info(`Total processed amount: ${collection.getTotalAmount()}`);
});

processor.run().then(() => console.log('Processing finished'));