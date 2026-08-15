const express = require("express");
const app = express();
app.use(express.json());

const TEST_ASSET_IDS = [1234567890, 2345678901, 3456789012];

app.get("/", (req, res) => {
  res.json({ ok: true, message: "Backend online" });
});

app.post("/generate", (req, res) => {
  const body = req.body || {};
  const prompt = body.prompt;
  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ ok: false, error: "É necessário enviar um prompt." });
  }
  const assetId = TEST_ASSET_IDS[Math.floor(Math.random() * TEST_ASSET_IDS.length)];
  return res.json({ ok: true, assetId });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Backend online na porta ${port}`));
