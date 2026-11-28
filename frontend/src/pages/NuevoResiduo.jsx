import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useResiduos } from "../context/ResiduosContext";

const inicial = {
  nombre: "", tipo: "Orgánico", pesoKg: "", volumenLitros: "", cantidad: "1",
  fechaGeneracion: new Date().toISOString().slice(0, 10), responsable: "",
  ubicacion: "", recipiente: "", tratamiento: ""
};

function NuevoResiduo() {
  const [formulario, setFormulario] = useState(inicial);
  const [error, setError] = useState("");
  const { agregarResiduo } = useResiduos();
  const navegar = useNavigate();

  function cambiarCampo(e) {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    setError("");
    try {
      await agregarResiduo(formulario);
      navegar("/residuos");
    } catch (err) {
      setError(err.response?.data?.mensaje || "No fue posible guardar el registro.");
    }
  }

  return (
    <section>
      <div className="page-heading">
        <div><span className="eyebrow">NUEVO REGISTRO</span><h2>Registrar residuo</h2>
          <p>Ingresa la información básica del residuo generado.</p></div>
      </div>

      <form className="form-card" onSubmit={enviar}>
        <div className="form-grid">
          <label>Nombre del residuo *
            <input name="nombre" value={formulario.nombre} onChange={cambiarCampo} required placeholder="Ej. Restos de alimentos" />
          </label>
          <label>Tipo de residuo *
            <select name="tipo" value={formulario.tipo} onChange={cambiarCampo}>
              <option>Orgánico</option><option>Aprovechable</option><option>No aprovechable</option><option>Peligroso</option><option>Especial</option>
            </select>
          </label>
          <label>Peso aproximado (kg)
            <input type="number" min="0" step="0.01" name="pesoKg" value={formulario.pesoKg} onChange={cambiarCampo} />
          </label>
          <label>Volumen aproximado (litros)
            <input type="number" min="0" step="0.1" name="volumenLitros" value={formulario.volumenLitros} onChange={cambiarCampo} />
          </label>
          <label>Cantidad de unidades
            <input type="number" min="1" name="cantidad" value={formulario.cantidad} onChange={cambiarCampo} />
          </label>
          <label>Fecha de generación *
            <input type="date" name="fechaGeneracion" value={formulario.fechaGeneracion} onChange={cambiarCampo} required />
          </label>
          <label>Persona responsable *
            <input name="responsable" value={formulario.responsable} onChange={cambiarCampo} required />
          </label>
          <label>Área o lugar de generación *
            <input name="ubicacion" value={formulario.ubicacion} onChange={cambiarCampo} required placeholder="Ej. Cocina" />
          </label>
          <label>Recipiente o lugar de almacenamiento
            <input name="recipiente" value={formulario.recipiente} onChange={cambiarCampo} placeholder="Ej. Caneca con tapa" />
          </label>
          <label className="full">Tratamiento o disposición sugerida
            <textarea name="tratamiento" value={formulario.tratamiento} onChange={cambiarCampo} rows="3" placeholder="Indicar la alternativa que debe validar el responsable ambiental" />
          </label>
        </div>
        <p className="disclaimer">La fecha límite interna se calcula con reglas de demostración. No equivale a un plazo legal ni reemplaza una evaluación técnica.</p>
        {error && <p className="error-message">{error}</p>}
        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={() => navegar("/residuos")}>Cancelar</button>
          <button type="submit" className="primary-button">Guardar registro</button>
        </div>
      </form>
    </section>
  );
}

export default NuevoResiduo;
