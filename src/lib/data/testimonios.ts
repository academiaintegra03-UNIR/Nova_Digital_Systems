export interface Testimonio {
  cita: string;
  /** Nombre con la inicial del apellido, como lo autorizó la familia. */
  autor: string;
  rol: string;
}

/** Solo testimonios reales y autorizados por el estudiante o su familia. */
export const testimonios: Testimonio[] = [
  {
    cita: "Este año he notado una diferencia grande frente al anterior: ahora trabajamos con videos, simulaciones y nuevos métodos que hacen todo mucho más claro. Como somos pocos estudiantes, se entiende mejor y he podido participar en la mayoría de las clases. Me gustaría seguir el próximo año y contarles a mis compañeros para que también hagan parte de la formación.",
    autor: "José Manuel C.",
    rol: "Estudiante de grado 10°",
  },
];
