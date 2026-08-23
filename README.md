# Coffee Ledger

Inlämning 1 — en blockchain-liggare för Fair Trade-kaffe. Node.js + Express +
Vitest/supertest, med Proof-of-Work via Nodes inbyggda crypto-modul.

## Köra

```bash
npm install
npm test
npm start
```

Servern startar på http://localhost:3000.

## API

- `GET /blockchain` — hela kedjan + väntande transaktioner
- `POST /transactions` — ny kaffeförflyttning, body: `{ "sender", "recipient", "batchId", "weightKg" }`. Saknas fält blir det 400.
- `POST /mine` — kör proof-of-work på poolen, lägger blocket i kedjan och tömmer poolen

Testa t.ex:

```bash
curl -X POST localhost:3000/transactions -H "Content-Type: application/json" -d '{"sender":"Gård Alma","recipient":"Rosteri Norr","batchId":"BATCH-001","weightKg":50}'
curl -X POST localhost:3000/mine
curl localhost:3000/blockchain
```

## TDD — röd till grön

Testerna skrevs före koden. Tre exempel ur historiken:

1. Hash: test [FYLL-I] → implementation [FYLL-I]
2. Mining/PoW: test [FYLL-I] → implementation [FYLL-I]
3. Blockchain-klassen: test [FYLL-I] → implementation [FYLL-I]

## Om koden

`src/block.js` har Block-klassen med calculateHash och mineBlock (while-loop som
ökar nonce tills hashen börjar med rätt antal nollor). `src/blockchain.js` har
kedjan, pending-poolen och isChainValid som räknar om varje blocks hash och
kollar previousHash-länken. `src/app.js` är Express-appen, `server.js` startar
den med difficulty 2.
