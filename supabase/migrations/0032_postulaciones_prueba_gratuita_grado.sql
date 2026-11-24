-- Grado del postulante a la prueba gratuita (9° o 10°): decide qué banco de
-- preguntas presenta. Nullable porque las postulaciones anteriores no lo
-- tienen (todas presentaron el banco actual, el de 10°); el formulario lo
-- exige a partir de ahora. Los valores coinciden con GRADOS_PRUEBA en
-- src/features/marketing/promo-popup-actions.ts.
-- Pegar en Supabase SQL Editor. Requiere 0001..0031 ya aplicadas.

alter table public.postulaciones_prueba_gratuita
  add column grado smallint
    constraint postulaciones_prueba_gratuita_grado_valido check (grado in (9, 10));
