const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());

app.get("/db", (req, res) => {
  const data = fs.readFileSync("db.json");
  res.json(JSON.parse(data));
});

const PORT = 10000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
