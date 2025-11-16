const express = require("express");
const app = express();

app.use(express.json());

// routes
const listRoutes = require("./routes/listRoutes");
const memberRoutes = require("./routes/memberRoutes");
const itemRoutes = require("./routes/itemRoutes");

app.use("/", listRoutes);
app.use("/", memberRoutes);
app.use("/", itemRoutes);

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
