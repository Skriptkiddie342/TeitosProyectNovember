import { pedir, pedirTodas, pedirUno, responder } from "./api.js";
import { supabase } from "./supabase.js";

function libres() {
  return supabase
    .from("viviendas")
    .select("*")
    .eq("adjudicada", false)
    .order("id");
}

export function obtenerViviendasLibres(signal) {
  return pedirTodas(libres, signal);
}

export async function contarViviendasLibres(signal) {
  const { count } = await responder(
    supabase
      .from("viviendas")
      .select("*", { count: "exact", head: true })
      .eq("adjudicada", false),
    signal,
  );
  return count;
}

export function obtenerVivienda(id, signal) {
  return pedirUno(supabase.from("viviendas").select("*").eq("id", id), signal);
}

export function obtenerViviendasDeConvocatoria(id, signal) {
  return pedirTodas(
    () =>
      supabase
        .from("viviendas")
        .select("*")
        .eq("convocatoriaId", id)
        .order("id"),
    signal,
  );
}

export async function obtenerViviendas(ids, signal) {
  const unicos = [...new Set(ids.map(String))].filter((id) =>
    /^\d+$/.test(id),
  );
  if (unicos.length === 0) return [];
  return pedir(
    supabase.from("viviendas").select("*").in("id", unicos).order("id"),
    signal,
  );
}
