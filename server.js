import { createApp } from "./src/app.js";

const app = createApp(2);

app.listen(3000, () => {
  console.log("Servern kör på http://localhost:3000");
});
