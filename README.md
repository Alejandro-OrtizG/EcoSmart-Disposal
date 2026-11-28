# EcoGestión Empresarial

Prototipo académico de una aplicación web para registrar y consultar residuos generados por una organización.

## Tecnologías
- Frontend: React, Vite, React Router, Axios y CSS.
- Backend: Node.js y Express.
- Documentación de API: OpenAPI y Swagger UI.

## Requisitos
- Node.js 18 o superior.
- pnpm.

## Ejecutar el backend
```bash
cd backend
pnpm install
pnpm dev
```
El backend queda disponible en `http://localhost:3001`.
La documentación interactiva de la API está en `http://localhost:3001/api-docs`.

## Ejecutar el frontend
En otra terminal:
```bash
cd frontend
pnpm install
pnpm dev
```
Vite mostrará la dirección local (normalmente `http://localhost:5173`).

Si el backend está en otra dirección, crear `frontend/.env` con:
```env
VITE_API_URL=http://localhost:3001/api
```

## Funciones incluidas
- Panel con conteo de registros y residuos pendientes.
- Listado y búsqueda por nombre o tipo.
- Registro de residuos.
- Actualización del estado del residuo.
- Cálculo de una fecha límite interna de ejemplo.
- Documentación y prueba de endpoints en Swagger UI.

## Endpoints
| Método | Ruta | Función |
|---|---|---|
| GET | `/api/residuos` | Consultar todos los residuos |
| GET | `/api/residuos/:id` | Consultar un residuo |
| POST | `/api/residuos` | Registrar un residuo |
| PATCH | `/api/residuos/:id/estado` | Actualizar estado |
| GET | `/api/health` | Verificar disponibilidad |

## Alcance y limitaciones académicas
Este código es un prototipo didáctico. Los datos se guardan temporalmente en memoria dentro del backend; por eso se reinician cuando el servidor se detiene. No incluye autenticación, base de datos permanente, gestión de permisos ni integración con gestores externos.

Los plazos de 2 días para residuos orgánicos y 15 días para otras categorías son valores ilustrativos de demostración. No representan plazos legales ni recomendaciones técnicas universales. En una implementación real deben ser configurados y validados por el responsable ambiental, según las características del residuo, sus condiciones de almacenamiento y la normativa aplicable.

## Pruebas manuales sugeridas
1. Abrir `/api-docs` y ejecutar `GET /api/residuos`.
2. Ejecutar `POST /api/residuos` con un registro válido.
3. Comprobar que el nuevo registro aparece en la interfaz.
4. Buscar por nombre o tipo en la pantalla de residuos.
5. Cambiar el estado a “Entregado” y verificar el resultado.
6. Enviar un registro sin nombre y comprobar que la API devuelve un error 400.

## Publicación
- Subir el proyecto completo a un repositorio GitHub.
- Publicar `frontend` como sitio estático (comando de compilación `pnpm build`, carpeta de salida `dist`).
- Publicar `backend` como servicio Node.
- Configurar `VITE_API_URL` en el frontend con la URL pública del backend.
- Configurar las reglas de reescritura del alojamiento para que las rutas de React Router devuelvan `index.html`.

Para un despliegue real se debe reemplazar el almacenamiento en memoria por una base de datos y configurar CORS, validaciones, seguridad y respaldos.
