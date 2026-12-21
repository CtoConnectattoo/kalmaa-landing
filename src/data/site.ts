export const SITE = {
  name: 'Kalmaa',
  url: 'https://kalmaa.io',
  entity: 'Respuestas automáticas en Instagram con ChatGPT y Claude',
  company: 'Connectattoo S.L.',
  contactEmail: 'hola@kalmaa.io', // kalmaa.io tiene MX de Google Workspace; el buzón o alias debe existir
  legal: {
    nif: 'B05270608',
    address: 'Calle Marie Curie, 8, Edificio B, 29590 Málaga (España)',
    registry:
      'Registro Mercantil de Málaga, tomo 6027, libro 4934, folio 44, sección 8, hoja MA-160523',
  },
  ctaLabel: 'Conecta tu Instagram',
  ctaHref: 'https://app.kalmaa.io/entrar',
};

export const NAV = [
  { label: 'Cómo funciona', href: '/#como-funciona' },
  { label: 'Plantillas', href: '/#plantillas' },
  { label: 'Precios', href: '/precios' },
];

export const FOOTER = {
  producto: [
    { label: 'Cómo funciona', href: '/#como-funciona' },
    { label: 'Plantillas', href: '/#plantillas' },
    { label: 'Precios', href: '/precios' },
  ],
  guias: [
    { label: 'ChatGPT + Instagram', href: '/chatgpt-instagram' },
    { label: 'Claude + Instagram', href: '/claude-instagram' },
    { label: 'MCP para Instagram', href: '/mcp-instagram' },
    { label: 'Respuesta automática en Instagram', href: '/respuesta-automatica-instagram' },
    {
      label: 'Cómo poner un mensaje automático en Instagram',
      href: '/como-poner-mensaje-automatico-instagram',
    },
  ],
  comparativas: [
    { label: 'Qué es ManyChat', href: '/que-es-manychat' },
    { label: 'Precio de ManyChat', href: '/manychat-precio' },
    { label: 'Alternativas a ManyChat en español', href: '/alternativas' },
    { label: 'Alternativa a ManyChat', href: '/alternativas/manychat' },
    { label: 'Alternativa a Chatfuel', href: '/alternativas/chatfuel' },
  ],
  legal: [
    { label: 'Aviso legal', href: '/aviso-legal' },
    { label: 'Términos', href: '/terminos' },
    { label: 'Privacidad', href: '/privacidad' },
    { label: 'Cookies', href: '/cookies' },
  ],
};

// Planes del 8 dic 2026 (KB kalmaa/decisiones.md). Regla del catálogo (producto/funcionalidades): solo se presenta
// como disponible lo que está «activa»; lo que está en beta o en desarrollo va en `soon` («Próximamente»).
// Al pasar una funcionalidad a «activa», muévela de `soon` a `features`.
export const PRICING = {
  free: {
    name: 'Gratis',
    price: '0 €',
    note: 'Para siempre, sin tarjeta',
    cta: 'Empieza gratis',
    features: [
      '1 cuenta de Instagram',
      'Flujos, automatizaciones y DMs ilimitados (uso razonable)',
      'Conecta tu ChatGPT o Claude',
      'Plantillas y paso a WhatsApp',
      'Con «Hecho con Kalmaa» en el DM',
    ],
    soon: ['Pedir el email en el DM'], // captura-email: en desarrollo
  },
  pro: {
    name: 'Pro',
    monthly: 29,
    yearlyPerMonth: 24,
    yearlyTotal: 288,
    yearlySaving: 60, // 29 × 12 − 288
    cta: 'Prueba Pro 14 días gratis',
    features: ['Todo lo del plan Gratis', 'Sin «Hecho con Kalmaa»'],
    soon: [
      'Hasta 2 cuentas de Instagram en un solo conector', // varias-cuentas: kalmaa-app#19
      'Exportar tus contactos a CSV', // contactos: en desarrollo
      'Publicar y programar Reels desde tu IA', // publicar-reels: beta (acceso estándar de Meta)
    ],
  },
  latam: { monthly: 19 },
};
