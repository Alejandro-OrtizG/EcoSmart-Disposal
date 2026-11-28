import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3001/api",
  headers: { "Content-Type": "application/json" }
});

export const obtenerResiduos = () => API.get("/residuos");
export const crearResiduo = (datos) => API.post("/residuos", datos);
export const actualizarEstado = (id, estado) =>
  API.patch(`/residuos/${id}/estado`, { estado });

export default API;
