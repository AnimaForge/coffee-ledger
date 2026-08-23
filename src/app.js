import express from "express";
import { Blockchain } from "./blockchain.js";

export function createApp(difficulty = 2) {
  const app = express();
  app.use(express.json());

  const coffeeChain = new Blockchain(difficulty);

  app.get("/blockchain", (req, res) => {
    res.json({
      chain: coffeeChain.chain,
      pendingTransactions: coffeeChain.pendingTransactions,
    });
  });

  app.post("/transactions", (req, res) => {
    try {
      const blockIndex = coffeeChain.addTransaction(req.body);
      res.status(201).json({ message: "Transaktion tillagd", blockIndex });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.post("/mine", (req, res) => {
    const block = coffeeChain.minePendingTransactions();
    res.status(201).json(block);
  });

  return app;
}
