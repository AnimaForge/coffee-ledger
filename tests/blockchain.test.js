import { describe, it, expect } from "vitest";
import { Blockchain } from "../src/blockchain.js";

const tx = { sender: "Gård Alma", recipient: "Rosteri Norr", batchId: "BATCH-001", weightKg: 50 };

describe("Blockchain", () => {
  it("börjar med ett genesis-block", () => {
    const chain = new Blockchain(1);
    expect(chain.chain.length).toBe(1);
    expect(chain.chain[0].previousHash).toBe("0");
  });

  it("addTransaction lägger transaktionen i pendingTransactions", () => {
    const chain = new Blockchain(1);
    chain.addTransaction(tx);
    expect(chain.pendingTransactions.length).toBe(1);
  });

  it("addTransaction kastar fel om batchId saknas", () => {
    const chain = new Blockchain(1);
    expect(() => chain.addTransaction({ sender: "A", recipient: "B", weightKg: 10 })).toThrow();
  });

  it("minePendingTransactions skapar ett giltigt block och tömmer poolen", () => {
    const chain = new Blockchain(2);
    chain.addTransaction(tx);
    const block = chain.minePendingTransactions();
    expect(chain.chain.length).toBe(2);
    expect(block.hash.startsWith("00")).toBe(true);
    expect(block.previousHash).toBe(chain.chain[0].hash);
    expect(chain.pendingTransactions.length).toBe(0);
  });

  it("isChainValid är true för en orörd kedja", () => {
    const chain = new Blockchain(1);
    chain.addTransaction(tx);
    chain.minePendingTransactions();
    expect(chain.isChainValid()).toBe(true);
  });

  it("isChainValid blir false om någon ändrar en transaktion i efterhand", () => {
    const chain = new Blockchain(1);
    chain.addTransaction(tx);
    chain.minePendingTransactions();
    chain.chain[1].transactions[0].weightKg = 99999;
    expect(chain.isChainValid()).toBe(false);
  });

  it("isChainValid blir false om previousHash inte stämmer", () => {
    const chain = new Blockchain(1);
    chain.addTransaction(tx);
    chain.minePendingTransactions();
    chain.chain[1].previousHash = "f".repeat(64);
    expect(chain.isChainValid()).toBe(false);
  });
});
