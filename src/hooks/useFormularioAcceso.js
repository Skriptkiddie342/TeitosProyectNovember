import { useState } from "react";

export default function useFormularioAcceso(iniciales, validar, accion) {
  const [datos, setDatos] = useState(iniciales);
  const [intentado, setIntentado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);

  const errores = validar(datos);

  function control(campo) {
    return {
      value: datos[campo],
      onChange: (e) =>
        setDatos((actuales) => ({ ...actuales, [campo]: e.target.value })),
    };
  }

  function errorDe(campo) {
    return intentado ? errores[campo] : undefined;
  }

  async function enviar(e) {
    e.preventDefault();
    if (enviando) return;

    setIntentado(true);
    setError(null);

    const [primero] = Object.keys(errores);
    if (primero) {
      e.currentTarget.querySelector(`[name="${primero}"]`)?.focus();
      return;
    }

    setEnviando(true);
    try {
      await accion(datos);
    } catch (fallo) {
      setError(fallo.message);
    } finally {
      setEnviando(false);
    }
  }

  return { control, errorDe, enviar, enviando, error };
}
