import { describe, it, expect } from "vitest";
import { Block } from "../src/block.js";

const tx = [{ sender: "Gård Alma", recipient: "Rosteri Norr", batchId: "BATCH-001", weightKg: 50 }];

describe("Block hash", () => {
  it("blir en sha256-hash (64 hex-tecken)", () => {
    const block = new Block(1, 1700000000000, tx, "0000abc");
    expect(block.hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("samma innehåll ger samma hash", () => {
    const a = new Block(1, 1700000000000, tx, "0000abc");
    const b = new Block(1, 1700000000000, tx, "0000abc");
    expect(a.hash).toBe(b.hash);
  });

  it("ändras när nonce ändras", () => {
    const block = new Block(1, 1700000000000, tx, "0000abc");
    const before = block.hash;
    block.nonce++;
    expect(block.calculateHash()).not.toBe(before);
  });

  it("ändras om transaktionerna ändras", () => {
    const a = new Block(1, 1700000000000, tx, "0000abc");
    const other = [{ sender: "Gård Alma", recipient: "Rosteri Norr", batchId: "BATCH-001", weightKg: 5000 }];
    const b = new Block(1, 1700000000000, other, "0000abc");
    expect(a.hash).not.toBe(b.hash);
  });
});
