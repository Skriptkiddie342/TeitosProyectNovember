import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import CallCard from "../components/CallCard.jsx";
import { useSesion } from "../context/SesionContext.jsx";
import useCalls from "../hooks/useCalls.js";
import styles from "./Principal.module.css";
import pagina from "./Pagina.module.css";

// Textos de la sección "Cómo funciona".
const pasos = [
  "Busca una vivienda que se ajuste a lo que necesitas",
  "Consulta la convocatoria abierta de tu provincia",
  "Presenta tu solicitud dentro del plazo",
  "Espera al sorteo y a la adjudicación",
];

function ContenidoConSesion() {
  const { convocatorias, estado } = useCalls("?estado=abierta");

  return (
    <>
      <Hero />

      <section className={styles.seccion}>
        <h2>Convocatorias abiertas</h2>
        {estado === "cargando" && <p>Cargando...</p>}
        {estado === "error" && (
          <p className={styles.error}>
            No se han podido cargar las convocatorias.
          </p>
        )}
        {estado === "vacio" && (
          <p>Ahora mismo no hay convocatorias abiertas.</p>
        )}
        {estado === "ok" && (
          <div className={styles.rejilla}>
            {convocatorias.map((c) => (
              <CallCard key={c.id} convocatoria={c} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function ContenidoSinSesion() {
  return (
    <>
      <Hero mostrarDato={false} />

      <section className={`${styles.seccion} ${styles.invitacion}`}>
        <h2>Accede a todas las viviendas y convocatorias</h2>
        <p>
          Crea una cuenta o entra con la tuya para buscar viviendas,
          consultar las convocatorias abiertas y presentar tu solicitud.
        </p>
        <div className={styles.acciones}>
          <Link to="/registro" className={styles.primario}>
            Crear cuenta
          </Link>
          <Link to="/entrar" className={styles.secundario}>
            Ya tengo cuenta
          </Link>
        </div>
      </section>
    </>
  );
}

// Página de inicio: portada, convocatorias abiertas y pasos a seguir.
export default function Principal() {
  const { usuario, cargando } = useSesion();

  if (cargando) return <p className={pagina.estado}>Cargando…</p>;

  return (
    <>
      <title>Teitos</title>
      {usuario ? <ContenidoConSesion /> : <ContenidoSinSesion />}

      <section className={styles.seccion}>
        <h2>Cómo funciona</h2>
        <ol className={styles.pasos}>
          {pasos.map((paso) => (
            <li key={paso}>{paso}</li>
          ))}
        </ol>
      </section>
    </>
  );
}
