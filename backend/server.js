import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { openapi } from "./openapi.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

let residuos = [
  {
    id: 1,
    nombre: "Restos de frutas",
    tipo: "Orgánico",
    pesoKg: 4.5,
    volumenLitros: 8,
    cantidad: 1,
    fechaGeneracion: "2026-11-26",
    responsable: "Laura Gómez",
    ubicacion: "Cocina",
    recipiente: "Caneca verde con tapa",
    tratamiento: "Entrega para aprovechamiento de residuos orgánicos",
    fechaLimiteInterna: "2026-11-28",
    estado: "Almacenado"
  },
  {
    id: 2,
    nombre: "Botellas plásticas",
    tipo: "Aprovechable",
    pesoKg: 2,
    volumenLitros: 12,
    cantidad: 10,
    fechaGeneracion: "2026-11-25",
    responsable: "Carlos Ruiz",
    ubicacion: "Zona de producción",
    recipiente: "Contenedor blanco",
    tratamiento: "Separación y entrega a reciclador",
    fechaLimiteInterna: "2026-12-10",
    estado: "Almacenado"
  },
  {
    id: 3,
    nombre: "Papel contaminado",
    tipo: "No aprovechable",
    pesoKg: 1.2,
    volumenLitros: 5,
    cantidad: 6,
    fechaGeneracion: "2026-11-24",
    responsable: "Ana Torres",
    ubicacion: "Oficina administrativa",
    recipiente: "Contenedor negro",
    tratamiento: "Entrega al servicio de aseo según procedimiento interno",
    fechaLimiteInterna: "2026-12-09",
    estado: "En recolección"
  }
];
let siguienteId = 4;

app.get("/api/health", (_req, res) => {
  res.json({ estado: "activo", aplicacion: "EcoGestión Empresarial" });
});

app.get("/api/residuos", (_req, res) => {
  res.json(residuos);
});

app.get("/api/residuos/:id", (req, res) => {
  const residuo = residuos.find((item) => item.id === Number(req.params.id));
  if (!residuo) {
    return res.status(404).json({ mensaje: "No se encontró el residuo." });
  }
  res.json(residuo);
});

app.post("/api/residuos", (req, res) => {
  const {
    nombre, tipo, pesoKg, volumenLitros, cantidad, fechaGeneracion,
    responsable, ubicacion, recipiente, tratamiento
  } = req.body;

  if (!nombre || !tipo || !fechaGeneracion || !responsable || !ubicacion) {
    return res.status(400).json({
      mensaje: "Complete nombre, tipo, fecha de generación, responsable y ubicación."
    });
  }

  // Plazos internos ilustrativos para demostrar la lógica de la aplicación.
  // No son plazos legales ni sustituyen la evaluación de un responsable ambiental.
  const dias = tipo === "Orgánico" ? 2 : 15;
  const fechaLimite = new Date(`${fechaGeneracion}T12:00:00`);
  fechaLimite.setDate(fechaLimite.getDate() + dias);

  const nuevoResiduo = {
    id: siguienteId++,
    nombre,
    tipo,
    pesoKg: Number(pesoKg) || 0,
    volumenLitros: Number(volumenLitros) || 0,
    cantidad: Number(cantidad) || 1,
    fechaGeneracion,
    responsable,
    ubicacion,
    recipiente: recipiente || "Por definir",
    tratamiento: tratamiento || "Revisar con el responsable ambiental",
    fechaLimiteInterna: fechaLimite.toISOString().slice(0, 10),
    estado: "Almacenado"
  };

  residuos.push(nuevoResiduo);
  res.status(201).json(nuevoResiduo);
});

app.patch("/api/residuos/:id/estado", (req, res) => {
  const residuo = residuos.find((item) => item.id === Number(req.params.id));
  if (!residuo) {
    return res.status(404).json({ mensaje: "No se encontró el residuo." });
  }

  const estadosPermitidos = ["Almacenado", "En recolección", "Entregado"];
  const { estado } = req.body;

  if (!estadosPermitidos.includes(estado)) {
    return res.status(400).json({ mensaje: "El estado indicado no es válido." });
  }

  residuo.estado = estado;
  res.json(residuo);
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`EcoGestión API disponible en http://localhost:${PORT}`);
  console.log(`Documentación Swagger en http://localhost:${PORT}/api-docs`);
});
