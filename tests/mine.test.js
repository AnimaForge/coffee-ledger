import { describe, it, expect } from "vitest";
import { Block } from "../src/block.js";

const tx = [{ sender: "Gård Alma", recipient: "Rosteri Norr", batchId: "BATCH-001", weightKg: 50 }];

describe("mineBlock", () => {
  it("hittar en hash som börjar med två nollor vid difficulty 2", () => {
    const block = new Block(1, 1700000000000, tx, "0000abc");
    block.mineBlock(2);
    expect(block.hash.startsWith("00")).toBe(true);
  });

  it("hashen stämmer fortfarande med innehållet efter mining", () => {
    const block = new Block(1, 1700000000000, tx, "0000abc");
    block.mineBlock(2);
    expect(block.hash).toBe(block.calculateHash());
  });

  it("funkar med difficulty 1 också", () => {
    const block = new Block(2, 1700000000000, tx, "0000abc");
    block.mineBlock(1);
    expect(block.hash.startsWith("0")).toBe(true);
  });
});
