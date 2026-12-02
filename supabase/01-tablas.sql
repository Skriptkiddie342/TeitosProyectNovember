-- 1. Tablas de Teitos

create table convocatorias (
  id integer primary key,
  codigo text not null unique,
  provincia text not null,
  estado text not null check (estado in ('abierta', 'cerrada', 'resuelta')),
  "fechaApertura" date not null,
  "fechaCierre" date not null,
  sorteo date,
  unidades integer not null,
  "rentaDesde" integer
);

create table viviendas (
  id integer primary key,
  referencia text not null unique,
  "convocatoriaId" integer not null references convocatorias(id),
  provincia text not null,
  municipio text not null,
  "codigoPostal" text not null,
  tipologia text not null,
  dormitorios integer not null,
  superficie integer not null,
  renta integer not null,
  planta integer not null,
  ascensor boolean not null,
  accesibilidad text check (accesibilidad in ('adaptada', 'practicable', 'sin_adaptar')),
  eficiencia text not null,
  adjudicada boolean not null default false,
  descripcion text
);

create index viviendas_convocatoria_idx on viviendas ("convocatoriaId");
create index viviendas_adjudicada_idx on viviendas (adjudicada);

create table solicitudes (
  id text primary key default gen_random_uuid()::text,
  nombre text,
  dni text,
  telefono text,
  correo text,
  personas integer not null check (personas between 1 and 8),
  ingresos integer not null check (ingresos > 0),
  fecha date not null,
  "movilidadReducida" boolean not null default false,
  mascotas boolean not null default false,
  necesidades text not null default '',
  observaciones text not null default '',
  viviendas text[] not null check (cardinality(viviendas) > 0),
  revisada boolean not null default false,
  creada timestamptz not null default now()
);

-- 2. Permisos (Row Level Security)

alter table convocatorias enable row level security;
alter table viviendas enable row level security;
alter table solicitudes enable row level security;

create policy "Leer convocatorias" on convocatorias for select to anon, authenticated using (true);
create policy "Leer viviendas" on viviendas for select to anon, authenticated using (true);

create policy "Leer solicitudes" on solicitudes for select to anon, authenticated using (true);
create policy "Crear solicitudes" on solicitudes for insert to anon, authenticated with check (true);
create policy "Modificar solicitudes" on solicitudes for update to anon, authenticated using (true) with check (true);
create policy "Retirar solicitudes" on solicitudes for delete to anon, authenticated using (true);
