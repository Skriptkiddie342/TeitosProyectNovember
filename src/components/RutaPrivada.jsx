import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSesion } from "../context/SesionContext.jsx";
import { rutaConVolver } from "../hooks/useVolver.js";
import styles from "../pages/Pagina.module.css";

export default function RutaPrivada() {
  const { usuario, cargando } = useSesion();
  const { pathname, search } = useLocation();

  if (cargando) return <p className={styles.estado}>Cargando…</p>;
  if (!usuario) {
    const actual = pathname === "/" ? null : pathname + search;
    return <Navigate to={rutaConVolver("/registro", actual)} replace />;
  }
  return <Outlet />;
}
