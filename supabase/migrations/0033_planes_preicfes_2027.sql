-- Conecta las páginas del preicfes grado 11 (2027) con el checkout de Wompi.
-- Pegar en Supabase SQL Editor. Requiere 0001..0032 ya aplicadas.
--
-- 1. `plans.slug`: identificador estable para las páginas de marketing que
--    tienen su propio diseño (/planes-precios/grupo-reducido, ...). El id es
--    un uuid distinto en cada base de datos; el slug no.
-- 2. Precio por cupo: el plan de grupos y colegios cobra por estudiante
--    (de `cupos_minimos` a `seat_limit`). El total lo calcula el servidor; el
--    navegador solo envía cuántos estudiantes son.
-- 3. `payments.cupos`: cuántos cupos se pagaron. El webhook lo usa como cupo
--    de la suscripción (subscriptions.seat_limit_override).

alter table public.plans add column slug text unique
  check (slug is null or slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
alter table public.plans add column precio_por_cupo boolean not null default false;
alter table public.plans add column cupos_minimos integer;

alter table public.plans add constraint plans_precio_por_cupo_valido check (
  not precio_por_cupo
  or (seat_limit is not null and cupos_minimos is not null and cupos_minimos between 1 and seat_limit)
);

alter table public.payments add column cupos integer check (cupos is null or cupos > 0);

-- Los dos planes. Precio, nombre y features se editan después desde
-- /admin/planes; el slug no se toca porque lo usan las páginas.
insert into public.plans
  (slug, name, description, type, price_cop, seat_limit, period, badge, features, active, billing_type, precio_por_cupo, cupos_minimos)
values
  (
    'preicfes-11-2027-grupo-reducido',
    'Preicfes grado 11 · Grupo reducido',
    'Saber 11 Calendario A 2027, 100% virtual en vivo, en aulas de máximo 3 estudiantes.',
    'individual',
    1112000,
    null,
    'Programa completo · Calendario A 2027',
    'Premium',
    array[
      'Máximo 3 estudiantes por aula virtual',
      'Horario base consensuado, con flexibilidad ante exámenes del colegio',
      'Simulacros basados en el Diseño Centrado en la Evidencia (ECD)',
      'Mentoría de resiliencia emocional',
      'Revisión socrática 1 a 1 de los errores'
    ],
    true,
    'pago_unico',
    false,
    null
  ),
  (
    'preicfes-11-2027-grupos-colegios',
    'Preicfes grado 11 · Grupos y colegios',
    'Saber 11 Calendario A 2027, 100% virtual en vivo, para grupos de 4 a 10 estudiantes.',
    'institucional',
    888000,
    10,
    'Por estudiante · programa completo',
    null,
    array[
      'De 4 a máximo 10 estudiantes por aula virtual',
      '3 horas semanales de clase en vivo, en 2 sesiones',
      'Simulacro diagnóstico de entrada y simulacro final de salida',
      'Simulacros completos de 4,5 horas cronometrados',
      'Debate argumentativo con un mentor especialista',
      'Inicio: sábado 6 de marzo de 2027'
    ],
    true,
    'pago_unico',
    true,
    4
  )
on conflict (slug) do nothing;
