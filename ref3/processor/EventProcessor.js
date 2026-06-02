import { EventEmitter } from 'node:events';
import { validateEvent, getUserById, saveTransaction, calculateNewBalance } from '../services/service.js';

async function processEvent(event) {
  await validateEvent(event);
  const user = await getUserById(event.userId);

  if (!user.active) throw new Error(`User is not active: ${user.id}`);

  const newBalance = calculateNewBalance(user, event);
  const transaction = {
    eventId: event.id,
    userId: user.id,
    type: event.type,
    amount: event.amount,
    oldBalance: user.balance,
    newBalance,
  };

  const savedTransaction = await saveTransaction(transaction);
  user.balance = newBalance;
  return { event, user, transaction: savedTransaction };
}

export class EventProcessor extends EventEmitter {
  #events;
  constructor(events) { super(); this.#events = events; }

  async run() {
    const results = [];
    const errors = [];


    const eventsByUser = this.#events.reduce((acc, event) => {
      if (!acc[event.userId]) acc[event.userId] = [];
      acc[event.userId].push(event);
      return acc;
    }, {});

    await Promise.allSettled(
      Object.values(eventsByUser).map(async (userEvents) => {
        for (const event of userEvents) {
          try {
            const result = await processEvent(event);
            results.push(result);
            this.emit('eventProcessed', result);
          } catch (error) {
            errors.push(error);
            this.emit('eventFailed', error.message);
          }
        }
      })
    )
    .finally(()=>{
      this.emit('finished', {
      processed: results.length,
      failed: errors.length,
      results,
      errors,
    });
    })
  }
}