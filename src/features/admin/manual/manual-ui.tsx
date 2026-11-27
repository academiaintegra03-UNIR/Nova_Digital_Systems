import Image from "next/image";
import { AlertTriangle, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

/** Bloques visuales del manual del administrador (/admin/manual). */

export function Seccion({
  id,
  icon,
  titulo,
  resumen,
  children,
}: {
  id: string;
  icon: React.ReactNode;
  titulo: string;
  /** Una frase: para qué sirve esta parte del panel. */
  resumen: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-24 border-t border-border pt-10 first:border-t-0 first:pt-0">
      <div className="mb-4 flex items-start gap-3">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground [&_svg]:size-5"
          aria-hidden="true"
        >
          {icon}
        </span>
        <div>
          <h2 id={`${id}-titulo`} className="text-xl font-extrabold text-heading sm:text-2xl">
            {titulo}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:text-base">{resumen}</p>
        </div>
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

export function Subtitulo({ children }: { children: React.ReactNode }) {
  return <h3 className="pt-2 text-base font-extrabold text-heading sm:text-lg">{children}</h3>;
}

export function Parrafo({ children }: { children: React.ReactNode }) {
  return <p className="text-sm leading-relaxed text-foreground/85 sm:text-[15px]">{children}</p>;
}

export function Pasos({ children }: { children: React.ReactNode }) {
  return (
    <ol className="space-y-3 [counter-reset:paso]">
      {children}
    </ol>
  );
}

export function Paso({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative flex gap-3 text-sm leading-relaxed text-foreground/85 [counter-increment:paso] before:flex before:size-7 before:shrink-0 before:items-center before:justify-center before:rounded-full before:bg-primary before:text-xs before:font-bold before:text-primary-foreground before:content-[counter(paso)] sm:text-[15px]">
      <div className="pt-0.5">{children}</div>
    </li>
  );
}

/** Nombre de un botón, campo u opción tal como aparece en pantalla. */
export function Ui({ children }: { children: React.ReactNode }) {
  return (
    <strong className="rounded-md border border-border bg-muted/60 px-1.5 py-0.5 text-[0.92em] font-semibold whitespace-nowrap text-heading">
      {children}
    </strong>
  );
}

export function Nota({ tipo = "consejo", children }: { tipo?: "consejo" | "cuidado"; children: React.ReactNode }) {
  const cuidado = tipo === "cuidado";
  const Icono = cuidado ? AlertTriangle : Lightbulb;
  return (
    <div
      role="note"
      className={cn(
        "flex gap-3 rounded-xl border p-4 text-sm leading-relaxed",
        cuidado ? "border-warning/40 bg-warning-foreground/40" : "border-border bg-accent/60",
      )}
    >
      <Icono className={cn("mt-0.5 size-4 shrink-0", cuidado ? "text-warning" : "text-secondary-foreground")} aria-hidden="true" />
      <div className="text-foreground/90">
        <span className="font-bold text-heading">{cuidado ? "Ten en cuenta: " : "Consejo: "}</span>
        {children}
      </div>
    </div>
  );
}

export function Figura({
  src,
  alt,
  ancho,
  alto,
  pie,
  estrecha = false,
}: {
  src: string;
  alt: string;
  ancho: number;
  alto: number;
  pie: string;
  /** Para capturas de ventanas o del celular: no ocupan todo el ancho. */
  estrecha?: boolean;
}) {
  return (
    <figure className={cn(estrecha && "mx-auto max-w-sm")}>
      <a href={src} target="_blank" rel="noopener noreferrer" className="block rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
        <Image
          src={src}
          alt={alt}
          width={ancho}
          height={alto}
          sizes={estrecha ? "384px" : "(min-width: 1024px) 760px, 100vw"}
          className="h-auto w-full rounded-xl border border-border shadow-[0_18px_40px_-28px_color-mix(in_oklab,var(--oxford)_60%,transparent)]"
        />
        <span className="sr-only">(abre la imagen en tamaño completo)</span>
      </a>
      <figcaption className="mt-2 text-center text-xs text-muted-foreground">{pie}</figcaption>
    </figure>
  );
}

/** Tabla simple de dos o tres columnas que en el celular se lee como tarjetas. */
export function TablaGuia({ columnas, filas }: { columnas: string[]; filas: React.ReactNode[][] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <table className="w-full text-left text-sm">
        <thead className="hidden bg-muted/50 sm:table-header-group">
          <tr>
            {columnas.map((c) => (
              <th key={c} scope="col" className="px-4 py-2.5 font-bold text-heading">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((fila, i) => (
            <tr key={i} className="block border-t border-border p-3 first:border-t-0 sm:table-row sm:p-0 sm:first:border-t">
              {fila.map((celda, j) => (
                <td
                  key={j}
                  className={cn(
                    "block align-top leading-relaxed sm:table-cell sm:px-4 sm:py-3",
                    j === 0 ? "font-semibold text-heading" : "text-foreground/85",
                  )}
                >
                  {j > 0 ? <span className="mr-1 text-xs font-semibold text-muted-foreground sm:hidden">{columnas[j]}:</span> : null}
                  {celda}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
