import { useSearchParams } from "react-router-dom";

function esRutaInterna(ruta) {
  return typeof ruta === "string" && /^\/(?![/\\])/.test(ruta);
}

export function rutaConVolver(ruta, volver) {
  return esRutaInterna(volver)
    ? `${ruta}?volver=${encodeURIComponent(volver)}`
    : ruta;
}

export default function useVolver() {
  const [parametros] = useSearchParams();
  const volver = parametros.get("volver");
  return {
    destino: esRutaInterna(volver) ? volver : "/",
    redirigido: esRutaInterna(volver),
    enlace: (ruta) => rutaConVolver(ruta, volver),
  };
}
