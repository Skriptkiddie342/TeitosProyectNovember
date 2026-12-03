import { supabase } from "./supabase.js";

const MENSAJES = {
  invalid_credentials: "Correo o contraseña incorrectos",
  user_already_exists: "Ya existe una cuenta con ese correo",
  weak_password: "La contraseña debe tener al menos 6 caracteres",
};

function traducir(error) {
  const mensaje = error.message ?? "";
  if (error.code in MENSAJES) return MENSAJES[error.code];
  if (mensaje.includes("Invalid login credentials")) {
    return MENSAJES.invalid_credentials;
  }
  if (mensaje.includes("User already registered")) {
    return MENSAJES.user_already_exists;
  }
  if (/password/i.test(mensaje) && /(weak|characters|short)/i.test(mensaje)) {
    return MENSAJES.weak_password;
  }
  return "No se pudo completar la operación";
}

async function ejecutar(peticion) {
  let respuesta;
  try {
    respuesta = await peticion;
  } catch {
    throw new Error(traducir({}));
  }
  if (respuesta.error) throw new Error(traducir(respuesta.error));
  return respuesta.data;
}

export function registrarse(nombre, correo, contrasena) {
  return ejecutar(
    supabase.auth.signUp({
      email: correo,
      password: contrasena,
      options: { data: { nombre } },
    }),
  );
}

export function iniciarSesion(correo, contrasena) {
  return ejecutar(
    supabase.auth.signInWithPassword({ email: correo, password: contrasena }),
  );
}

export function entrarConGoogle(volver) {
  return ejecutar(
    supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin + volver },
    }),
  );
}

export function cerrarSesion() {
  return ejecutar(supabase.auth.signOut());
}
