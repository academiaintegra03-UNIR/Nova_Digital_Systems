import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { siteName } from "@/lib/data/home-content";
import { equipo, type MiembroEquipo } from "@/lib/data/equipo";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Testimonios } from "@/features/marketing/testimonios";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Nosotros",
  description: `Conoce al equipo de ${siteName}: educación, contenidos y tecnología al servicio del aprendizaje.`,
};

function TarjetaMiembro({ miembro }: { miembro: MiembroEquipo }) {
  const destacado = miembro.destacado;
  return (
    <article
      className={cn(
        "flex h-full flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-[0_18px_40px_-28px_color-mix(in_oklab,var(--oxford)_50%,transparent)]",
        destacado && "sm:flex-row sm:items-center sm:gap-8 sm:p-8",
      )}
    >
      <Image
        src={miembro.foto}
        alt={`Fotografía de ${miembro.nombre}`}
        width={480}
        height={480}
        sizes={destacado ? "(min-width: 640px) 208px, 128px" : "128px"}
        className={cn(
          "shrink-0 rounded-2xl object-cover ring-1 ring-border",
          destacado ? "size-32 sm:size-52" : "size-32",
        )}
      />
      <div>
        <h3 className={cn("font-extrabold text-heading", destacado ? "text-2xl" : "text-lg")}>{miembro.nombre}</h3>
        <p className="mb-3 text-sm font-bold text-secondary-foreground">{miembro.cargo}</p>
        <p className="text-sm leading-relaxed text-foreground/80">{miembro.bio}</p>
      </div>
    </article>
  );
}

export default function AboutPage() {
  const destacados = equipo.filter((m) => m.destacado);
  const resto = equipo.filter((m) => !m.destacado);

  return (
    <div>
      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-8">
        <h1 className="mb-5 text-3xl font-extrabold text-heading sm:text-4xl">Nosotros</h1>
        <p className="mb-5 text-base leading-relaxed text-foreground/80">
          {siteName} nace de la unión de nuestra experiencia enseñando matemáticas y preparando estudiantes para
          exámenes de admisión en Colombia y otros países de la región. Creemos que razonar bien importa más que
          memorizar, y que la tecnología debe acompañar el aprendizaje, no reemplazar al tutor humano.
        </p>
        <p className="text-base leading-relaxed text-foreground/80">
          No garantizamos puntajes ni admisiones: nuestro compromiso es ofrecer una ruta de estudio clara,
          seguimiento honesto y acompañamiento real para cada estudiante y su familia.
        </p>
      </div>

      <section aria-label="Nuestro equipo" className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
        <SectionHeading
          eyebrow="Equipo"
          title="Las personas detrás de la plataforma"
          description="Educación, contenidos y tecnología trabajando juntos para que cada estudiante avance."
        />
        <div className="space-y-5">
          {destacados.map((m) => (
            <TarjetaMiembro key={m.nombre} miembro={m} />
          ))}
          <div className="grid gap-5 md:grid-cols-2">
            {resto.map((m) => (
              <TarjetaMiembro key={m.nombre} miembro={m} />
            ))}
          </div>
        </div>
      </section>

      <Testimonios className="pt-0" />

      <section className="mx-auto max-w-3xl px-4 pb-14 text-center sm:px-8">
        <h2 className="mb-2 text-xl font-extrabold text-heading">¿Quieres conocernos en una clase?</h2>
        <p className="mb-5 text-sm text-muted-foreground">
          Empieza con el diagnóstico gratuito y te recomendamos la ruta de estudio adecuada.
        </p>
        <Button variant="cta" size="lg" asChild>
          <Link href="/diagnostico">Hacer el diagnóstico gratuito</Link>
        </Button>
      </section>
    </div>
  );
}
