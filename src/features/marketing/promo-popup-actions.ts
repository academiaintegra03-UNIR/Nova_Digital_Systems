"use server";

import { headers } from "next/headers";
import { isRateLimited } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendPostulacionConfirmacionEmail } from "@/lib/email/send-postulacion-emails";
import { sendAvisoSoporte } from "@/lib/email/send-aviso-soporte";
import { normalizarColegio } from "@/lib/validation/colegio";

export interface PostularPruebaGratuitaState {
  error?: string;
  success?: boolean;
}

const RATE_LIMIT = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

/** Grados que pueden presentar la prueba; coincide con el check de 0032. */
const GRADOS_PRUEBA = [9, 10];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function postularPruebaGratuitaAction(
  formData: FormData
): Promise<PostularPruebaGratuitaState> {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const telefono = String(formData.get("telefono") ?? "").trim();
  const colegio = normalizarColegio(formData.get("colegio"));
  const grado = Number(formData.get("grado"));

  if (!nombre || !email || !telefono || !colegio) {
    return { error: "Completa tu nombre, correo, WhatsApp y colegio." };
  }
  if (!GRADOS_PRUEBA.includes(grado)) {
    return { error: "Elige tu grado (9° o 10°)." };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { error: "El correo no es válido." };
  }
  if (telefono.length < 7) {
    return { error: "El número de WhatsApp no es válido." };
  }

  const clientKey = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (await isRateLimited(`postulacion-prueba-gratuita:${clientKey}`, RATE_LIMIT, RATE_LIMIT_WINDOW_MS)) {
    return { error: "Enviaste varias postulaciones seguidas. Espera unos minutos e intenta de nuevo." };
  }

  const admin = createAdminClient();
  const { error } = await admin.from("postulaciones_prueba_gratuita").insert({
    nombre,
    email,
    telefono,
    colegio,
    grado,
  });

  if (error) {
    console.error("Failed to insert postulación prueba gratuita:", error);
    return { error: "No se pudo enviar tu postulación. Intenta de nuevo en un momento." };
  }

  // Best-effort: si el correo falla, la postulación ya quedó guardada, así
  // que no se le muestra error al visitante por esto.
  await sendPostulacionConfirmacionEmail(email, nombre);
  await sendAvisoSoporte({
    asunto: `Nueva postulación a la prueba gratuita — ${nombre}`,
    titulo: "Nueva postulación a la prueba gratuita",
    filas: [
      ["Nombre", nombre],
      ["Correo", email],
      ["WhatsApp", telefono],
      ["Grado", `${grado}°`],
      ["Colegio", colegio],
    ],
    replyTo: email,
    adminPath: "/admin/postulantes",
  });

  return { success: true };
}
