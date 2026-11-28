import { useState } from "react";
import { Link } from "react-router-dom";
import { useResiduos } from "../context/ResiduosContext";

function Residuos() {
  const { residuos, cargando, cambiarEstado } = useResiduos();
  const [busqueda, setBusqueda] = useState("");

  const filtrados = residuos.filter((item) =>
    `${item.nombre} ${item.tipo} ${item.ubicacion}`.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <section>
      <div className="page-heading">
        <div><span className="eyebrow">INVENTARIO</span><h2>Residuos registrados</h2>
          <p>Consulta los datos y actualiza el estado de cada registro.</p></div>
        <Link className="primary-button" to="/nuevo">＋ Nuevo registro</Link>
      </div>

      <div className="filter-row">
        <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por nombre, tipo o ubicación..." />
        <span>{filtrados.length} resultado(s)</span>
      </div>

      {cargando ? <p className="empty">Cargando información...</p> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Residuo</th><th>Clasificación</th><th>Peso / volumen</th><th>Ubicación</th><th>Fecha límite</th><th>Estado</th><th>Actualizar</th></tr></thead>
            <tbody>
              {filtrados.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.nombre}</strong><small>{item.fechaGeneracion} · {item.responsable}</small></td>
                  <td>{item.tipo}</td>
                  <td>{item.pesoKg} kg / {item.volumenLitros} L</td>
                  <td>{item.ubicacion}<small>{item.recipiente}</small></td>
                  <td>{item.fechaLimiteInterna}</td>
                  <td><span className="status">{item.estado}</span></td>
                  <td>
                    <select value={item.estado} onChange={(e) => cambiarEstado(item.id, e.target.value)}>
                      <option>Almacenado</option><option>En recolección</option><option>Entregado</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtrados.length === 0 && <p className="empty">No se encontraron registros.</p>}
        </div>
      )}
    </section>
  );
}

export default Residuos;
