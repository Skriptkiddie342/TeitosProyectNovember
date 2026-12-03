import { Link } from "react-router-dom";
import styles from "./Pagina.module.css";

export default function Privacidad() {
  return (
    <article className={styles.detalle}>
      <title>Política de privacidad | Teitos</title>
      <h1 className={styles.titulo}>Política de privacidad</h1>

      <p>
        Teitos es un proyecto académico del ciclo de Desarrollo de Aplicaciones
        Multiplataforma. No es un portal oficial y los datos de las viviendas
        son de ejemplo.
      </p>

      <h2 className={styles.subtitulo}>Qué datos se guardan</h2>
      <p>
        Al crear una cuenta se guardan el nombre, el correo electrónico y la
        contraseña cifrada. Si entras con Google, solo se reciben tu nombre, tu
        correo y tu foto de perfil, y se usan únicamente para identificarte en
        la web.
      </p>
      <p>
        Los datos de las solicitudes que presentes se guardan en Supabase y solo
        puedes verlos tú desde tu cuenta.
      </p>

      <h2 className={styles.subtitulo}>Con quién se comparten</h2>
      <p>No se venden ni se comparten con terceros.</p>

      <h2 className={styles.subtitulo}>Borrar tu cuenta</h2>
      <p>
        Para borrar tu cuenta y todos tus datos, escribe a{" "}
        <a href="mailto:oscarcondecedeira@gmail.com">
          oscarcondecedeira@gmail.com
        </a>
        .
      </p>

      <p>
        <Link to="/" className={styles.volver}>
          Volver al inicio
        </Link>
      </p>
    </article>
  );
}
