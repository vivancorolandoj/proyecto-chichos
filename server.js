const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Permitir recibir información JSON
app.use(express.json());

// Conectar el frontend con el servidor
app.use(express.static(path.join(__dirname, "front-end")));

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
