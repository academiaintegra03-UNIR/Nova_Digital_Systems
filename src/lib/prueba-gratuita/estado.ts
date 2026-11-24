import "server-only";
import { createHash } from "node:crypto";
import { cache } from "react";
import { createAdminClient } from "@/lib/supabase/admin";
import { getActiveSubscription } from "@/lib/queries/subscription";
import { getBancoPrueba, getMateriasDisponibles } from "@/lib/prueba-gratuita/banco";
import { gradoPrueba, type GradoPrueba, type ItemPrueba, type MateriaPrueba, type Opcion } from "@/lib/prueba-gratuita/types";
import type { Profile } from "@/lib/types/session";
import type { Incidencia } from "@/lib/diagnostico/types";

/** Opción elegida por ítem, agrupada por materia — forma de la columna
 * `pruebas_gratuitas.respuestas` (ver 0025_pruebas_gratuitas.sql). */
export type RespuestasPrueba = Partial<Record<MateriaPrueba, Record<string, Opcion>>>;

/** Misma bitácora forense del diagnóstico, más la materia en curso. */
export interface IncidenciaPrueba extends Incidencia {
  materia: MateriaPrueba;
}

/** Segundos que tardó en cada materia enviada (ver 0027_pruebas_gratuitas_tiempos.sql). */
export type TiemposPrueba = Partial<Record<MateriaPrueba, number>>;

export interface EstadoPrueba {
  /** Grado de la postulación: decide el banco de preguntas. */
  grado: GradoPrueba;
  respuestas: RespuestasPrueba;
  incidencias: IncidenciaPrueba[];
  tiempos: TiemposPrueba;
  finalizada: boolean;
  finalizadaEn: string | null;
}

/**
 * true para un estudiante cuya cuenta se creó desde /admin/postulantes
 * (postulación con su `profile_id`) y que todavía no tiene matrícula.
 * Esa cuenta solo sirve para la prueba gratuita: mientras la presenta no
 * entra al campus, y al terminarla su panel solo muestra el informe
 * (ver campus/layout.tsx). Si paga un plan individual, deja de
 * ser cuenta de prueba y entra al campus normal.
 *
 * Un postulante cuyo correo ya tenía cuenta (profile_id null en la
 * postulación) no queda restringido — ya era usuario antes.
 */
export const esCuentaPruebaGratuita = cache(async (profile: Profile): Promise<boolean> => {
  if (profile.role !== "estudiante") return false;

  const admin = createAdminClient();
  const { data: postulacion } = await admin
    .from("postulaciones_prueba_gratuita")
    .select("id")
    .eq("profile_id", profile.id)
    .limit(1)
    .maybeSingle();
  if (!postulacion) return false;

  const suscripcion = await getActiveSubscription(profile.id, "individual");
  return !suscripcion;
});

export async function getEstadoPrueba(profileId: string): Promise<EstadoPrueba> {
  const admin = createAdminClient();
  const [{ data }, { data: postulacion }] = await Promise.all([
    admin
      .from("pruebas_gratuitas")
      .select("respuestas, incidencias, tiempos, finalizada_en")
      .eq("profile_id", profileId)
      .maybeSingle(),
    admin
      .from("postulaciones_prueba_gratuita")
      .select("grado")
      .eq("profile_id", profileId)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  return {
    grado: gradoPrueba(postulacion?.grado),
    respuestas: (data?.respuestas ?? {}) as RespuestasPrueba,
    incidencias: (data?.incidencias ?? []) as unknown as IncidenciaPrueba[],
    tiempos: (data?.tiempos ?? {}) as TiemposPrueba,
    finalizada: Boolean(data?.finalizada_en),
    finalizadaEn: data?.finalizada_en ?? null,
  };
}

export interface ResumenIncidencias {
  pestana: number;
  copiaPegado: number;
  conexion: number;
}

const COPIA_PEGADO = new Set(["intento_copia", "intento_corte", "intento_pegado"]);

/** Salidas de pestaña, copiar/cortar/pegar y cortes de internet por
 * separado — pesan distinto (un corte de conexión no es trampa). */
export function resumirIncidencias(incidencias: Incidencia[]): ResumenIncidencias {
  return {
    pestana: incidencias.filter((i) => i.tipo === "pestaña_abandonada").length,
    copiaPegado: incidencias.filter((i) => COPIA_PEGADO.has(i.tipo)).length,
    conexion: incidencias.filter((i) => i.tipo === "conexion_perdida").length,
  };
}

/** Suma de los tiempos guardados; null si la prueba no tiene ninguno
 * (las presentadas antes de que existiera el cronómetro). */
export function tiempoTotal(tiempos: TiemposPrueba): number | null {
  const valores = Object.values(tiempos).filter((s): s is number => typeof s === "number");
  return valores.length ? valores.reduce((acc, s) => acc + s, 0) : null;
}

/**
 * Orden aleatorio de las materias, distinto para cada estudiante pero
 * fijo para el mismo estudiante: se baraja (Fisher–Yates) con una semilla
 * derivada de su id. Así no todos empiezan por la misma materia, y el
 * orden no cambia al recargar ni hay que guardarlo en la base.
 */
export function ordenMaterias(profileId: string, grado: GradoPrueba): MateriaPrueba[] {
  const hash = createHash("sha256").update(`prueba-gratuita:${profileId}`).digest();
  const materias = [...getMateriasDisponibles(grado)];
  for (let i = materias.length - 1; i > 0; i--) {
    const j = hash.readUInt32BE((i * 4) % (hash.length - 3)) % (i + 1);
    [materias[i], materias[j]] = [materias[j], materias[i]];
  }
  return materias;
}

/** Materias que el estudiante todavía no ha enviado, en su orden. */
export function materiasPendientes(
  profileId: string,
  { grado, respuestas }: Pick<EstadoPrueba, "grado" | "respuestas">
): MateriaPrueba[] {
  return ordenMaterias(profileId, grado).filter((materia) => !respuestas[materia]);
}

export interface ResultadoItem {
  item: ItemPrueba;
  elegida: Opcion | null;
  correcta: boolean;
}

export interface ResultadoMateria {
  materia: MateriaPrueba;
  correctas: number;
  total: number;
  porcentaje: number;
  porCompetencia: { competencia: string; correctas: number; total: number }[];
  items: ResultadoItem[];
}

/** Califica contra el banco actual — el puntaje no se guarda en la base. */
export function calcularInforme(respuestas: RespuestasPrueba, grado: GradoPrueba): ResultadoMateria[] {
  return (Object.keys(respuestas) as MateriaPrueba[]).map((materia) => {
    const elegidas = respuestas[materia] ?? {};
    const items = getBancoPrueba(grado, materia).map((item) => {
      const elegida = elegidas[item.id] ?? null;
      return { item, elegida, correcta: elegida === item.clave };
    });

    const competencias = new Map<string, { correctas: number; total: number }>();
    for (const { item, correcta } of items) {
      const acc = competencias.get(item.competencia) ?? { correctas: 0, total: 0 };
      acc.total += 1;
      if (correcta) acc.correctas += 1;
      competencias.set(item.competencia, acc);
    }

    const correctas = items.filter((r) => r.correcta).length;
    return {
      materia,
      correctas,
      total: items.length,
      porcentaje: items.length ? Math.round((correctas / items.length) * 100) : 0,
      porCompetencia: [...competencias].map(([competencia, acc]) => ({ competencia, ...acc })),
      items,
    };
  });
}
