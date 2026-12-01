import { pedir, pedirUno } from "./api.js";
import { supabase } from "./supabase.js";

function tabla() {
  return supabase.from("solicitudes");
}

export function obtenerSolicitudes(signal) {
  return pedir(tabla().select("*").order("creada"), signal);
}

export function obtenerSolicitud(id) {
  return pedirUno(tabla().select("*").eq("id", id));
}

export function crearSolicitud(datos) {
  return pedirUno(tabla().insert(datos).select());
}

export function modificarSolicitud(id, datos) {
  return pedirUno(tabla().update(datos).eq("id", id).select());
}

export function marcarSolicitud(id, revisada) {
  return pedirUno(tabla().update({ revisada }).eq("id", id).select());
}

export function retirarSolicitud(id) {
  return pedirUno(tabla().delete().eq("id", id).select());
}
