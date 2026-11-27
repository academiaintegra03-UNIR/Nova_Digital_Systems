export interface MiembroEquipo {
  nombre: string;
  cargo: string;
  /** Foto cuadrada en /public/images/equipo, nombrada `nombre-apellido-area.webp`. */
  foto: string;
  bio: string;
  /** El primero se destaca en /nosotros. */
  destacado?: boolean;
}

export const equipo: MiembroEquipo[] = [
  {
    nombre: "Jimmy Alejandro",
    cargo: "Fundador · Diseño de experiencias de aprendizaje",
    foto: "/images/equipo/jimmy-alejandro-fundador.webp",
    bio: "Educador, diseñador de experiencias de aprendizaje y fundador de Nova Digital Studio Systems. Desde 2019 diseña programas híbridos en matemáticas, preparación para exámenes y acceso universitario, combinando acompañamiento humano con tecnología e inteligencia artificial responsable junto a más de 700 estudiantes y sus familias en Colombia.",
    destacado: true,
  },
  {
    nombre: "Anamaria Triviño",
    cargo: "Marketing y contenidos",
    foto: "/images/equipo/anamaria-trivino-marketing.webp",
    bio: "Apoya el desarrollo de estrategias de marketing, la creación de contenidos y el fortalecimiento de la presencia de la marca. Le gusta aprender, asumir nuevos retos y aportar ideas que contribuyan al crecimiento de los proyectos en los que participa.",
  },
  {
    nombre: "Yuliana Park Cobaleda",
    cargo: "Desarrollo de la plataforma",
    foto: "/images/equipo/yuliana-park-cobaleda-desarrollo.webp",
    bio: "Programadora encargada del desarrollo y construcción de la plataforma educativa: crea funcionalidades, interfaces y soluciones digitales que facilitan el aprendizaje, la práctica y el seguimiento del progreso de los estudiantes.",
  },
];
