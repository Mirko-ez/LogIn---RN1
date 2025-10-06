import express from "express";
import cors from "cors";
import { db } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// Ruta para comprobar que el servidor funciona
app.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente ✅");
});

// Ruta de login
app.post("/login", (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({ mensaje: "Faltan datos" });
  }

  const sql = "SELECT * FROM usuarios WHERE usuario = ? AND password = ?";
  db.query(sql, [usuario, password], (err, result) => {
    if (err) {
      console.error("Error en la consulta:", err);
      return res.status(500).json({ mensaje: "Error interno del servidor" });
    }

    if (result.length > 0) {
      res.json({ existe: true, usuario: result[0] });
    } else {
      res.json({ existe: false });
    }
  });
});

// Iniciar servidor
app.listen(3000, () => {
  console.log("✅ Servidor corriendo en http://localhost:3000");
});
