import { useState, useEffect } from "react";
import { obtenerConvocatoria } from "../api/convocatorias.js";

export default function useCall(id) {
  const [convocatoria, setConvocatoria] = useState(null);
  const [estado, setEstado] = useState("cargando");

  useEffect(() => {
    const controller = new AbortController();
    setEstado("cargando");

    obtenerConvocatoria(id, controller.signal)
      .then((data) => {
        setConvocatoria(data);
        setEstado("ok");
      })
      .catch((error) => {
        if (error.name === "AbortError") return;
        setEstado(error.estado === 404 ? "noexiste" : "error");
      });

    return () => controller.abort();
  }, [id]);

  return { convocatoria, estado };
}
