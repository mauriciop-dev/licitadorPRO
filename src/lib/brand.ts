export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://licitadorpro.com';

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573000000000';

export type RouteKey = 'home' | 'secop' | 'onu' | 'ariba-oracle' | 'portal';

const WHATSAPP_MESSAGES: Record<RouteKey, string> = {
  home: 'Hola LicitadorPro, quiero solicitar un diagnóstico estratégico de licitaciones para mi empresa.',
  secop:
    'Hola LicitadorPro, quiero cotizar mi próxima licitación en SECOP II Colombia y revisar nuestra habilitación.',
  onu: 'Hola LicitadorPro, busco asesoría para venderle a agencias de la ONU (UNGM) y estructurar propuestas internacionales.',
  'ariba-oracle':
    'Hola LicitadorPro, necesito ayuda urgente con una licitación u onboarding en SAP Ariba / Oracle.',
  portal:
    'Hola LicitadorPro, soy cliente y requiero soporte con un proceso en el portal.',
};

export function getWhatsAppUrl(route: RouteKey, customMessage?: string): string {
  const message = customMessage || WHATSAPP_MESSAGES[route];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BRAND = {
  name: 'LicitadorPro',
  tagline: 'ARQUITECTURA DE LICITACIONES · CONSULTORÍA ESTRATÉGICA',
  sloganPrimary: 'Ingeniería operativa para ganar licitaciones.',
  sloganSecondary:
    'De los pliegos a la adjudicación, sin carga operativa para tu empresa.',
  domain: 'licitadorpro.com',
  email: 'contacto@licitadorpro.com',
} as const;
