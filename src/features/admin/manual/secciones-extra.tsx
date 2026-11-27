import "server-only";
import Link from "next/link";
import { BookA, GraduationCap, KeyRound, LifeBuoy, Server, ShoppingCart, TriangleAlert, Wallet } from "lucide-react";
import { getWhatsAppDisplayNumber } from "@/lib/whatsapp";
import { Figura, Nota, Parrafo, Paso, Pasos, Seccion, Subtitulo, TablaGuia, Ui } from "@/features/admin/manual/manual-ui";
import { cn } from "@/lib/utils";

const IMG = "/images/manual-admin";

const enlace = "font-semibold text-heading underline underline-offset-4";

function Externo({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={enlace}>
      {children}
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  );
}

function Estado({ ok, si = "Configurado", no = "Falta configurar" }: { ok: boolean; si?: string; no?: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-0.5 text-xs font-bold whitespace-nowrap",
        ok ? "bg-success-foreground text-success" : "bg-warning-foreground text-warning",
      )}
    >
      {ok ? si : no}
    </span>
  );
}

/**
 * Datos del entorno que cambian entre local y producción. Se leen en el
 * servidor al mostrar la página (nunca quedan escritos en el código, que es
 * público) y solo se exponen valores no secretos.
 */
function leerEntorno() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || null;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const supabaseRef = /^https:\/\/([a-z0-9]+)\.supabase\.co/.exec(supabaseUrl)?.[1] ?? null;
  const wompiKey = process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY?.trim() ?? "";
  const wompiAmbiente = wompiKey.startsWith("pub_prod_")
    ? "produccion"
    : wompiKey.startsWith("pub_test_")
      ? "pruebas"
      : null;
  return {
    siteUrl,
    supabaseRef,
    wompiAmbiente,
    wompiWebhook: Boolean(process.env.WOMPI_EVENTS_SECRET),
    correoSoporte: process.env.CONTACT_EMAIL_TO || null,
    remitente: process.env.RESEND_FROM_EMAIL || null,
    resend: Boolean(process.env.RESEND_API_KEY),
    gemini: Boolean(process.env.GEMINI_API_KEY),
    cron: Boolean(process.env.CRON_SECRET),
    whatsapp: getWhatsAppDisplayNumber(),
  };
}

/* ───────────────────────── Primeros pasos ───────────────────────── */

export function SeccionAcceso() {
  return (
    <Seccion
      id="acceso"
      icon={<KeyRound />}
      titulo="Entrar, cuentas y contraseñas"
      resumen="Todos entran por la misma página con su correo y su contraseña. La plataforma los lleva solos a su panel."
    >
      <Figura
        src={`${IMG}/13-login.webp`}
        ancho={1280}
        alto={760}
        alt="Página de inicio de sesión con los campos Correo y Contraseña y el botón Iniciar sesión."
        pie="La página de inicio de sesión: /login"
      />
      <Subtitulo>A dónde llega cada persona</Subtitulo>
      <TablaGuia
        columnas={["Rol", "Su panel", "Lo que encuentra"]}
        filas={[
          ["Administrador", "/admin", "Este panel."],
          ["Tutor", "/tutores", "Agenda, materias, actividades por calificar e informes."],
          ["Estudiante", "/campus", "Sus clases, materias, diagnóstico, resultados y el tutor con IA."],
          ["Acudiente", "/acudientes", "Sus estudiantes vinculados."],
          ["Colegio", "/colegios-panel", "Sus estudiantes y subgrupos."],
        ]}
      />
      <Parrafo>
        Si alguien intenta abrir un panel que no es el suyo, la plataforma lo devuelve al suyo. Para salir, cada quien
        pulsa su nombre o sus iniciales arriba a la derecha.
      </Parrafo>

      <Subtitulo>
        <span id="como-se-crean" className="scroll-mt-24">
          De dónde salen las cuentas
        </span>
      </Subtitulo>
      <TablaGuia
        columnas={["Cómo se crea", "Qué rol recibe", "¿Cómo le llega la contraseña?"]}
        filas={[
          ["Tú, desde Usuarios", "El que elijas", "Se la envías tú."],
          ["Una compra pagada en el sitio", "Según el plan: estudiante, acudiente o colegio", "Por correo, automática."],
          ["Tú notificas a un postulante de la prueba gratuita", "Estudiante", "Por correo, automática."],
          ["Un colegio desde su panel", "Estudiante de ese colegio", "Se la da el colegio."],
          ["Un acudiente al crear a su hijo o hija", "Estudiante vinculado", "Se la da el acudiente."],
          ["Un colegio al invitar a un acudiente", "Acudiente", "Se la da el colegio."],
        ]}
      />

      <Subtitulo>Contraseñas</Subtitulo>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/85 sm:text-[15px]">
        <li>Deben tener al menos 8 caracteres. Mezcla letras, números y un símbolo.</li>
        <li>Nadie puede ver una contraseña guardada, ni siquiera tú: solo se pueden cambiar.</li>
        <li>
          Las personas <strong>no pueden cambiar su propia contraseña</strong> ni recuperarla solas. Si alguien la olvida,
          ve a <Ui>Usuarios</Ui>, pulsa el lápiz de su cuenta, escribe una <Ui>Nueva contraseña</Ui> (o usa el botón para
          generar una) y guárdala.
        </li>
        <li>Envíala por un canal privado, como WhatsApp directo, nunca en un grupo.</li>
      </ul>
      <Nota tipo="cuidado">
        Tu propia contraseña de administrador da acceso a todos los datos. No la compartas: si otra persona necesita entrar
        al panel, créale su propia cuenta de administrador.
      </Nota>
    </Seccion>
  );
}

/* ───────────────────────── Operación diaria ───────────────────────── */

export function SeccionTutores() {
  return (
    <Seccion
      id="tutores"
      icon={<GraduationCap />}
      titulo="Tutores"
      resumen="Los profesores tienen su propio panel. Solo ven los grupos que tú les asignas."
    >
      <Subtitulo>Darle acceso a un tutor nuevo</Subtitulo>
      <Pasos>
        <Paso>
          En <Ui>Usuarios</Ui> pulsa <Ui>+ Crear usuario</Ui> y elige el rol <Ui>Tutor</Ui>.
        </Paso>
        <Paso>
          En <Ui>Grupos</Ui>, abre con el lápiz cada grupo que va a dictar y elígelo como <Ui>Tutor</Ui>.
        </Paso>
        <Paso>Envíale su correo, su contraseña y la dirección /login.</Paso>
      </Pasos>
      <Subtitulo>Lo que hace el tutor en su panel</Subtitulo>
      <TablaGuia
        columnas={["Sección", "Para qué la usa"]}
        filas={[
          ["Agenda", "Ver sus próximas clases y entrar a ellas."],
          [
            "Materias",
            "Entrar a cada grupo y materia: programar clases de sus grupos, publicar actividades y recursos, el foro y un asistente con IA.",
          ],
          ["Actividades por calificar", "Revisar las entregas y poner nota de 0.0 a 5.0 con un comentario."],
          ["Informes", "Ver entregas y promedios por grupo y descargarlos en Excel (CSV)."],
          ["Estudiantes asignados y Mensajes", "Todavía muestran datos de ejemplo: no los uses."],
        ]}
      />
      <Nota>
        Si un tutor dice que no ve un grupo, revisa que esté elegido como tutor en ese grupo. Un tutor no puede ver ni
        cambiar grupos de otros tutores.
      </Nota>
    </Seccion>
  );
}

/* ───────────────────────── Ventas y pagos ───────────────────────── */

export function SeccionComoPaga() {
  return (
    <Seccion
      id="como-paga"
      icon={<ShoppingCart />}
      titulo="Cómo compra un cliente"
      resumen="Lo que vive la familia o el colegio desde que ve el plan hasta que recibe su acceso. Útil para guiarlos por WhatsApp."
    >
      <Pasos>
        <Paso>
          Entra a <strong>Planes y precios</strong> y abre el plan que le interesa.
        </Paso>
        <Paso>
          Pulsa el botón de pago del plan, por ejemplo <Ui>Inscribirme y pagar</Ui>.
        </Paso>
        <Figura
          src={`${IMG}/14-plan-pagina.webp`}
          ancho={1280}
          alto={760}
          alt="Página del plan Grupos y colegios con el precio por estudiante, lo que incluye y el botón Inscribir estudiantes y pagar."
          pie="Cada plan tiene un solo botón de pago. Debajo, un enlace a WhatsApp para dudas."
        />
        <Paso>
          Escribe sus datos. En los planes por estudiante elige también cuántos inscribe y ve el total. Acepta la política
          de datos y pulsa <Ui>Continuar al pago seguro</Ui>.
        </Paso>
        <Figura
          src={`${IMG}/15-checkout.webp`}
          ancho={1280}
          alto={760}
          alt="Página Confirma tu inscripción con el resumen del plan a la izquierda y el formulario de datos a la derecha."
          pie="La página de inscripción, antes de pasar a Wompi."
        />
        <Paso>Lo llevamos a Wompi, donde paga con PSE, tarjeta débito o crédito, Nequi o Daviplata.</Paso>
        <Paso>
          Al terminar vuelve a nuestra página con su recibo, que puede descargar en PDF. También le llegan por correo el
          recibo y, si es nuevo, su usuario y contraseña.
        </Paso>
      </Pasos>
      <Nota>
        El correo que escribe al pagar es con el que entrará a la plataforma. Si lo escribe mal, no recibirá su acceso:
        corrígelo tú en Usuarios.
      </Nota>
      <Nota tipo="cuidado">
        Nosotros nunca vemos ni guardamos los datos de la tarjeta o de la cuenta bancaria: eso lo maneja Wompi.
      </Nota>
    </Seccion>
  );
}

export function SeccionWompi() {
  const e = leerEntorno();
  return (
    <Seccion
      id="wompi"
      icon={<Wallet />}
      titulo="Wompi: dónde está el dinero"
      resumen="Wompi es la empresa que cobra. Ahí ves cada transacción con su detalle y el dinero que te van a girar."
    >
      <TablaGuia
        columnas={["Dato", "Valor"]}
        filas={[
          ["Panel de Wompi", <Externo key="w" href="https://comercios.wompi.co">comercios.wompi.co</Externo>],
          [
            "Modo en que está este sitio",
            e.wompiAmbiente === "produccion" ? (
              <Estado key="a" ok si="Producción: cobros reales" />
            ) : e.wompiAmbiente === "pruebas" ? (
              <Estado key="a" ok={false} no="Pruebas: no se cobra dinero real" />
            ) : (
              <Estado key="a" ok={false} no="Sin llaves de Wompi" />
            ),
          ],
          [
            "Confirmación automática de pagos",
            <span key="c" className="space-y-1">
              <Estado ok={e.wompiWebhook} si="Llave configurada" />
              {e.siteUrl ? (
                <span className="mt-1 block font-mono text-xs break-all">{e.siteUrl}/api/webhooks/wompi</span>
              ) : null}
            </span>,
          ],
        ]}
      />
      <Subtitulo>Ver los pagos en Wompi</Subtitulo>
      <Pasos>
        <Paso>
          Entra a <Externo href="https://comercios.wompi.co">comercios.wompi.co</Externo> con la cuenta del negocio.
        </Paso>
        <Paso>
          Revisa que estés en el modo correcto: <strong>producción</strong> para los pagos reales, <strong>pruebas</strong>{" "}
          para los ensayos.
        </Paso>
        <Paso>
          Abre la sección de <strong>transacciones</strong>. Cada pago tiene una <strong>referencia</strong> que empieza
          por <code className="rounded bg-muted px-1 font-mono text-xs">ai-</code>: es la misma que ves en nuestra
          sección <Ui>Pagos</Ui>, así puedes cruzar los dos.
        </Paso>
      </Pasos>
      <Parrafo>
        Nuestra sección <Ui>Pagos</Ui> sirve para saber a quién se le activó qué. Para saber cuánto dinero entró, cuándo te
        lo giran y las comisiones, usa siempre el panel de Wompi.
      </Parrafo>
      <Nota tipo="cuidado">
        Para que los pagos activen los planes solos, en Wompi debe estar configurada la <strong>URL de eventos</strong> con
        la dirección de arriba, en el mismo modo (pruebas o producción) que usa el sitio. Si cambias de pruebas a
        producción, hay que cambiar también las llaves en Vercel: pídeselo a soporte técnico.
      </Nota>
    </Seccion>
  );
}

/* ───────────────────────── Parte técnica ───────────────────────── */

export function SeccionInfraestructura() {
  const e = leerEntorno();
  return (
    <Seccion
      id="infraestructura"
      icon={<Server />}
      titulo="Dónde está cada cosa"
      resumen="Los servicios en los que funciona la plataforma, para qué sirve cada uno y dónde se administra."
    >
      <TablaGuia
        columnas={["Servicio", "Para qué sirve", "Dónde se administra"]}
        filas={[
          [
            "GitHub",
            <>
              Guarda el código de la plataforma. El repositorio principal es{" "}
              <strong>academiaintegra03-UNIR/Nova_Digital_Systems</strong>, y es <strong>público</strong>: cualquiera puede
              leer el código (no las contraseñas ni los datos).
            </>,
            <Externo key="g" href="https://github.com/academiaintegra03-UNIR/Nova_Digital_Systems">
              github.com/academiaintegra03-UNIR
            </Externo>,
          ],
          [
            "Vercel",
            <>
              Publica el sitio en internet{e.siteUrl ? <> en <strong>{e.siteUrl.replace(/^https?:\/\//, "")}</strong></> : null}.
              Ahí también se guardan las llaves secretas (variables de entorno).
            </>,
            <Externo key="v" href="https://vercel.com/dashboard">vercel.com</Externo>,
          ],
          [
            "Dominio",
            "El nombre soberanocognitivo.com. Sus servidores de nombres (DNS) son de Hostinger.",
            <Externo key="h" href="https://hpanel.hostinger.com">hpanel.hostinger.com</Externo>,
          ],
          [
            "Supabase",
            <>
              La base de datos y las cuentas de usuario. Aquí está todo: usuarios, grupos, clases, planes y pagos.
              {e.supabaseRef ? (
                <>
                  {" "}
                  Proyecto: <code className="font-mono text-xs">{e.supabaseRef}</code>.
                </>
              ) : null}
            </>,
            <Externo
              key="s"
              href={e.supabaseRef ? `https://supabase.com/dashboard/project/${e.supabaseRef}` : "https://supabase.com/dashboard"}
            >
              supabase.com
            </Externo>,
          ],
          ["Wompi", "Cobra los pagos y te gira el dinero.", <Externo key="w" href="https://comercios.wompi.co">comercios.wompi.co</Externo>],
          [
            "Resend",
            <>
              Envía los correos automáticos: recibos, accesos, recordatorios.
              {e.remitente ? (
                <>
                  {" "}
                  Salen desde <strong>{e.remitente}</strong>.
                </>
              ) : null}{" "}
              <Estado ok={e.resend} />
            </>,
            <Externo key="r" href="https://resend.com/emails">resend.com</Externo>,
          ],
          [
            "Google Gemini",
            <>
              La inteligencia artificial de Álex, el análisis del diagnóstico y los asistentes de estudio.{" "}
              <Estado ok={e.gemini} />
            </>,
            <Externo key="ai" href="https://aistudio.google.com">aistudio.google.com</Externo>,
          ],
          [
            "Recordatorios de clase",
            <>
              Una tarea programada dentro de Supabase avisa a los estudiantes antes de cada clase.{" "}
              <Estado ok={e.cron} si="Llave configurada" />
            </>,
            "Supabase → Cron",
          ],
          [
            "WhatsApp",
            e.whatsapp ? `El botón de WhatsApp del sitio lleva al ${e.whatsapp}.` : "Sin número configurado.",
            "Se cambia en Vercel",
          ],
        ]}
      />
      <Nota tipo="cuidado">
        Las llaves de estos servicios son como las llaves de la oficina: nunca las pegues en un chat, un correo ni en el
        código. Solo viven en Vercel y en el archivo de configuración del computador de quien desarrolla.
      </Nota>

      <Subtitulo>Cómo se publica un cambio en el sitio</Subtitulo>
      <Pasos>
        <Paso>Quien desarrolla hace el cambio en su computador y lo prueba.</Paso>
        <Paso>Lo sube a GitHub, a la rama principal (main).</Paso>
        <Paso>Vercel lo detecta y publica la nueva versión en unos minutos.</Paso>
        <Paso>
          Si el cambio toca la base de datos, antes se aplica el cambio correspondiente en Supabase. Si se olvida, aparecen
          errores al guardar.
        </Paso>
      </Pasos>
    </Seccion>
  );
}

export function SeccionSoporte() {
  const e = leerEntorno();
  return (
    <Seccion
      id="soporte"
      icon={<LifeBuoy />}
      titulo="Soporte: quién atiende qué"
      resumen="A quién acude cada persona cuando tiene un problema."
    >
      <TablaGuia
        columnas={["Quién tiene el problema", "A quién acude", "Cómo"]}
        filas={[
          [
            "Estudiantes, familias y colegios",
            "Al equipo administrativo (tú)",
            <>
              WhatsApp{e.whatsapp ? ` ${e.whatsapp}` : ""} o el formulario de{" "}
              <Link href="/contacto" target="_blank" className={enlace}>
                /contacto
              </Link>
              .
            </>,
          ],
          [
            "Tutores",
            "Al equipo administrativo",
            "Accesos, grupos asignados y clases se resuelven desde este panel.",
          ],
          [
            "Administración",
            "A soporte técnico (desarrollo de la plataforma)",
            "Cuando algo no funciona y no se arregla desde el panel: errores, correos que no llegan, pagos que no se activan.",
          ],
        ]}
      />
      <Subtitulo>Avisos automáticos</Subtitulo>
      <Parrafo>
        La plataforma avisa sola por correo cuando alguien escribe en Contacto, se postula a la prueba gratuita o un pago
        necesita revisión.
        {e.correoSoporte ? (
          <>
            {" "}
            Esos avisos llegan a <strong>{e.correoSoporte}</strong>.
          </>
        ) : null}{" "}
        Revisa ese correo a diario.
      </Parrafo>
      <Nota>
        Al reportar un problema a soporte técnico incluye: qué intentabas hacer, el correo de la persona afectada, la hora
        y una captura del mensaje de error. Con eso se resuelve mucho más rápido.
      </Nota>
    </Seccion>
  );
}

/* ───────────────────────── Ayuda ───────────────────────── */

export function SeccionErrores() {
  return (
    <Seccion
      id="errores"
      icon={<TriangleAlert />}
      titulo="Errores comunes"
      resumen="Los mensajes que pueden aparecer, qué significan y cómo resolverlos."
    >
      <Subtitulo>Mensajes que ven las personas</Subtitulo>
      <TablaGuia
        columnas={["Mensaje", "Qué significa", "Qué hacer"]}
        filas={[
          ["Correo o contraseña incorrectos.", "Escribió mal alguno de los dos.", "Que revise mayúsculas y espacios. Si no la recuerda, ponle una nueva desde Usuarios."],
          ["Tu cuenta no tiene un rol asignado.", "La cuenta quedó incompleta.", "Ábrela en Usuarios, asígnale el rol y guarda. Si no aparece, avisa a soporte técnico."],
          ["Este plan ya no está disponible.", "El plan está desactivado.", "Actívalo en Planes o envíale otro plan."],
          ["Hiciste varios intentos seguidos.", "Protección contra abusos: demasiados intentos de pago seguidos.", "Que espere 15 minutos y lo intente otra vez."],
          ["Los pagos todavía no están disponibles.", "Faltan las llaves de Wompi.", "Avisa a soporte técnico."],
          ["Elige entre 4 y 10 estudiantes.", "En un plan por estudiante, el número está fuera del rango.", "Que elija un número dentro del rango."],
          ["403 ERROR · The request could not be satisfied", "Wompi rechazó abrir el pago. Pasa al probar el sitio en un computador local.", "En el sitio publicado no debería pasar. Si pasa, avisa a soporte técnico."],
        ]}
      />
      <Subtitulo>Mensajes que puedes ver tú</Subtitulo>
      <TablaGuia
        columnas={["Mensaje", "Qué significa", "Qué hacer"]}
        filas={[
          ["El colegio ya alcanzó su cupo de N estudiantes.", "El colegio usó todos los cupos de su plan.", "Súbele el cupo en Usuarios, con el ícono de la tarjeta."],
          ["Este acudiente ya alcanzó su cupo de N estudiantes.", "Igual, para un plan familiar.", "Súbele el cupo de la misma forma."],
          ["No puedes eliminar tu propia cuenta", "Protección para no quedarte sin acceso.", "Que otro administrador lo haga, si de verdad hace falta."],
          ["Un error al guardar justo después de una actualización", "Falta aplicar un cambio en la base de datos.", "Avisa a soporte técnico."],
        ]}
      />
      <Subtitulo>Situaciones frecuentes</Subtitulo>
      <TablaGuia
        columnas={["Lo que pasa", "Qué hacer"]}
        filas={[
          ["Alguien pagó y no puede entrar", "Busca su pago en Pagos. Si está Aprobado, que use el mismo correo con el que pagó y revise el spam."],
          ["Pagó, pero el estado es Pendiente", "Espera unos minutos y compáralo en Wompi. Si allá está aprobado, actívale el plan a mano en Usuarios y avisa a soporte técnico."],
          ["Un plan no aparece en el sitio", "Revisa en Planes que diga Activo."],
          ["Un estudiante no ve su clase", "Revisa que esté dentro del grupo y que la clase sea de ese grupo."],
          ["Un tutor no ve su grupo", "Elígelo como tutor del grupo en Grupos."],
          ["No llegan los correos automáticos", "Que revisen spam. Si a nadie le llegan, avisa a soporte técnico."],
          ["El sitio no carga datos", "La base de datos pudo pausarse por falta de uso. Avisa a soporte técnico."],
        ]}
      />
    </Seccion>
  );
}

const glosario: [string, string][] = [
  ["Acudiente", "Mamá, papá o responsable de uno o varios estudiantes."],
  ["Ambiente de pruebas / producción", "Pruebas: los pagos son de mentira, para ensayar. Producción: pagos reales."],
  ["Batería diagnóstica", "El conjunto de preguntas del diagnóstico gratuito."],
  ["Checkout", "La página donde el cliente escribe sus datos antes de pagar."],
  ["Cupo", "Cuántos estudiantes puede tener un colegio o acudiente con su plan."],
  ["Dominio", "La dirección del sitio: soberanocognitivo.com."],
  ["Grupo", "Varios estudiantes con un tutor. Las clases se programan para un grupo."],
  ["Inactivo", "Un plan que ya no aparece en el sitio. Quien lo compró lo conserva."],
  ["Materia", "Un tema que se enseña, como Matemáticas."],
  ["Migración", "Un cambio en la estructura de la base de datos. Lo aplica soporte técnico."],
  ["Panel", "La zona privada de cada rol después de iniciar sesión."],
  ["Pasarela de pago", "La empresa que cobra por nosotros. La nuestra es Wompi."],
  ["Plan", "Lo que se vende: precio, a quién va dirigido y qué incluye."],
  ["Postulante", "Quien pidió la prueba gratuita desde el sitio."],
  ["Referencia de pago", "El código único de cada pago, empieza por ai-. Sirve para buscarlo en Wompi."],
  ["Rol", "El tipo de cuenta: administrador, tutor, estudiante, acudiente o colegio."],
  ["Suscripción", "El plan activo de una persona, con su fecha de vencimiento."],
  ["Variables de entorno", "Las llaves y ajustes secretos del sitio. Viven en Vercel."],
  ["Vencimiento", "La fecha en que termina el acceso de un plan."],
  ["Webhook", "El aviso automático que Wompi nos manda cuando un pago se confirma. Con él se activa el plan."],
];

export function SeccionGlosario() {
  return (
    <Seccion
      id="glosario"
      icon={<BookA />}
      titulo="Glosario"
      resumen="Las palabras que aparecen en el panel y en este manual, en pocas palabras."
    >
      <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {glosario.map(([termino, definicion]) => (
          <div key={termino} className="rounded-xl border border-border bg-card p-4">
            <dt className="text-sm font-bold text-heading">{termino}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-foreground/85">{definicion}</dd>
          </div>
        ))}
      </dl>
    </Seccion>
  );
}
