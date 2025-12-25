import express from "express";

const app = express();
app.use(express.json());

app.post("/webhook", (req, res) => {
  const update = req.body;

  if (update.message && update.message.text === "/start") {
    console.log("START geldi");
  }

  res.send("ok");
});

app.get("/", (req, res) => {
  res.send("Gobble Bot çalışıyor");
});

export default app;
