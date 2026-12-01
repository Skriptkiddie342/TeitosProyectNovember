# Teitos

Portal de alquiler asequible: una aplicación de una sola página (SPA) hecha con React y Vite para buscar viviendas, consultar convocatorias y presentar una solicitud. Los datos están en [Supabase](https://supabase.com/).

Proyecto 1 de PMDM, 2º DAM.

Hace falta [Node.js](https://nodejs.org/) 22.12 o posterior y un proyecto de Supabase con las tablas `convocatorias`, `viviendas` y `solicitudes`.

```bash
git clone https://github.com/Skriptkiddie342/TeitosProyectNovember.git
cd TeitosProyectNovember
npm install
npm run dev
```

Antes de `npm run dev` hay que crear el fichero `.env.local` (ver abajo). Después, abre <http://localhost:5173>. Para pararlo, `Ctrl + C`.

### Configurar `.env.local`

La aplicación lee la dirección y la clave de Supabase de `.env.local`, en la raíz del proyecto (junto a `package.json`):

```bash
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anon
```

1. En Supabase, abre el proyecto y entra en **Project Settings → API** (o el botón **Connect**).
2. Copia la **Project URL** en `VITE_SUPABASE_URL`.
3. Copia la clave pública (**anon** o **publishable**) en `VITE_SUPABASE_ANON_KEY`. Nunca uses la clave `service_role` o secreta: acaba dentro del código que descarga el navegador.
4. Reinicia `npm run dev`: Vite solo lee `.env.local` al arrancar.

`.env.local` no se sube a Git (lo ignora `*.local` en `.gitignore`), así que cada persona que clone el repositorio tiene que crear el suyo. Las variables tienen que empezar por `VITE_` para que Vite las pase a la aplicación. El cliente se crea en [src/api/supabase.js](src/api/supabase.js).

Las tablas usan los mismos nombres de campo que tenía `db.json`, en camelCase (`convocatoriaId`, `fechaCierre`...). El `id` de `solicitudes` es texto y lo genera Supabase.

### Si algo falla

- **`permission denied for table ...`:** el rol `anon` no tiene permiso sobre las tablas. Ejecuta esto en el **SQL Editor** de Supabase, además de las políticas de Row Level Security:

  ```sql
  grant select on convocatorias, viviendas to anon, authenticated;
  grant select, insert, update, delete on solicitudes to anon, authenticated;
  ```

- **Todas las páginas muestran error de carga:** revisa que `.env.local` existe, que los nombres de las variables están bien escritos y que has reiniciado `npm run dev`.
- **Se cargan los datos pero no se puede enviar, modificar o retirar:** faltan las políticas de `insert`, `update` o `delete` en la tabla `solicitudes`.

## Comandos

| Comando               | Qué hace                                                       |
| --------------------- | -------------------------------------------------------------- |
| `npm run dev`         | Arranca la aplicación                                          |
| `npm run build`       | Genera la versión de producción en `dist/`                     |
| `npm run preview`     | Sirve `dist/` en <http://localhost:4173> (requiere el `build`) |
| `npm run lint`        | Revisa el código con Oxlint                                    |

## Rutas de la aplicación

| Ruta                 | Página                                                                    |
| -------------------- | ------------------------------------------------------------------------- |
| `/`                  | Inicio, con las convocatorias abiertas                                    |
| `/viviendas`         | Buscador: búsqueda, filtros, orden y paginación                           |
| `/viviendas/:id`     | Detalle de una vivienda                                                   |
| `/convocatorias`     | Todas las convocatorias                                                   |
| `/convocatorias/:id` | Detalle de una convocatoria y sus viviendas libres                        |
| `/solicitud`         | Solicitud en cuatro pasos: datos personales, hogar, viviendas y revisión  |
| `/mi-solicitud`      | Solicitudes enviadas: consultar, modificar con el plazo abierto y retirar |
| Cualquier otra       | Página 404                                                                |

El buscador guarda su estado en la URL, así que cualquier búsqueda se puede enlazar:

| Parámetro       | Valores                                                                  |
| --------------- | ------------------------------------------------------------------------ |
| `q`             | Municipio, provincia o referencia                                        |
| `provincia`     | Nombre de la provincia; se puede repetir                                 |
| `personas`      | De 1 a 6 (6 es «6 o más»)                                                |
| `ingresos`      | Ingresos netos anuales del hogar, en euros                               |
| `accesibilidad` | `adaptada`, `practicable`, `sin_adaptar` o `sin_datos`; se puede repetir |
| `rentaMax`      | Renta máxima al mes, en euros                                            |
| `orden`         | `asc` y `desc` (renta), `superficie-asc` y `superficie-desc`             |
| `vista`         | `lista`; sin el parámetro, rejilla                                       |
| `pagina`        | Número de página; sin el parámetro, la 1                                 |

Ejemplo: `/viviendas?provincia=Lugo&personas=2&ingresos=24000&orden=superficie-desc`

## Estructura

```text
docs/              Enunciado
src/
  api/             Peticiones a Supabase. El cliente está en api/supabase.js
  hooks/           Carga de datos, con sus estados de cargando, error y vacío
  components/      Componentes reutilizables
  pages/           Una página por ruta
  context/         Borrador de la solicitud (useReducer y localStorage)
  reglas/          Regla de acceso, validación y plazo de las convocatorias
  utils/           Funciones de apoyo
  styles/          Variables y estilos globales
```

## Publicarla

El proyecto está preparado para Netlify y para Vercel; basta con uno de los dos. Importa el repositorio desde su web y acepta la configuración que detecta: el comando `npm run build` y la carpeta `dist`.

| Servicio | Configuración                |
| -------- | ---------------------------- |
| Netlify  | [netlify.toml](netlify.toml) |
| Vercel   | [vercel.json](vercel.json)   |

Los dos ficheros incluyen la redirección que necesita React Router. Las rutas como `/viviendas/773` no existen como ficheros: sin la redirección, al recargar o abrir un enlace el servicio respondería con su propio 404. Con ella responde siempre con `index.html`, y React Router muestra la página que toca, incluida la 404 de la aplicación.

## Variables en Netlify y Vercel

`.env.local` no se sube al repositorio, así que hay que poner las mismas variables en el servicio antes de publicar:

- **Netlify:** Site configuration → Environment variables.
- **Vercel:** Settings → Environment Variables.

Añade `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con los mismos valores y vuelve a publicar. Vite escribe los valores dentro de la aplicación durante el `build`: si se cambian, hay que volver a publicar.
