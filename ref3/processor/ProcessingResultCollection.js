export class ProcessingResultCollection {
  #summary;
  constructor(summary) { this.#summary = summary; }

    [Symbol.iterator]() {
    let i = 0;
    const item = this.#summary.results
    return {
      next() {
        if (i < item.length) {
          return { done: false, value: item[i++] };
        } else {
          return { done: true };
        }
      }
    }
  }

  getSuccessful()  { return this.#summary.processed; }
  getFailed()      { return this.#summary.failed; }
  getTotalAmount() {
    return this.#summary.results.reduce((sum, r) => sum + r.transaction.amount, 0);
  }
}