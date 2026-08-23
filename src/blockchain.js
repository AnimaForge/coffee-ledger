import { Block } from "./block.js";

export class Blockchain {
  constructor(difficulty = 2) {
    this.difficulty = difficulty;
    this.chain = [this.createGenesisBlock()];
    this.pendingTransactions = [];
  }

  createGenesisBlock() {
    return new Block(0, 0, [], "0");
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addTransaction(transaction) {
    const required = ["sender", "recipient", "batchId", "weightKg"];
    for (const field of required) {
      if (!transaction || transaction[field] === undefined || transaction[field] === "") {
        throw new Error("Transaktionen saknar fältet: " + field);
      }
    }
    if (typeof transaction.weightKg !== "number" || transaction.weightKg <= 0) {
      throw new Error("weightKg måste vara ett tal större än 0");
    }
    this.pendingTransactions.push(transaction);
    return this.chain.length;
  }

  minePendingTransactions() {
    const block = new Block(this.chain.length, Date.now(), this.pendingTransactions, this.getLatestBlock().hash);
    block.mineBlock(this.difficulty);
    this.chain.push(block);
    this.pendingTransactions = [];
    return block;
  }

  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const previous = this.chain[i - 1];
      if (current.hash !== current.calculateHash()) return false;
      if (current.previousHash !== previous.hash) return false;
    }
    return true;
  }
}
