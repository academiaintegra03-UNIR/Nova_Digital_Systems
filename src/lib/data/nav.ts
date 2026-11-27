export interface NavItem {
  href: string;
  label: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

// Direct top-level links — kept short on purpose so the header stays on one
// line at desktop widths. Anything else goes into a dropdown group below.
export const marketingNavPrimary: NavItem[] = [
  { href: "/diagnostico", label: "Diagnóstico" },
  { href: "/planes-precios", label: "Planes y precios" },
  { href: "/recursos", label: "Recursos" },
];

// Related links grouped under a single dropdown trigger instead of ten flat
// items competing for space — see reference/prototipos for the original list.
export const marketingNavGroups: NavGroup[] = [
  {
    label: "Programas",
    items: [
      { href: "/programas", label: "Todos los programas", description: "Primaria, bachillerato y universidad" },
      { href: "/paises", label: "Preparación de exámenes", description: "Saber 11, PAES, EXANI-II, PAA y más" },
      { href: "/colegios", label: "Metodología y colegios", description: "Cómo enseñamos y servicios institucionales" },
    ],
  },
  {
    label: "Nosotros",
    items: [
      { href: "/nosotros", label: "Nuestro equipo" },
      { href: "/alex", label: "Habla con Álex", description: "Orientación inmediata con nuestro asistente" },
      { href: "/faq", label: "Preguntas frecuentes" },
      { href: "/contacto", label: "Contacto" },
    ],
  },
];

// Flattened order, used for the mobile sheet and any place that just needs a plain list.
export const marketingNav: NavItem[] = [
  { href: "/programas", label: "Programas" },
  { href: "/paises", label: "Preparación de exámenes" },
  { href: "/diagnostico", label: "Diagnóstico" },
  { href: "/alex", label: "Habla con Álex" },
  { href: "/colegios", label: "Metodología" },
  { href: "/planes-precios", label: "Planes y precios" },
  { href: "/recursos", label: "Recursos" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/faq", label: "FAQ" },
  { href: "/contacto", label: "Contacto" },
];

export const footerPlatformLinks: NavItem[] = [
  { href: "/programas", label: "Programas" },
  { href: "/paises", label: "Preparación por país" },
  { href: "/planes-precios", label: "Planes y precios" },
  { href: "/recursos", label: "Recursos" },
];

export const footerCompanyLinks: NavItem[] = [
  { href: "/nosotros", label: "Nosotros" },
  { href: "/faq", label: "Preguntas frecuentes" },
  { href: "/contacto", label: "Contacto" },
];

export const footerLegalLinks: NavItem[] = [
  { href: "/politica-de-tratamiento-de-datos", label: "Política de tratamiento de datos" },
];

/** Ancla que abre el popup de la prueba gratuita (PromoPopup) al llegar a
 * cualquier página del sitio público — sirve para enlaces internos y para
 * los que se comparten en redes, p. ej. soberanocognitivo.com/#prueba-gratuita. */
export const PRUEBA_GRATUITA_POPUP_HASH = "prueba-gratuita";
export const PRUEBA_GRATUITA_POPUP_HREF = `/#${PRUEBA_GRATUITA_POPUP_HASH}`;
