import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";

const tx = { sender: "Gård Alma", recipient: "Rosteri Norr", batchId: "BATCH-001", weightKg: 50 };

describe("API", () => {
  let app;
  beforeEach(() => {
    app = createApp(2);
  });

  it("GET /blockchain returnerar kedjan", async () => {
    const res = await request(app).get("/blockchain");
    expect(res.status).toBe(200);
    expect(res.body.chain.length).toBe(1);
  });

  it("POST /transactions tar emot en giltig transaktion", async () => {
    const res = await request(app).post("/transactions").send(tx);
    expect(res.status).toBe(201);
    const state = await request(app).get("/blockchain");
    expect(state.body.pendingTransactions.length).toBe(1);
  });

  it("POST /transactions ger 400 om batchId saknas", async () => {
    const res = await request(app).post("/transactions").send({ sender: "A", recipient: "B", weightKg: 10 });
    expect(res.status).toBe(400);
  });

  it("POST /mine minar poolen till ett nytt block", async () => {
    await request(app).post("/transactions").send(tx);
    const res = await request(app).post("/mine");
    expect(res.status).toBe(201);
    expect(res.body.hash.startsWith("00")).toBe(true);

    const state = await request(app).get("/blockchain");
    expect(state.body.chain.length).toBe(2);
    expect(state.body.pendingTransactions.length).toBe(0);
  });
});
