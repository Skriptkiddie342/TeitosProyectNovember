import { useState, useEffect } from "react";
import { obtenerViviendasDeConvocatoria } from "../api/viviendas.js";

export default function useCallDwelling(id) {
  const [viviendas, setViviendas] = useState([]);
  const [estado, setEstado] = useState("cargando");

  useEffect(() => {
    const controller = new AbortController();
    setEstado("cargando");

    obtenerViviendasDeConvocatoria(id, controller.signal)
      .then((data) => {
        setViviendas(data);
        setEstado("ok");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setEstado("error");
      });

    return () => controller.abort();
  }, [id]);

  return { viviendas, estado };
}
