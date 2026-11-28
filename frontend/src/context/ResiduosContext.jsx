import { createContext, useContext, useEffect, useReducer, useState } from "react";
import { obtenerResiduos, crearResiduo, actualizarEstado } from "../services/api";

const ResiduosContext = createContext(null);

function avisoReducer(state, action) {
  switch (action.type) {
    case "MOSTRAR":
      return action.mensaje;
    case "OCULTAR":
      return "";
    default:
      return state;
  }
}

export function ResiduosProvider({ children }) {
  const [residuos, setResiduos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [aviso, dispatchAviso] = useReducer(avisoReducer, "");

  async function cargarResiduos() {
    try {
      const respuesta = await obtenerResiduos();
      setResiduos(respuesta.data);
    } catch (error) {
      dispatchAviso({ type: "MOSTRAR", mensaje: "No fue posible consultar el backend. Verifique que esté activo." });
    } finally {
      setCargando(false);
    }
  }

  async function agregarResiduo(datos) {
    const respuesta = await crearResiduo(datos);
    setResiduos((actuales) => [...actuales, respuesta.data]);
    dispatchAviso({ type: "MOSTRAR", mensaje: "Residuo registrado correctamente." });
    return respuesta.data;
  }

  async function cambiarEstado(id, estado) {
    const respuesta = await actualizarEstado(id, estado);
    setResiduos((actuales) =>
      actuales.map((item) => item.id === id ? respuesta.data : item)
    );
    dispatchAviso({ type: "MOSTRAR", mensaje: "Estado actualizado correctamente." });
  }

  useEffect(() => {
    cargarResiduos();
  }, []);

  return (
    <ResiduosContext.Provider value={{
      residuos, cargando, aviso, cargarResiduos, agregarResiduo, cambiarEstado, dispatchAviso
    }}>
      {children}
    </ResiduosContext.Provider>
  );
}

export function useResiduos() {
  return useContext(ResiduosContext);
}
