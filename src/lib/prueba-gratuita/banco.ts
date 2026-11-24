import "server-only";
import type { GradoPrueba, ItemPrueba, ItemPruebaPublico, MateriaPrueba, Opcion } from "@/lib/prueba-gratuita/types";
import { toItemPublico } from "@/lib/prueba-gratuita/types";
import matematicasRaw from "@/lib/prueba-gratuita/bancos/matematicas.json";
import lecturaCriticaRaw from "@/lib/prueba-gratuita/bancos/lectura-critica.json";
import cienciasRaw from "@/lib/prueba-gratuita/bancos/ciencias.json";
import socialesRaw from "@/lib/prueba-gratuita/bancos/sociales.json";
import inglesRaw from "@/lib/prueba-gratuita/bancos/ingles.json";
import matematicasG09Raw from "@/lib/prueba-gratuita/bancos/g09/matematicas.json";
import lecturaCriticaG09Raw from "@/lib/prueba-gratuita/bancos/g09/lectura-critica.json";
import cienciasG09Raw from "@/lib/prueba-gratuita/bancos/g09/ciencias.json";
import socialesG09Raw from "@/lib/prueba-gratuita/bancos/g09/sociales.json";
import inglesG09Raw from "@/lib/prueba-gratuita/bancos/g09/ingles.json";
import adaptacionIaG09Raw from "@/lib/prueba-gratuita/bancos/g09/adaptacion-ia.json";

const OPCIONES: Opcion[] = ["A", "B", "C", "D"];

/** La `clave` del JSON se cruza con el comentario del estudiante de esa
 * opción (que en el Excel fuente empieza por "Clave: X") — si alguien
 * edita uno y no el otro, falla al cargar en vez de calificar mal. */
function validarBanco(items: ItemPrueba[]): ItemPrueba[] {
  for (const item of items) {
    if (!OPCIONES.includes(item.clave)) throw new Error(`Ítem ${item.id} con clave inválida: ${item.clave}`);
    if (!item.comentarios[item.clave]?.estudiante.startsWith(`Clave: ${item.clave}`)) {
      throw new Error(`Ítem ${item.id}: la clave ${item.clave} no coincide con sus comentarios.`);
    }
    for (const op of OPCIONES) {
      if (!item.opciones[op]) throw new Error(`Ítem ${item.id} sin la opción ${op}.`);
    }
  }
  return items;
}

/** Forma del "Banco Estandarizado" (los de 9°: un objeto con `preguntas`),
 * distinta a la de los bancos de 10° — solo los campos que se usan. */
interface PreguntaEstandarizada {
  id: string;
  materia: string;
  codigo_prueba: string;
  bloque: number;
  contexto: string | null;
  url_imagenes_en_contexto?: string[];
  recurso_visual?: { url_color?: string } | null;
  enunciado: string;
  opciones: Record<Opcion, string>;
  clave: Opcion;
  curriculo: {
    EBC: string;
    Componente: string;
    Competencia: string;
    Afirmacion: string;
    Evidencia: string;
    Tarea: string;
  };
  clasificacion_cognitiva: {
    Bloom: string;
    Justif_Bloom: string;
    Marzano: string;
    Justif_Marzano: string;
    TAED: number | string;
    Justif_TAED: string;
    Descriptor_Nivel: string;
    Complejidad: string;
    Justif_Complejidad: string;
  };
  /** Clave: "Clave correcta: …"; distractor: "Tipo de trampa: explicación". */
  retroalimentacion_estudiante: Record<Opcion, string>;
  analisis_evaluador: Record<Opcion, string>;
  impacto_directivo?: string;
}

/** Marcador "[Imagen: https://…]" que el banco deja dentro del contexto. */
const MARCADOR_IMAGEN = /\[Imagen:\s*(https?:\/\/[^\]\s]+)\s*\]/gi;

/** "Tipo: explicación" -> ["Tipo", "explicación"]. */
function separar(texto: string): [string, string] {
  const corte = texto.indexOf(": ");
  return corte > 0 ? [texto.slice(0, corte).trim(), texto.slice(corte + 2).trim()] : ["", texto.trim()];
}

/**
 * Convierte un Banco Estandarizado al formato de los bancos de 10°, para
 * que la prueba, la calificación, el informe y el PDF funcionen igual con
 * ambos. Los comentarios se reescriben con las mismas secciones que leen
 * el informe ("Trampa | Como caiste" para el estudiante, "Tipologia |
 * Intencion del error" para el docente).
 */
function desdeEstandarizado(json: unknown): ItemPrueba[] {
  const raw = json as { preguntas: PreguntaEstandarizada[] };
  return raw.preguntas.map((p) => {
    const cog = p.clasificacion_cognitiva;
    // El contexto trae la URL de la imagen como texto; la imagen ya se muestra
    // aparte (imagenUrl), así que el marcador se quita para que no se vea el enlace.
    const contextoOriginal = p.contexto ?? "";
    const urlEnContexto = [...contextoOriginal.matchAll(MARCADOR_IMAGEN)][0]?.[1];
    const contexto = contextoOriginal.replace(MARCADOR_IMAGEN, "").replace(/\n{3,}/g, "\n\n").trim();
    const comentarios = Object.fromEntries(
      OPCIONES.map((op) => {
        const [tipo, explicacion] = separar(p.retroalimentacion_estudiante[op] ?? "");
        const analisis = p.analisis_evaluador[op] ?? "";
        if (op === p.clave) {
          return [
            op,
            { estudiante: `Clave: ${op}. ${explicacion}`, pedagogico: `Clave: ${op} | Intencion: ${analisis}` },
          ];
        }
        const pedagogico = [`Tipologia: ${tipo}`, `Intencion del error: ${analisis}`];
        if (p.impacto_directivo) pedagogico.push(`Tip Tactico para el Docente: ${p.impacto_directivo}`);
        return [op, { estudiante: `Trampa: ${tipo} | Como caiste: ${explicacion}`, pedagogico: pedagogico.join(" | ") }];
      })
    ) as ItemPrueba["comentarios"];

    return {
      id: p.id,
      materia: p.materia,
      unidad: p.codigo_prueba,
      momento: p.bloque,
      ebc: p.curriculo.EBC,
      competencia: p.curriculo.Competencia,
      componente: p.curriculo.Componente,
      afirmacion: p.curriculo.Afirmacion,
      evidencia: p.curriculo.Evidencia,
      tarea: p.curriculo.Tarea,
      bloom: { nivel: cog.Bloom, justificacion: cog.Justif_Bloom },
      marzano: { nivel: cog.Marzano, justificacion: cog.Justif_Marzano },
      taed: { nivel: `Nivel ${cog.TAED}`, justificacion: cog.Justif_TAED },
      descriptor: cog.Descriptor_Nivel,
      complejidad: { nivel: cog.Complejidad, justificacion: cog.Justif_Complejidad },
      imagenUrl: p.url_imagenes_en_contexto?.[0] ?? p.recurso_visual?.url_color ?? urlEnContexto,
      contexto,
      enunciado: p.enunciado,
      opciones: p.opciones,
      clave: p.clave,
      comentarios,
    };
  });
}

/**
 * Bancos por grado y materia. Un grado solo presenta las materias que
 * tiene aquí — para sumar una materia de 9° basta con poner su JSON en
 * bancos/g09/ y agregarla abajo con desdeEstandarizado(). Los JSON viven
 * en src/ y no en public/ para que nadie pueda descargar las claves.
 */
const BANCOS: Record<GradoPrueba, Partial<Record<MateriaPrueba, ItemPrueba[]>>> = {
  10: {
    matematicas: validarBanco(matematicasRaw as ItemPrueba[]),
    "lectura-critica": validarBanco(lecturaCriticaRaw as ItemPrueba[]),
    ciencias: validarBanco(cienciasRaw as ItemPrueba[]),
    sociales: validarBanco(socialesRaw as ItemPrueba[]),
    ingles: validarBanco(inglesRaw as ItemPrueba[]),
  },
  9: {
    matematicas: validarBanco(desdeEstandarizado(matematicasG09Raw)),
    "lectura-critica": validarBanco(desdeEstandarizado(lecturaCriticaG09Raw)),
    ciencias: validarBanco(desdeEstandarizado(cienciasG09Raw)),
    sociales: validarBanco(desdeEstandarizado(socialesG09Raw)),
    ingles: validarBanco(desdeEstandarizado(inglesG09Raw)),
    "adaptacion-ia": validarBanco(desdeEstandarizado(adaptacionIaG09Raw)),
  },
};

export function getMateriasDisponibles(grado: GradoPrueba): MateriaPrueba[] {
  return Object.keys(BANCOS[grado]) as MateriaPrueba[];
}

export function getBancoPrueba(grado: GradoPrueba, materia: MateriaPrueba): ItemPrueba[] {
  return BANCOS[grado][materia] ?? [];
}

export function getBancoPruebaPublico(grado: GradoPrueba, materia: MateriaPrueba): ItemPruebaPublico[] {
  return getBancoPrueba(grado, materia).map(toItemPublico);
}
