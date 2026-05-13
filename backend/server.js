require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

const profileRoutes = require("./routes/profile");
// ✅ VERY IMPORTANT
app.use(express.json());

// ✅ CORS
app.use(cors());

// routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/profile", profileRoutes);
// test route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
