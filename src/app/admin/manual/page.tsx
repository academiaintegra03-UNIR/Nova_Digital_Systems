import Link from "next/link";
import type { Metadata } from "next";
import {
  BookA,
  BookOpen,
  Bot,
  CalendarClock,
  ClipboardList,
  Compass,
  CreditCard,
  Gift,
  GraduationCap,
  KeyRound,
  Layers,
  LifeBuoy,
  Map,
  Server,
  ShoppingCart,
  Tag,
  TriangleAlert,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";
import { Figura, Nota, Parrafo, Paso, Pasos, Seccion, Subtitulo, TablaGuia, Ui } from "@/features/admin/manual/manual-ui";
import {
  SeccionAcceso,
  SeccionComoPaga,
  SeccionErrores,
  SeccionGlosario,
  SeccionInfraestructura,
  SeccionSoporte,
  SeccionTutores,
  SeccionWompi,
} from "@/features/admin/manual/secciones-extra";

export const metadata: Metadata = { title: "Manual de uso · Administración" };

const IMG = "/images/manual-admin";

const indice: { parte: string; secciones: { id: string; titulo: string; icon: React.ReactNode }[] }[] = [
  {
    parte: "Primeros pasos",
    secciones: [
      { id: "empezar", titulo: "Cómo moverte por el panel", icon: <Compass /> },
      { id: "roles", titulo: "Quién es quién", icon: <UserCog /> },
      { id: "acceso", titulo: "Entrar, cuentas y contraseñas", icon: <KeyRound /> },
    ],
  },
  {
    parte: "Día a día",
    secciones: [
      { id: "usuarios", titulo: "Usuarios", icon: <Users /> },
      { id: "materias", titulo: "Materias", icon: <BookOpen /> },
      { id: "grupos", titulo: "Grupos", icon: <Layers /> },
      { id: "clases", titulo: "Clases", icon: <CalendarClock /> },
      { id: "tutores", titulo: "Tutores", icon: <GraduationCap /> },
      { id: "prueba-gratuita", titulo: "Prueba gratuita", icon: <Gift /> },
      { id: "dashboard", titulo: "Dashboard de diagnósticos", icon: <ClipboardList /> },
      { id: "alex", titulo: "IA (Álex)", icon: <Bot /> },
    ],
  },
  {
    parte: "Ventas y pagos",
    secciones: [
      { id: "planes", titulo: "Planes", icon: <Tag /> },
      { id: "como-paga", titulo: "Cómo compra un cliente", icon: <ShoppingCart /> },
      { id: "pagos", titulo: "Pagos", icon: <CreditCard /> },
      { id: "wompi", titulo: "Wompi: dónde está el dinero", icon: <Wallet /> },
    ],
  },
  {
    parte: "Parte técnica",
    secciones: [
      { id: "infraestructura", titulo: "Dónde está cada cosa", icon: <Server /> },
      { id: "soporte", titulo: "Soporte: quién atiende qué", icon: <LifeBuoy /> },
    ],
  },
  {
    parte: "Ayuda",
    secciones: [
      { id: "rutas", titulo: "Secciones del sitio", icon: <Map /> },
      { id: "errores", titulo: "Errores comunes", icon: <TriangleAlert /> },
      { id: "glosario", titulo: "Glosario", icon: <BookA /> },
    ],
  },
];

const secciones: { titulo: string; paginas: [string, string][] }[] = [
  {
    titulo: "Inicio y orientación",
    paginas: [
      ["/", "Inicio: qué ofrecemos, metodología, testimonios, recursos y preguntas frecuentes."],
      ["/diagnostico", "Diagnóstico gratuito. Al terminar, la familia recibe su análisis por correo."],
      ["/alex", "Chat con Álex, el asistente que orienta a los visitantes."],
    ],
  },
  {
    titulo: "Programas (menú Programas)",
    paginas: [
      ["/programas", "Todos los programas: primaria, bachillerato y universidad."],
      ["/paises", "Preparación de exámenes por país: Saber 11, PAES, EXANI-II, PAA y otros."],
      ["/colegios", "Metodología y servicios para colegios."],
      ["/alianza-colegios", "Resultados Saber 11 por colegio, con buscador y ficha de cada uno."],
    ],
  },
  {
    titulo: "Planes y compra",
    paginas: [
      ["/planes-precios", "Todos los planes activos y el Preicfes 2027."],
      ["/planes-precios/grupo-reducido", "Preicfes 2027 en grupos de máximo 3 estudiantes."],
      ["/planes-precios/grupos-y-colegios", "Preicfes 2027 en grupos de 4 a 10, precio por estudiante."],
    ],
  },
  {
    titulo: "Nosotros y ayuda (menú Nosotros)",
    paginas: [
      ["/nosotros", "El equipo, con fotos, y los testimonios."],
      ["/faq", "Preguntas frecuentes."],
      ["/contacto", "Formulario de contacto. Los mensajes llegan al correo de soporte."],
      ["/recursos", "Guías, videos y herramientas gratuitas."],
      ["/politica-de-tratamiento-de-datos", "Política de tratamiento de datos personales."],
    ],
  },
  {
    titulo: "Acceso",
    paginas: [["/login", "Inicio de sesión para todos los roles."]],
  },
];

const tareasFrecuentes = [
  { href: "#crear-usuario", titulo: "Crear una cuenta", texto: "Para un estudiante, tutor, acudiente o colegio." },
  { href: "#armar-grupo", titulo: "Armar un grupo con sus clases", texto: "De cero a la primera clase programada." },
  { href: "#crear-plan", titulo: "Crear o cambiar un plan", texto: "Precio, cupos y lo que incluye." },
  { href: "#notificar", titulo: "Dar acceso a la prueba gratuita", texto: "A quien se postuló desde el sitio." },
  { href: "#wompi", titulo: "Ver el dinero en Wompi", texto: "Dónde revisar cada pago real." },
  { href: "#errores", titulo: "Resolver un problema", texto: "Mensajes de error y qué hacer." },
];

export default function ManualAdminPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Bienvenida */}
      <header className="mb-8 rounded-2xl border border-border bg-linear-to-br from-accent to-card p-5 sm:p-7">
        <p className="mb-1 text-xs font-bold tracking-wide text-secondary-foreground uppercase">Manual de uso</p>
        <h2 className="mb-2 text-2xl font-extrabold text-heading sm:text-3xl">Todo lo que puedes hacer desde este panel</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-foreground/85 sm:text-base">
          Aquí creas las cuentas, armas los grupos y sus clases, defines los planes que se venden en el sitio y revisas
          los pagos. Cada parte tiene una imagen de la pantalla y los pasos en orden. No necesitas saber nada técnico.
        </p>

        <h3 className="mt-6 mb-3 text-sm font-bold text-heading">Lo que más se hace</h3>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tareasFrecuentes.map((t) => (
            <li key={t.href}>
              <a
                href={t.href}
                className="block h-full rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <span className="block text-sm font-bold text-heading">{t.titulo} →</span>
                <span className="mt-1 block text-xs text-muted-foreground">{t.texto}</span>
              </a>
            </li>
          ))}
        </ul>
      </header>

      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        {/* Índice: arriba en el celular, fijo a la izquierda en escritorio */}
        <nav aria-label="Contenido del manual" className="lg:sticky lg:top-24 lg:self-start">
          <details className="group rounded-xl border border-border bg-card lg:open:border-0 lg:open:bg-transparent" open>
            <summary className="cursor-pointer list-none px-4 py-3 text-sm font-bold text-heading lg:hidden">
              Contenido <span className="text-muted-foreground group-open:hidden">(mostrar)</span>
            </summary>
            <p className="mb-2 hidden px-3 text-xs font-bold tracking-wide text-muted-foreground uppercase lg:block">
              Contenido
            </p>
            <div className="max-h-[calc(100vh-8rem)] space-y-4 overflow-y-auto px-2 pb-3 lg:px-0">
              {indice.map((grupo) => (
                <div key={grupo.parte}>
                  <p className="mb-1 px-3 text-[11px] font-bold tracking-wide text-secondary-foreground/80 uppercase">
                    {grupo.parte}
                  </p>
                  <ol className="grid gap-0.5">
                    {grupo.secciones.map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-foreground/80 hover:bg-muted hover:text-heading focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground"
                        >
                          {s.icon}
                          {s.titulo}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </details>
        </nav>

        <div className="min-w-0 max-w-3xl space-y-12">
          <Seccion
            id="empezar"
            icon={<Compass />}
            titulo="Cómo moverte por el panel"
            resumen="A la izquierda está el menú con todas las secciones; a la derecha, la pantalla en la que estás."
          >
            <Figura
              src={`${IMG}/01-resumen.webp`}
              ancho={1280}
              alto={760}
              alt="Pantalla de Resumen general: menú lateral a la izquierda y tarjetas con pagos pendientes, usuarios activos, colegios, grupos e ingresos del mes."
              pie="Resumen general: lo primero que ves al entrar."
            />
            <Parrafo>
              <Ui>Resumen general</Ui> te muestra de un vistazo cuántos usuarios, colegios y grupos hay, los ingresos del mes y
              si quedaron pagos sin terminar. Arriba siempre ves el nombre de la sección en la que estás.
            </Parrafo>
            <Parrafo>
              En el <strong>celular</strong> el menú está escondido: tócalo con el botón de la esquina superior izquierda y se
              cierra solo cuando eliges una sección. En el computador, ese mismo botón lo achica para dejar más espacio.
            </Parrafo>
            <Figura
              src={`${IMG}/12-menu-celular.webp`}
              ancho={780}
              alto={1520}
              estrecha
              alt="Panel en un celular con el menú lateral abierto mostrando todas las secciones."
              pie="En el celular, el menú se abre encima de la pantalla."
            />
            <Nota>
              Las tablas con muchas columnas se pueden deslizar hacia los lados con el dedo para ver el resto de la
              información.
            </Nota>
          </Seccion>

          <Seccion
            id="roles"
            icon={<UserCog />}
            titulo="Quién es quién"
            resumen="Cada cuenta tiene un rol. El rol decide qué panel ve la persona cuando inicia sesión."
          >
            <TablaGuia
              columnas={["Rol", "Quién es", "Qué ve al entrar"]}
              filas={[
                ["Estudiante", "Quien toma las clases.", "Sus clases, materias, actividades y resultados."],
                ["Acudiente", "Mamá, papá o responsable de uno o varios estudiantes.", "El avance de sus estudiantes vinculados."],
                ["Colegio", "Una institución con varios estudiantes.", "Sus estudiantes y subgrupos, dentro del cupo de su plan."],
                ["Tutor", "El profesor.", "Su agenda, sus grupos y las actividades por calificar."],
                ["Administrador", "Tú y tu equipo.", "Este panel."],
              ]}
            />
            <Nota tipo="cuidado">
              Una persona tiene un solo rol por correo. Si un acudiente también quiere ser estudiante, necesita otro correo.
            </Nota>
          </Seccion>

          <SeccionAcceso />

          <Seccion
            id="usuarios"
            icon={<Users />}
            titulo="Usuarios"
            resumen="Todas las cuentas de la plataforma. Aquí las creas, las corriges, les asignas un plan o las eliminas."
          >
            <Figura
              src={`${IMG}/02-usuarios.webp`}
              ancho={1280}
              alto={760}
              alt="Lista de usuarios con filtros por rol (Todos, Estudiante, Acudiente, Colegio, Tutor, Administrador) y el botón Crear usuario arriba a la derecha. Los datos personales aparecen difuminados."
              pie="Usuarios. Los filtros de arriba muestran solo un rol. (Datos difuminados en esta imagen.)"
            />

            <Subtitulo>
              <span id="crear-usuario" className="scroll-mt-24">
                Crear una cuenta
              </span>
            </Subtitulo>
            <Pasos>
              <Paso>
                Pulsa <Ui>+ Crear usuario</Ui>.
              </Paso>
              <Paso>
                Escribe el <Ui>Nombre completo</Ui> y el <Ui>Correo</Ui>. Con ese correo la persona iniciará sesión.
              </Paso>
              <Paso>
                Elige el <Ui>Rol</Ui>. Si es un estudiante de un colegio, elige también el <Ui>Colegio</Ui>.
              </Paso>
              <Paso>
                Escribe una <Ui>Contraseña temporal</Ui> de al menos 8 caracteres y pulsa <Ui>Crear usuario</Ui>.
              </Paso>
              <Paso>
                Envíale a la persona su correo, su contraseña y la dirección /login por un canal privado. Ella no puede
                cambiarla sola; si la olvida, le pones una nueva tú.
              </Paso>
            </Pasos>
            <Figura
              src={`${IMG}/03-crear-usuario.webp`}
              ancho={384}
              alto={692}
              estrecha
              alt="Ventana Crear usuario con los campos Nombre completo, Correo, Teléfono, Tipo y número de documento, Contraseña temporal, Rol y Colegio."
              pie="Ventana para crear una cuenta."
            />
            <Nota>
              No tienes que crear cuentas para quienes compran en el sitio: cuando el pago se confirma, la cuenta se crea sola
              y la persona recibe sus datos de acceso por correo.
            </Nota>

            <Subtitulo>Lo que puedes hacer con cada cuenta</Subtitulo>
            <Parrafo>Al final de cada fila hay unos íconos pequeños:</Parrafo>
            <TablaGuia
              columnas={["Ícono", "Para qué sirve"]}
              filas={[
                ["Lápiz", "Corregir nombre, documento, rol o colegio, o ponerle una contraseña nueva si la olvidó."],
                [
                  "Tarjeta",
                  "Asignar un plan a mano (por ejemplo, si pagó por transferencia), cambiar su cupo o su fecha de vencimiento.",
                ],
                ["Papelera", "Eliminar la cuenta. No se puede deshacer, y no puedes eliminar la tuya."],
              ]}
            />
            <Parrafo>
              En la ventana de la tarjeta, <Ui>Cupo personalizado</Ui> sirve para darle a un colegio o acudiente más o menos
              estudiantes de los que trae el plan, y <Ui>Vencimiento</Ui> para fijar hasta cuándo tiene acceso. Si los dejas
              vacíos se usa lo que diga el plan.
            </Parrafo>
          </Seccion>

          <Seccion
            id="materias"
            icon={<BookOpen />}
            titulo="Materias"
            resumen="La lista de materias que se dictan, por ejemplo Matemáticas o Lectura crítica."
          >
            <Parrafo>
              Pulsa <Ui>+ Crear materia</Ui>, escribe el nombre y guarda. Las materias aparecen luego al programar clases. Crea
              cada materia una sola vez y úsala en todos los grupos.
            </Parrafo>
          </Seccion>

          <Seccion
            id="grupos"
            icon={<Layers />}
            titulo="Grupos"
            resumen="Un grupo junta a varios estudiantes con un tutor. Las clases siempre se programan para un grupo."
          >
            <Figura
              src={`${IMG}/04-grupos.webp`}
              ancho={1280}
              alto={760}
              alt="Lista de grupos con columnas Nombre, Tipo, Colegio, Tutor y Estudiantes, y el botón Crear grupo."
              pie="Grupos. (Datos difuminados en esta imagen.)"
            />
            <Subtitulo>
              <span id="armar-grupo" className="scroll-mt-24">
                Armar un grupo con sus clases, de principio a fin
              </span>
            </Subtitulo>
            <Pasos>
              <Paso>
                Revisa que existan las cuentas del <strong>tutor</strong> y de los <strong>estudiantes</strong> en{" "}
                <a href="#usuarios" className="font-semibold text-heading underline underline-offset-4">
                  Usuarios
                </a>
                .
              </Paso>
              <Paso>
                Revisa que exista la <strong>materia</strong> en{" "}
                <a href="#materias" className="font-semibold text-heading underline underline-offset-4">
                  Materias
                </a>
                .
              </Paso>
              <Paso>
                En Grupos pulsa <Ui>+ Crear grupo</Ui>, ponle un nombre (por ejemplo, <em>Preicfes sábados 2027</em>) y elige
                el tutor. Si el grupo es de un colegio, elige también el colegio.
              </Paso>
              <Paso>
                En la fila del grupo, pulsa el ícono de <strong>personas</strong> para agregar estudiantes. Puedes buscarlos
                uno por uno o pulsar <Ui>Agregar todos</Ui> para sumar a todos los de un colegio.
              </Paso>
              <Paso>
                Ve a{" "}
                <a href="#clases" className="font-semibold text-heading underline underline-offset-4">
                  Clases
                </a>{" "}
                y programa la primera.
              </Paso>
            </Pasos>
          </Seccion>

          <Seccion
            id="clases"
            icon={<CalendarClock />}
            titulo="Clases"
            resumen="El calendario de clases en vivo. Los estudiantes ven aquí el enlace para entrar y, después, la grabación."
          >
            <Figura
              src={`${IMG}/05-clases.webp`}
              ancho={1280}
              alto={760}
              alt="Lista de clases con columnas Sesión, Grupo, Materia, Tutor, Fecha y Recursos, y el botón Programar clase."
              pie="Clases. Cada una aparece como Próxima o Pasada."
            />
            <Subtitulo>Programar una clase</Subtitulo>
            <Pasos>
              <Paso>
                Pulsa <Ui>+ Programar clase</Ui>.
              </Paso>
              <Paso>
                Elige el <Ui>Grupo</Ui>, la <Ui>Materia</Ui> y, si quieres, el <Ui>Tutor</Ui> que la dicta.
              </Paso>
              <Paso>
                Escribe el <Ui>Nombre de la sesión</Ui> (por ejemplo, <em>Funciones lineales</em>), la <Ui>Fecha y hora</Ui> y
                la <Ui>Duración (min)</Ui>.
              </Paso>
              <Paso>
                Pega el <Ui>Link de la clase</Ui> de Meet, Zoom o Teams y guarda.
              </Paso>
            </Pasos>
            <Figura
              src={`${IMG}/06-programar-clase.webp`}
              ancho={384}
              alto={638}
              estrecha
              alt="Ventana Programar clase con los campos Grupo, Materia, Tutor, Nombre de la sesión, Fecha y hora, Duración, Link de la clase y Link de la grabación."
              pie="Ventana para programar una clase."
            />
            <Parrafo>
              Cuando termine la clase, pulsa el <strong>lápiz</strong> de esa fila y pega el <Ui>Link de la grabación</Ui>. Los
              estudiantes la verán en su campus.
            </Parrafo>
            <Nota>
              Cuando el envío automático está activado, los estudiantes reciben un recordatorio por correo 24 horas y 1
              hora antes de cada clase. Si no les llega, avísale a soporte técnico.
            </Nota>
          </Seccion>

          <SeccionTutores />

          <Seccion
            id="prueba-gratuita"
            icon={<Gift />}
            titulo="Prueba gratuita"
            resumen="Las personas que pidieron la prueba gratuita Saber 11 desde el aviso que aparece en el sitio."
          >
            <Figura
              src={`${IMG}/10-prueba-gratuita.webp`}
              ancho={1280}
              alto={760}
              alt="Pantalla Prueba gratuita con tarjetas de postulantes, ya notificados y pendientes, un buscador y la lista de postulantes."
              pie="Prueba gratuita. (Datos difuminados en esta imagen.)"
            />
            <Subtitulo>
              <span id="notificar" className="scroll-mt-24">
                Darle acceso a una persona
              </span>
            </Subtitulo>
            <Pasos>
              <Paso>Búscala por nombre, correo, WhatsApp o colegio.</Paso>
              <Paso>
                Pulsa <Ui>Notificar</Ui> y confirma. Se le crea la cuenta y le llega un correo con su contraseña.
              </Paso>
              <Paso>
                Cuando termine la prueba, pulsa <Ui>Ver informe</Ui> para ver su puntaje, cuánto tardó y si salió de la página
                durante la prueba.
              </Paso>
            </Pasos>
            <Nota tipo="cuidado">
              Notificar se hace <strong>una sola vez</strong> por persona: la contraseña no se puede volver a ver ni reenviar.
              Si la pierde, ponle una nueva desde Usuarios con el ícono del lápiz.
            </Nota>
          </Seccion>

          <Seccion
            id="dashboard"
            icon={<ClipboardList />}
            titulo="Dashboard de diagnósticos"
            resumen="Los resultados de quienes presentaron el diagnóstico gratuito del sitio. Sirve para encontrar posibles clientes."
          >
            <Figura
              src={`${IMG}/11-dashboard.webp`}
              ancho={1280}
              alto={760}
              alt="Dashboard con filtros por batería, colegio, fechas y puntaje; tarjetas de totales; tres gráficas y la lista de diagnósticos."
              pie="Dashboard. Los filtros de arriba cambian las cifras y las gráficas."
            />
            <Parrafo>
              Usa los filtros de arriba para ver, por ejemplo, solo un colegio o solo los puntajes bajos de la última semana.
              En la lista de abajo está el contacto del acudiente de cada estudiante para hacerle seguimiento.
            </Parrafo>
          </Seccion>

          <Seccion
            id="alex"
            icon={<Bot />}
            titulo="IA (Álex)"
            resumen="Álex es el asistente que responde preguntas de los visitantes en el sitio. Aquí ves cuánto se usa y si ha fallado."
          >
            <Parrafo>
              Si muchos mensajes aparecen con error, Álex no está respondiendo: avísale a la persona que maneja la parte
              técnica.
            </Parrafo>
          </Seccion>

          <Seccion
            id="planes"
            icon={<Tag />}
            titulo="Planes"
            resumen="Lo que se vende en el sitio: cada plan tiene un precio, a quién está dirigido y qué incluye."
          >
            <Figura
              src={`${IMG}/07-planes.webp`}
              ancho={1280}
              alto={760}
              alt="Lista de planes con columnas Nombre, Tipo, Precio, Cupo y Estado (Activo o Inactivo), y el botón Crear plan."
              pie="Planes. Solo los que dicen Activo se pueden comprar."
            />
            <Parrafo>
              Un plan <strong>activo</strong> aparece en <em>Planes y precios</em> del sitio y se puede pagar en línea. Un
              plan <strong>inactivo</strong> desaparece del sitio, pero quienes ya lo compraron lo conservan.
            </Parrafo>

            <Subtitulo>
              <span id="crear-plan" className="scroll-mt-24">
                Crear un plan
              </span>
            </Subtitulo>
            <Pasos>
              <Paso>
                Pulsa <Ui>+ Crear plan</Ui>.
              </Paso>
              <Paso>Llena los campos usando la guía de abajo.</Paso>
              <Paso>
                Pulsa <Ui>Guardar</Ui>. El plan queda activo y aparece de inmediato en el sitio.
              </Paso>
              <Paso>
                Abre{" "}
                <Link href="/planes-precios" target="_blank" className="font-semibold text-heading underline underline-offset-4">
                  /planes-precios
                </Link>{" "}
                y revisa que se vea como esperabas.
              </Paso>
            </Pasos>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start">
              <TablaGuia
                columnas={["Campo", "Qué escribir"]}
                filas={[
                  ["Nombre", "El nombre que verá el cliente. Ej.: Plan Familiar."],
                  ["Descripción corta", "Una frase bajo el nombre. Ej.: Para hermanos que estudian juntos."],
                  [
                    "Tipo",
                    <>
                      A quién se le vende. <strong>Individual</strong>: el comprador es el estudiante.{" "}
                      <strong>Grupal / familiar</strong>: lo compra un acudiente para varios hijos.{" "}
                      <strong>Institucional</strong>: lo compra un colegio.
                    </>,
                  ],
                  ["Precio (COP)", "Solo números, sin puntos ni signo. Ej.: 350000."],
                  [
                    "Tipo de cobro",
                    "Pago único, Mensual o Prueba gratis. Es informativo: el cobro siempre es un solo pago al comprar.",
                  ],
                  ["Duración (días)", "Cuántos días tiene acceso después de pagar. Vacío = no vence. Ej.: 30 o 180."],
                  [
                    "Cupo de estudiantes",
                    "Solo en grupal e institucional: cuántos estudiantes puede vincular quien compra.",
                  ],
                  ["Período", "Texto que va bajo el precio. Ej.: Pago único · semestre."],
                  ["Insignia", "Opcional. Una etiqueta llamativa. Ej.: Más popular."],
                  [
                    "Grupo / pestaña",
                    "Opcional. Planes con el mismo grupo se muestran juntos en pestañas. Ej.: Grado 10° y Grado 11°.",
                  ],
                  ["Características", "Lo que incluye, una cosa por línea. Cada línea sale con un ✓ en el sitio."],
                ]}
              />
              <Figura
                src={`${IMG}/08-crear-plan.webp`}
                ancho={384}
                alto={882}
                estrecha
                alt="Ventana Crear plan con todos sus campos, desde Nombre hasta Características, y el botón Guardar."
                pie="Ventana para crear un plan."
              />
            </div>

            <Subtitulo>Cambiar el precio o pausar un plan</Subtitulo>
            <Parrafo>
              Usa el <strong>lápiz</strong> para cambiar cualquier dato, y el botón <Ui>Desactivar</Ui> o <Ui>Activar</Ui> para
              quitarlo o volver a mostrarlo en el sitio. Un cambio de precio solo aplica a las compras nuevas.
            </Parrafo>
            <Nota tipo="cuidado">
              Los dos planes del <strong>Preicfes grado 11 · 2027</strong> (Grupo reducido y Grupos y colegios) tienen su
              propia página en el sitio. Puedes cambiarles el precio o las características y la página se actualiza sola, pero
              no les cambies el <strong>tipo</strong>. En <em>Grupos y colegios</em> el precio es <strong>por estudiante</strong>
              : el comprador elige entre 4 y 10 estudiantes y paga el total.
            </Nota>
          </Seccion>

          <SeccionComoPaga />

          <Seccion
            id="pagos"
            icon={<CreditCard />}
            titulo="Pagos"
            resumen="Todos los intentos de compra hechos en el sitio, con su estado. Esta pantalla es solo de consulta."
          >
            <Figura
              src={`${IMG}/09-pagos.webp`}
              ancho={1280}
              alto={760}
              alt="Lista de pagos con columnas Cliente, Plan, Monto, Estado y Fecha, y tarjetas con el total de aprobados y pendientes."
              pie="Pagos. (Datos difuminados en esta imagen.)"
            />
            <Subtitulo>Cómo funciona una compra</Subtitulo>
            <Pasos>
              <Paso>El cliente elige un plan en el sitio, escribe sus datos y pasa a Wompi, la pasarela de pago.</Paso>
              <Paso>Paga con PSE, tarjeta, Nequi o Daviplata.</Paso>
              <Paso>Wompi nos confirma el pago y la plataforma crea su cuenta y activa el plan, sola.</Paso>
              <Paso>El cliente recibe por correo su recibo y, si es nuevo, sus datos para entrar.</Paso>
            </Pasos>
            <TablaGuia
              columnas={["Estado", "Qué significa", "¿Qué hago?"]}
              filas={[
                ["Aprobado", "Pagó y su plan ya está activo.", "Nada."],
                [
                  "Pendiente",
                  "Empezó la compra pero no la terminó, o Wompi aún no confirma.",
                  "Normalmente nada. Si lleva más de un día y el cliente dice que pagó, escríbele a soporte.",
                ],
                ["Rechazado", "El banco no aprobó el pago.", "El cliente puede intentarlo de nuevo."],
                [
                  "Error",
                  "El valor pagado no coincide con el del plan, o falló algo.",
                  "Revisa el caso: llega un aviso al correo de soporte.",
                ],
                ["Anulado", "El pago se reversó.", "Nada; el plan no se activa."],
              ]}
            />
            <Nota>
              Si alguien te paga por transferencia u otro medio, actívale el plan a mano desde{" "}
              <a href="#usuarios" className="font-semibold text-heading underline underline-offset-4">
                Usuarios
              </a>{" "}
              con el ícono de la tarjeta.
            </Nota>
          </Seccion>

          <SeccionWompi />

          <SeccionInfraestructura />

          <SeccionSoporte />

          <Seccion
            id="rutas"
            icon={<Map />}
            titulo="Secciones del sitio"
            resumen="Todas las páginas públicas, en el orden del menú. Puedes copiar cualquier dirección y compartirla con clientes o en redes."
          >
            <Parrafo>
              Arriba de cada página está el menú del sitio: <strong>Programas</strong> y <strong>Nosotros</strong> se abren
              en una lista, y al lado están <strong>Diagnóstico</strong>, <strong>Planes y precios</strong> y{" "}
              <strong>Recursos</strong>. A la derecha, <Ui>Iniciar sesión</Ui> y <Ui>Comenzar ahora</Ui>, que lleva al
              diagnóstico. En el celular, el menú se abre con el botón de tres rayas.
            </Parrafo>
            {secciones.map((grupo) => (
              <div key={grupo.titulo} className="space-y-3">
                <Subtitulo>{grupo.titulo}</Subtitulo>
                <TablaGuia
                  columnas={["Dirección", "Qué hay ahí"]}
                  filas={grupo.paginas.map(([ruta, texto]) => [
                    <Link
                      key={ruta}
                      href={ruta}
                      target="_blank"
                      className="font-mono text-[13px] break-all text-heading underline underline-offset-4"
                    >
                      {ruta}
                    </Link>,
                    texto,
                  ])}
                />
              </div>
            ))}
            <Nota>
              Agrega <code className="rounded bg-muted px-1 font-mono text-xs">/#prueba-gratuita</code> al final de la
              dirección del sitio para que se abra directo el aviso de la prueba gratuita. Sirve para campañas en redes.
            </Nota>
          </Seccion>

          <SeccionErrores />

          <SeccionGlosario />
        </div>
      </div>
    </div>
  );
}
