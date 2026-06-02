export class Logger {
  #prefix;
  constructor(prefix) {
    this.#prefix = prefix;
  }
  info(message) {
    console.log(`${this.#prefix} INFO: ${message}`);
  }

  error(message) {
    console.log(`${this.#prefix} ERROR: ${message}`);
  }
}