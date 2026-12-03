import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import BotonGoogle from "../components/BotonGoogle.jsx";
import Campo from "../components/Campo.jsx";
import { registrarse } from "../api/auth.js";
import { useSesion } from "../context/SesionContext.jsx";
import useFormularioAcceso from "../hooks/useFormularioAcceso.js";
import useVolver from "../hooks/useVolver.js";
import { CONTRASENA_MINIMA, validarRegistro } from "../reglas/cuenta.js";
import styles from "./Acceso.module.css";

export default function Registro() {
  const { usuario, cargando } = useSesion();
  const { destino, enlace, redirigido } = useVolver();
  const navegar = useNavigate();
  const [pendiente, setPendiente] = useState(null);
  const { control, errorDe, enviar, enviando, error } = useFormularioAcceso(
    { nombre: "", correo: "", contrasena: "", repetida: "" },
    validarRegistro,
    async ({ nombre, correo, contrasena }) => {
      const { session } = await registrarse(
        nombre.trim(),
        correo.trim(),
        contrasena,
      );
      if (session) navegar(destino, { replace: true });
      else setPendiente(correo.trim());
    },
  );

  if (cargando) return <p className={styles.estado}>Cargando…</p>;
  if (usuario && !enviando) return <Navigate to={destino} replace />;

  if (pendiente) {
    return (
      <section className={styles.tarjeta} aria-labelledby="titulo-acceso">
        <title>Crear cuenta | Teitos</title>
        <h1 id="titulo-acceso" className={styles.titulo}>
          Revisa tu correo
        </h1>
        <p className={styles.aviso}>
          Te hemos enviado un enlace a <strong>{pendiente}</strong> para
          confirmar la cuenta. Después podrás entrar con tu correo y contraseña.
        </p>
        <p className={styles.cambiar}>
          <Link to={enlace("/entrar")}>Ir a Entrar</Link>
        </p>
      </section>
    );
  }

  return (
    <section className={styles.tarjeta} aria-labelledby="titulo-acceso">
      <title>Crear cuenta | Teitos</title>
      <h1 id="titulo-acceso" className={styles.titulo}>
        Crear cuenta
      </h1>

      {redirigido && (
        <p className={styles.aviso} role="status">
          Necesitas una cuenta para ver las viviendas y convocatorias.
        </p>
      )}

      <form className={styles.formulario} noValidate onSubmit={enviar}>
        <Campo
          nombre="nombre"
          etiqueta="Nombre"
          error={errorDe("nombre")}
        >
          {(atributos) => (
            <input
              {...atributos}
              {...control("nombre")}
              type="text"
              autoComplete="name"
              required
            />
          )}
        </Campo>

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
          ayuda={`Al menos ${CONTRASENA_MINIMA} caracteres.`}
          error={errorDe("contrasena")}
        >
          {(atributos) => (
            <input
              {...atributos}
              {...control("contrasena")}
              type="password"
              autoComplete="new-password"
              required
            />
          )}
        </Campo>

        <Campo
          nombre="repetida"
          etiqueta="Repite la contraseña"
          error={errorDe("repetida")}
        >
          {(atributos) => (
            <input
              {...atributos}
              {...control("repetida")}
              type="password"
              autoComplete="new-password"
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
            {enviando ? "Creando cuenta…" : "Crear cuenta"}
          </button>
        </div>
      </form>

      <p className={styles.error} aria-live="assertive">
        {error}
      </p>

      <p className={styles.separador}>o</p>
      <BotonGoogle destino={destino} />

      <p className={styles.cambiar}>
        ¿Ya tienes cuenta? <Link to={enlace("/entrar")}>Entra</Link>
      </p>
    </section>
  );
}
