const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());


app.get("/", (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Obtener canciones
app.get("/canciones", (req, res) => {
  const canciones = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));
  res.json(canciones);
});

// Agregar canción
app.post("/canciones", (req, res) => {
  const nuevaCancion = req.body;

  const canciones = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));

  canciones.push(nuevaCancion);

  fs.writeFileSync("repertorio.json", JSON.stringify(canciones, null, 2));

  res.status(201).json({
    mensaje: "Canción agregada correctamente",
    cancion: nuevaCancion
  });
});

// Editar canción
app.put("/canciones/:id", (req, res) => {
  const { id } = req.params;
  const datosActualizados = req.body;

  let canciones = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));

  canciones = canciones.map((cancion) =>
    cancion.id == id ? datosActualizados : cancion
  );

  fs.writeFileSync("repertorio.json", JSON.stringify(canciones, null, 2));

  res.json({
    mensaje: "Canción actualizada correctamente"
  });
});

// Eliminar canción
app.delete("/canciones/:id", (req, res) => {
  const { id } = req.params;

  let canciones = JSON.parse(fs.readFileSync("repertorio.json", "utf8"));

  canciones = canciones.filter((cancion) => cancion.id != id);

  fs.writeFileSync("repertorio.json", JSON.stringify(canciones, null, 2));

  res.json({
    mensaje: "Canción eliminada correctamente"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});