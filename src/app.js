
const express = require("express");
const path = require("path");

const authRoutes = require("./routes/auth.routes");

const app = express();

// Permite recibir información en formato JSON
app.use(express.json());

// Permite mostrar los archivos de nuestra página web
app.use(express.static(path.join(__dirname, "../public")));

// Conecta las rutas del login
app.use("/api", authRoutes);

module.exports = app;
