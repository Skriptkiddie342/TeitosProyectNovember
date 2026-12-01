import { useState, useEffect } from "react";
import { obtenerConvocatorias } from "../api/convocatorias.js";

export default function useCalls(query = "") {
  const [convocatorias, setConvocatorias] = useState([]);
  const [estado, setEstado] = useState("cargando");

  useEffect(() => {
    const controller = new AbortController();
    const filtros = Object.fromEntries(new URLSearchParams(query));
    setEstado("cargando");

    obtenerConvocatorias(controller.signal, filtros)
      .then((data) => {
        setConvocatorias(data);
        setEstado(data.length === 0 ? "vacio" : "ok");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setEstado("error");
      });

    return () => controller.abort();
  }, [query]);

  return { convocatorias, estado };
}
