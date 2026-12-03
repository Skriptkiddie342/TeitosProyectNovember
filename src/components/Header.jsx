import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { cerrarSesion } from "../api/auth.js";
import { useBorrador } from "../context/BorradorContext.jsx";
import { useSesion } from "../context/SesionContext.jsx";
import { nombreDe } from "../reglas/cuenta.js";
import styles from "./Header.module.css";

// Enlaces del menú.
const enlaces = [
  { to: "/", texto: "Inicio" },
  { to: "/viviendas", texto: "Buscar vivienda" },
  { to: "/convocatorias", texto: "Convocatorias" },
  { to: "/solicitud", texto: "Solicitud" },
  { to: "/mi-solicitud", texto: "Mis solicitudes" },
];

// Cabecera con el logo y el menú. El botón ☰ abre el menú desplegable.
export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { borrador } = useBorrador();
  const elegidas = borrador.viviendas.length;
  const { usuario } = useSesion();
  const navegar = useNavigate();
  const nombre = nombreDe(usuario);
  const foto = usuario?.user_metadata?.avatar_url;

  async function salir() {
    setMenuAbierto(false);
    navegar("/");
    await cerrarSesion().catch(() => null);
  }

  // Texto de cada enlace.
  // Junto a "Solicitud", cuántas viviendas hay elegidas.
  function texto(enlace) {
    const conNumero = enlace.to === "/solicitud" && elegidas > 0;
    return conNumero ? `${enlace.texto} (${elegidas})` : enlace.texto;
  }

  return (
    <header className={styles.header}>
      <div>
        <p className={styles.logo}>Teitos</p>
        <p className={styles.lema}>Portal de alquiler público asequible</p>
      </div>

      {usuario ? (
        <>
          <nav className={styles.nav} aria-label="Principal">
            {enlaces.map((enlace) => (
              <NavLink key={enlace.to} to={enlace.to} end={enlace.to === "/"}>
                {texto(enlace)}
              </NavLink>
            ))}
          </nav>

          <div className={styles.usuario}>
            {foto ? (
              <img
                className={styles.foto}
                src={foto}
                alt=""
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className={styles.inicial} aria-hidden="true">
                {nombre.charAt(0).toUpperCase()}
              </span>
            )}
            <span className={styles.nombre} title={nombre}>
              {nombre}
            </span>
            <button type="button" className={styles.salir} onClick={salir}>
              Salir
            </button>
          </div>

          <button
            type="button"
            className={styles.botonMenu}
            aria-label="Menú"
            aria-expanded={menuAbierto}
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            ☰
          </button>

          {menuAbierto && (
            <nav className={styles.menu} aria-label="Menú desplegable">
              {enlaces.map((enlace) => (
                <NavLink
                  key={enlace.to}
                  to={enlace.to}
                  end={enlace.to === "/"}
                  onClick={() => setMenuAbierto(false)}
                >
                  {texto(enlace)}
                </NavLink>
              ))}
            </nav>
          )}
        </>
      ) : (
        <div className={styles.acceso}>
          <Link to="/entrar" className={styles.entrar}>
            Entrar
          </Link>
          <Link to="/registro" className={styles.registrarse}>
            Registrarse
          </Link>
        </div>
      )}
    </header>
  );
}
