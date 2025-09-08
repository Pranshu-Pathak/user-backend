const express = require("express");
const shortenerRoutes = require("./routes/shortener");
const loggingMiddleware = require("./loggingmiddleware");

const app = express();
app.use(loggingMiddleware);

app.use(express.json());
app.use("/shorturls", shortenerRoutes);
app.get("/", (req, res) => {
  res.send(" URL Shortener Service is running!");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
