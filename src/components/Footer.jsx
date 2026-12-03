import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

// Pie de página.
function Footer() {
  return (
    <footer className={styles.footer}>
      <p>Portal de Vivienda Pública</p>
      <Link to="/privacidad" className={styles.enlace}>
        Privacidad
      </Link>
    </footer>
  );
}

export default Footer;
