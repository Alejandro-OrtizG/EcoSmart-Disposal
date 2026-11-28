import { Link } from "react-router-dom";
import { useResiduos } from "../context/ResiduosContext";

function Dashboard() {
  const { residuos, cargando } = useResiduos();
  const pendientes = residuos.filter((item) => item.estado !== "Entregado").length;
  const organicos = residuos.filter((item) => item.tipo === "Orgánico").length;
  const pesoTotal = residuos.reduce((total, item) => total + Number(item.pesoKg || 0), 0);

  return (
    <section>
      <div className="page-heading">
        <div><span className="eyebrow">RESUMEN GENERAL</span><h2>Panel principal</h2>
          <p>Consulta el estado de los residuos registrados en la organización.</p></div>
        <Link className="primary-button" to="/nuevo">＋ Registrar residuo</Link>
      </div>

      <div className="stats-grid">
        <article className="stat-card"><span>Registros totales</span><strong>{residuos.length}</strong><small>Residuos registrados</small></article>
        <article className="stat-card"><span>Pendientes</span><strong>{pendientes}</strong><small>Sin entrega final</small></article>
        <article className="stat-card"><span>Orgánicos</span><strong>{organicos}</strong><small>Requieren seguimiento</small></article>
        <article className="stat-card"><span>Peso registrado</span><strong>{pesoTotal.toFixed(1)} kg</strong><small>Suma de los registros</small></article>
      </div>

      <div className="section-title"><div><h3>Registros recientes</h3><p>Últimos residuos consultados desde el backend.</p></div>
        <Link to="/residuos" className="text-link">Ver todos →</Link></div>

      {cargando ? <p className="empty">Cargando información...</p> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Residuo</th><th>Tipo</th><th>Ubicación</th><th>Fecha límite interna</th><th>Estado</th></tr></thead>
            <tbody>
              {residuos.slice(0, 5).map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.nombre}</strong><small>Responsable: {item.responsable}</small></td>
                  <td>{item.tipo}</td><td>{item.ubicacion}</td><td>{item.fechaLimiteInterna}</td>
                  <td><span className="status">{item.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {residuos.length === 0 && <p className="empty">Todavía no hay residuos registrados.</p>}
        </div>
      )}
      <p className="disclaimer">Las fechas límite son valores internos ilustrativos de este prototipo y deben validarse según cada residuo y la normativa aplicable.</p>
    </section>
  );
}

export default Dashboard;
