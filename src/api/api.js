const POR_PAGINA = 1000;

function crearError(mensaje, estado) {
  const error = new Error(mensaje);
  error.estado = estado;
  return error;
}

export async function responder(consulta, signal) {
  const respuesta = await (signal ? consulta.abortSignal(signal) : consulta);
  if (signal?.aborted) {
    const error = new Error("Petición cancelada");
    error.name = "AbortError";
    throw error;
  }
  if (respuesta.error) {
    const estado =
      respuesta.error.code === "22P02" ? 404 : respuesta.status || 500;
    throw crearError(respuesta.error.message, estado);
  }
  return respuesta;
}

export async function pedir(consulta, signal) {
  const { data } = await responder(consulta, signal);
  return data;
}

export async function pedirUno(consulta, signal) {
  const data = await pedir(consulta.maybeSingle(), signal);
  if (data === null) throw crearError("No existe", 404);
  return data;
}

export async function pedirTodas(crearConsulta, signal) {
  const filas = [];
  for (let desde = 0; ; desde += POR_PAGINA) {
    const pagina = await pedir(
      crearConsulta().range(desde, desde + POR_PAGINA - 1),
      signal,
    );
    filas.push(...pagina);
    if (pagina.length < POR_PAGINA) return filas;
  }
}
