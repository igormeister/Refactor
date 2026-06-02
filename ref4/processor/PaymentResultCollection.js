export class ProcessingResulCollection {
  #summary;
  constructor(summary) {
    this.#summary = summary;
  }
  [Symbol.iterator]() {
    let i = 0;
    const item = this.#summary.results;
    return {
      next() {
        if (i < item.length) {
          return { done: false, value: item[i++] };
        } else {
          return { done: true };
        }
      }
    };
  }

  getSuccessful() {
    return this.#summary.success;
  }

  getFailed() {
    return this.#summary.failed;
  }

  getTotalAmount() {
    return this.#summary.results.reduce((sum, current) => sum + current.amount, 0);
  }

  groupByProvider() {
    return this.#summary.results.reduce((acc, payment) => {
      if (!acc[payment.provider]) acc[payment.provider] = [];
      acc[payment.provider].push(payment);
      return acc;
    }, {});
  }
}