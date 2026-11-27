import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { testimonios } from "@/lib/data/testimonios";
import { cn } from "@/lib/utils";

/** Iniciales para el avatar: "José Manuel C." -> "JM". */
function iniciales(nombre: string) {
  return nombre
    .split(/\s+/)
    .filter((p) => /^\p{L}{2,}/u.test(p))
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

export function Testimonios({ className }: { className?: string }) {
  if (testimonios.length === 0) return null;
  const unico = testimonios.length === 1;

  return (
    <section aria-label="Testimonios" className={cn("mx-auto max-w-6xl px-4 py-12 sm:px-8", className)}>
      <SectionHeading eyebrow="Testimonios" title="Lo que dicen nuestros estudiantes" align="center" />

      <div className={cn("grid gap-5", unico ? "mx-auto max-w-3xl" : "md:grid-cols-2 lg:grid-cols-3")}>
        {testimonios.map((t) => (
          <figure
            key={t.autor}
            className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_18px_40px_-28px_color-mix(in_oklab,var(--oxford)_50%,transparent)] sm:p-8"
          >
            <Quote className="mb-4 size-8 text-secondary-foreground/60" aria-hidden="true" />
            <blockquote
              className={cn(
                "flex-1 leading-relaxed text-foreground/90",
                unico ? "text-base sm:text-lg" : "text-sm",
              )}
            >
              <p>“{t.cita}”</p>
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-heading"
                aria-hidden="true"
              >
                {iniciales(t.autor)}
              </span>
              <span>
                <span className="block text-sm font-bold text-heading">{t.autor}</span>
                <span className="block text-xs text-muted-foreground">{t.rol}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
