require("./config/db");

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
const authRoutes = require("./routes/auth.routes");
const reservasRoutes = require("./routes/reservas.routes");

app.use("/api/auth", authRoutes);
app.use("/api/reservas", reservasRoutes);

// Ruta test
app.get("/", (req, res) => {
  res.json({ mensaje: "Servidor OK" });
});

module.exports = app;




