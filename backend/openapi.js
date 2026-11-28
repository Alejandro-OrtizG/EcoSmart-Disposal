export const openapi = {
  openapi: "3.0.3",
  info: {
    title: "API EcoGestión Empresarial",
    version: "1.0.0",
    description: "Servicios REST para consultar, registrar y actualizar residuos."
  },
  servers: [{ url: "http://localhost:3001", description: "Servidor local" }],
  paths: {
    "/api/health": {
      get: {
        summary: "Comprobar estado del servicio",
        responses: { "200": { description: "Servicio activo" } }
      }
    },
    "/api/residuos": {
      get: {
        summary: "Consultar residuos",
        responses: {
          "200": {
            description: "Listado de residuos",
            content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Residuo" } } } }
          }
        }
      },
      post: {
        summary: "Registrar un residuo",
        requestBody: {
          required: true,
          content: { "application/json": { schema: { $ref: "#/components/schemas/NuevoResiduo" } } }
        },
        responses: {
          "201": { description: "Residuo creado" },
          "400": { description: "Datos incompletos" }
        }
      }
    },
    "/api/residuos/{id}": {
      get: {
        summary: "Consultar un residuo por identificador",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        responses: { "200": { description: "Residuo encontrado" }, "404": { description: "No encontrado" } }
      }
    },
    "/api/residuos/{id}/estado": {
      patch: {
        summary: "Actualizar el estado de un residuo",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: { estado: { type: "string", enum: ["Almacenado", "En recolección", "Entregado"] } },
                required: ["estado"]
              }
            }
          }
        },
        responses: { "200": { description: "Estado actualizado" }, "400": { description: "Estado no válido" }, "404": { description: "No encontrado" } }
      }
    }
  },
  components: {
    schemas: {
      NuevoResiduo: {
        type: "object",
        required: ["nombre", "tipo", "fechaGeneracion", "responsable", "ubicacion"],
        properties: {
          nombre: { type: "string", example: "Restos de frutas" },
          tipo: { type: "string", enum: ["Orgánico", "Aprovechable", "No aprovechable", "Peligroso", "Especial"] },
          pesoKg: { type: "number", example: 4.5 },
          volumenLitros: { type: "number", example: 8 },
          cantidad: { type: "integer", example: 1 },
          fechaGeneracion: { type: "string", format: "date" },
          responsable: { type: "string" },
          ubicacion: { type: "string" },
          recipiente: { type: "string" },
          tratamiento: { type: "string" }
        }
      },
      Residuo: {
        allOf: [
          { $ref: "#/components/schemas/NuevoResiduo" },
          { type: "object", properties: {
            id: { type: "integer" },
            fechaLimiteInterna: { type: "string", format: "date" },
            estado: { type: "string" }
          } }
        ]
      }
    }
  }
};
