import { Link, Navigate, useNavigate } from "react-router-dom";
import BotonGoogle from "../components/BotonGoogle.jsx";
import Campo from "../components/Campo.jsx";
import { iniciarSesion } from "../api/auth.js";
import { useSesion } from "../context/SesionContext.jsx";
import useFormularioAcceso from "../hooks/useFormularioAcceso.js";
import useVolver from "../hooks/useVolver.js";
import { validarEntrada } from "../reglas/cuenta.js";
import styles from "./Acceso.module.css";

export default function Entrar() {
  const { usuario, cargando } = useSesion();
  const { destino, enlace, redirigido } = useVolver();
  const navegar = useNavigate();
  const { control, errorDe, enviar, enviando, error } = useFormularioAcceso(
    { correo: "", contrasena: "" },
    validarEntrada,
    async ({ correo, contrasena }) => {
      await iniciarSesion(correo.trim(), contrasena);
      navegar(destino, { replace: true });
    },
  );

  if (cargando) return <p className={styles.estado}>Cargando…</p>;
  if (usuario && !enviando) return <Navigate to={destino} replace />;

  return (
    <section className={styles.tarjeta} aria-labelledby="titulo-acceso">
      <title>Entrar | Teitos</title>
      <h1 id="titulo-acceso" className={styles.titulo}>
        Entrar
      </h1>

      {redirigido && (
        <p className={styles.aviso} role="status">
          Necesitas una cuenta para ver las viviendas y convocatorias.
        </p>
      )}

      <form className={styles.formulario} noValidate onSubmit={enviar}>
        <Campo
          nombre="correo"
          etiqueta="Correo electrónico"
          error={errorDe("correo")}
        >
          {(atributos) => (
            <input
              {...atributos}
              {...control("correo")}
              type="email"
              autoComplete="email"
              required
            />
          )}
        </Campo>

        <Campo
          nombre="contrasena"
          etiqueta="Contraseña"
          error={errorDe("contrasena")}
        >
          {(atributos) => (
            <input
              {...atributos}
              {...control("contrasena")}
              type="password"
              autoComplete="current-password"
              required
            />
          )}
        </Campo>

        <div className={styles.opciones}>
          <button
            type="submit"
            className={styles.primario}
            disabled={enviando}
          >
            {enviando ? "Entrando…" : "Entrar"}
          </button>
        </div>
      </form>

      <p className={styles.error} aria-live="assertive">
        {error}
      </p>

      <p className={styles.separador}>o</p>
      <BotonGoogle destino={destino} />

      <p className={styles.cambiar}>
        ¿No tienes cuenta? <Link to={enlace("/registro")}>Crea una</Link>
      </p>
    </section>
  );
}
