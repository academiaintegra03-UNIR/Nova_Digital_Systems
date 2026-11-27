import "server-only";
import { createClient } from "@/lib/supabase/server";

export interface PlanDeLanding {
  id: string;
  priceCop: number;
  checkoutHref: string;
}

/**
 * Plan activo detrás de una página de marketing con diseño propio
 * (/planes-precios/grupo-reducido, ...). Devuelve null si el plan no existe
 * o el admin lo desactivó: la página muestra entonces el contacto por
 * WhatsApp en lugar del botón de pago.
 */
export async function getPlanPorSlug(slug: string): Promise<PlanDeLanding | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("plans")
    .select("id, price_cop")
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();

  if (error) {
    console.error(`Failed to load plan "${slug}":`, error.message);
    return null;
  }
  if (!data) return null;

  return { id: data.id, priceCop: data.price_cop, checkoutHref: `/checkout/${data.id}` };
}
