-- 6. Cada solicitud pertenece a un usuario

alter table solicitudes
  add column usuario uuid default auth.uid() references auth.users (id) on delete cascade;

create index solicitudes_usuario_idx on solicitudes (usuario);

drop policy if exists "Leer solicitudes" on solicitudes;
drop policy if exists "Crear solicitudes" on solicitudes;
drop policy if exists "Modificar solicitudes" on solicitudes;
drop policy if exists "Retirar solicitudes" on solicitudes;

revoke all on solicitudes from anon;
grant select, insert, update, delete on solicitudes to authenticated;

create policy "Leer mis solicitudes" on solicitudes for select to authenticated
  using ((select auth.uid()) = usuario);
create policy "Crear mis solicitudes" on solicitudes for insert to authenticated
  with check ((select auth.uid()) = usuario);
create policy "Modificar mis solicitudes" on solicitudes for update to authenticated
  using ((select auth.uid()) = usuario) with check ((select auth.uid()) = usuario);
create policy "Retirar mis solicitudes" on solicitudes for delete to authenticated
  using ((select auth.uid()) = usuario);
