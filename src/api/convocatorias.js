import { pedir, pedirUno } from "./api.js";
import { supabase } from "./supabase.js";

export function obtenerConvocatorias(signal, filtros = {}) {
  return pedir(
    supabase.from("convocatorias").select("*").match(filtros).order("id"),
    signal,
  );
}

export function obtenerConvocatoria(id, signal) {
  return pedirUno(
    supabase.from("convocatorias").select("*").eq("id", id),
    signal,
  );
}
