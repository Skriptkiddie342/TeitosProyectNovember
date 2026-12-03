export const CONTRASENA_MINIMA = 6;

const CORREO = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

function errorCorreo(correo) {
  if (correo.trim() === "") return "Indica tu correo electrónico.";
  return CORREO.test(correo.trim())
    ? null
    : "El correo no es válido: escríbelo como nombre@dominio.es.";
}

function errorContrasena(contrasena) {
  return contrasena.length < CONTRASENA_MINIMA
    ? `La contraseña debe tener al menos ${CONTRASENA_MINIMA} caracteres.`
    : null;
}

function soloErrores(errores) {
  return Object.fromEntries(
    Object.entries(errores).filter(([, error]) => error),
  );
}

export function validarEntrada({ correo, contrasena }) {
  return soloErrores({
    correo: errorCorreo(correo),
    contrasena: errorContrasena(contrasena),
  });
}

export function validarRegistro({ nombre, correo, contrasena, repetida }) {
  return soloErrores({
    nombre: nombre.trim() === "" ? "Indica tu nombre." : null,
    correo: errorCorreo(correo),
    contrasena: errorContrasena(contrasena),
    repetida: repetida === contrasena ? null : "Las contraseñas no coinciden.",
  });
}

export function nombreDe(usuario) {
  const datos = usuario?.user_metadata ?? {};
  return (
    datos.nombre || datos.full_name || datos.name || usuario?.email || ""
  );
}
