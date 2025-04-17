const express = require("express");
const app = express();
const index = require("./app.js");

app.get("/", (req, res) => {
  res.send(index);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}/`);
});
