import Link from "next/link";
import { Lock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface InscripcionCtaProps {
  /** Checkout del plan; null si el plan no está activo en la base de datos. */
  checkoutHref: string | null;
  whatsappLink: string | null;
  label: string;
}

/**
 * Una sola acción principal por plan: pagar en línea. WhatsApp queda como
 * enlace de texto para dudas, o como acción principal solo si el plan no se
 * puede pagar en línea todavía.
 */
export function InscripcionCta({ checkoutHref, whatsappLink, label }: InscripcionCtaProps) {
  if (checkoutHref) {
    return (
      <div className="space-y-3">
        <Button variant="cta" size="lg" className="w-full" asChild>
          <Link href={checkoutHref}>
            <Lock aria-hidden="true" /> {label}
          </Link>
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Pago seguro con Wompi: PSE, tarjetas, Nequi y Daviplata. Recibes tu recibo y tus datos de acceso por
          correo.
        </p>
        {whatsappLink ? (
          <p className="text-center text-sm text-muted-foreground">
            ¿Tienes dudas antes de pagar?{" "}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-heading underline-offset-4 hover:underline"
            >
              Escríbenos por WhatsApp
              <span className="sr-only"> (se abre en otra pestaña)</span>
            </a>
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <Button variant="cta" size="lg" className="w-full" asChild>
      {whatsappLink ? (
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <MessageCircle aria-hidden="true" /> Inscribirme por WhatsApp
          <span className="sr-only">(se abre en otra pestaña)</span>
        </a>
      ) : (
        <Link href="/contacto">Inscribirme</Link>
      )}
    </Button>
  );
}
