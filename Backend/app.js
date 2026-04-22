const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const userRoutes = require("./src/routes/user.routes");
const errorMiddleware = require("./src/middlewares/error.middleware");
const authRoutes = require("./src/routes/auth.routes");
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
// Health Check
app.get("/", (req, res) => {
  res.send("API Running...");
});

// Error Middleware
app.use(errorMiddleware);

module.exports = app;