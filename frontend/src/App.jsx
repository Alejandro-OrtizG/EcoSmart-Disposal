import { NavLink, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Residuos from "./pages/Residuos";
import NuevoResiduo from "./pages/NuevoResiduo";
import { useResiduos } from "./context/ResiduosContext";

function App() {
  const { aviso, dispatchAviso } = useResiduos();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">♻</span>
          <div><strong>EcoGestión</strong><small>Empresarial</small></div>
        </div>
        <nav>
          <NavLink to="/" end>▦ <span>Panel principal</span></NavLink>
          <NavLink to="/residuos">▤ <span>Residuos</span></NavLink>
          <NavLink to="/nuevo">＋ <span>Registrar residuo</span></NavLink>
        </nav>
        <div className="sidebar-note">Control y seguimiento de residuos</div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div><span className="eyebrow">GESTIÓN AMBIENTAL</span><h1>EcoGestión Empresarial</h1></div>
          <div className="user-chip"><span className="avatar">A</span><span>Administrador</span></div>
        </header>

        {aviso && (
          <div className="notice">
            {aviso}
            <button onClick={() => dispatchAviso({ type: "OCULTAR" })}>Cerrar</button>
          </div>
        )}

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/residuos" element={<Residuos />} />
          <Route path="/nuevo" element={<NuevoResiduo />} />
        </Routes>

        <footer>Prototipo académico · EcoGestión Empresarial</footer>
      </main>
    </div>
  );
}

export default App;
