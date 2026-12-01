import { useState, useEffect } from "react";
import { obtenerVivienda } from "../api/viviendas.js";

export default function useDwelling(id) {
  const [vivienda, setVivienda] = useState(null);
  const [estado, setEstado] = useState("cargando");

  useEffect(() => {
    const controller = new AbortController();
    setEstado("cargando");

    obtenerVivienda(id, controller.signal)
      .then((data) => {
        setVivienda(data);
        setEstado("ok");
      })
      .catch((error) => {
        if (error.name === "AbortError") return;
        setEstado(error.estado === 404 ? "noexiste" : "error");
      });

    return () => controller.abort();
  }, [id]);

  return { vivienda, estado };
}
