import type { RouteKey } from './brand';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LandingConfig {
  routeKey: RouteKey;
  slug: string;
  platformDefault: 'SECOP II' | 'ONU / UNGM' | 'SAP Ariba / Oracle';
  badge: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  ctaLabel: string;
  painPoints: string[];
  comparison: {
    painTitle: string;
    painItems: string[];
    solutionTitle: string;
    solutionItems: string[];
  };
  steps: {
    roman: string;
    title: string;
    description: string;
  }[];
  faqs: FaqItem[];
  finalCta: {
    title: string;
    subtitle: string;
    buttonLabel: string;
  };
}

export const LANDINGS: Record<'secop' | 'onu' | 'ariba-oracle', LandingConfig> = {
  secop: {
    routeKey: 'secop',
    slug: '/secop',
    platformDefault: 'SECOP II',
    badge: 'VERTICAL I · CONTRATACIÓN ESTATAL COLOMBIA',
    metaTitle: 'Outsourcing de Licitaciones en SECOP II Colombia | LicitadorPro',
    metaDescription:
      'Externaliza tu área de licitaciones públicas en Colombia. Estructuramos, revisamos y radicamos tus ofertas en SECOP II sin errores de forma.',
    h1: 'Deja de perder contratos con el Estado por errores en SECOP II.',
    subtitle:
      'Gestionamos tu registro en el RUP, auditamos los pliegos de condiciones y radicamos tu oferta a tiempo. Tú te enfocas en ejecutar el contrato; nosotros en ganarlo.',
    ctaLabel: 'Quiero cotizar mi próxima licitación en SECOP',
    painPoints: [
      'Descalificaciones por no responder a tiempo las observaciones o subsanaciones.',
      'Falta de tiempo del equipo interno para leer pliegos de 200+ páginas.',
      'Errores en la carga de anexos financieros, jurídicos o técnicos en la plataforma.',
    ],
    comparison: {
      painTitle: 'Operación Interna Improvisada',
      painItems: [
        'Revisión apresurada de pliegos tipo, adendas y matrices de experiencia.',
        'Riesgo de rechazo por un certificado vencido o un código UNSPSC mal acreditado en el RUP.',
        'Vencimiento de ventanas de subsanación y observaciones sin seguimiento jurídico.',
      ],
      solutionTitle: 'Arquitectura LicitadorPro (SECOP II)',
      solutionItems: [
        'Auditoría previa de capacidad financiera, residual y códigos UNSPSC antes de invertir tiempo.',
        'Matriz documental verificada folio a folio con control de vigencia de pólizas y RUP.',
        'Radicación puntual en SECOP II y monitoreo continuo hasta el informe de evaluación.',
      ],
    },
    steps: [
      {
        roman: 'I',
        title: 'Diagnóstico & Habilitación RUP',
        description:
          'Validamos tu usuario en SECOP II, índices de liquidez, endeudamiento, capacidad residual y correspondencia exacta de códigos UNSPSC en el RUP.',
      },
      {
        roman: 'II',
        title: 'Estructuración & Auditoría de Pliegos',
        description:
          'Desglosamos los pliegos de condiciones, adendas y anexos técnicos, jurídicos y financieros para emitir una ficha ejecutiva de viabilidad sin zonas grises.',
      },
      {
        roman: 'III',
        title: 'Radicación & Seguimiento',
        description:
          'Cargamos la oferta estructurada en SECOP II antes del cierre, gestionamos observaciones y atendemos subsanaciones dentro del término legal.',
      },
    ],
    faqs: [
      {
        question: '¿Qué necesito para licitar en SECOP II por primera vez?',
        answer:
          'Necesitas crear y activar tu cuenta de proveedor en SECOP II (Colombia Compra Eficiente), contar con el Registro Único de Proponentes (RUP) vigente y en firme ante la Cámara de Comercio, y validar que tus indicadores financieros (liquidez, endeudamiento, razón de cobertura de intereses) y códigos UNSPSC coincidan con los procesos a los que aspiras. En LicitadorPro realizamos esta habilitación completa antes de tu primera oferta.',
      },
      {
        question: '¿Pueden revisar una licitación que cierra esta misma semana?',
        answer:
          'Sí. Contamos con un protocolo de auditoría exprés de requisitos habilitantes: en cuestión de horas verificamos si tu empresa cumple al 100% la capacidad financiera, jurídica y de experiencia específica del pliego. Si el proceso es viable, activamos la célula de estructuración para radicar dentro del cronograma; si no lo es, te lo indicamos con criterio técnico para evitar desgaste.',
      },
    ],
    finalCta: {
      title: 'No dejes tu próximo contrato estatal en manos de un error de forma.',
      subtitle:
        'Solicita una auditoría de viabilidad sobre tu RUP o sobre un proceso activo en SECOP II.',
      buttonLabel: 'Quiero cotizar mi próxima licitación en SECOP',
    },
  },
  onu: {
    routeKey: 'onu',
    slug: '/onu',
    platformDefault: 'ONU / UNGM',
    badge: 'VERTICAL II · NACIONES UNIDAS & BANCA MULTILATERAL',
    metaTitle: 'Consultoría y Licitaciones ONU (UNGM) para Empresas | LicitadorPro',
    metaDescription:
      'Vende tus productos o servicios a agencias de la ONU. Te acompañamos en el registro UNGM, traducción técnica y presentación de propuestas (RFP/RFQ).',
    h1: 'Convierte a las agencias de la ONU en tu próximo cliente recurrente.',
    subtitle:
      'Te guiamos desde la inscripción y validación de nivel en UNGM hasta la estructuración de propuestas técnicas y financieras bajo estándares internacionales.',
    ctaLabel: 'Asesoría para venderle a la ONU',
    painPoints: [
      'Barrera de idioma y desconocimiento de formatos internacionales (ITB, RFQ, RFP).',
      'Trámites de registro bloqueados en el portal UNGM por documentación incompleta.',
      'Desconocimiento de los criterios de evaluación de sostenibilidad y cumplimiento de Naciones Unidas.',
    ],
    comparison: {
      painTitle: 'Intentos Aislados sin Estándar ONU',
      painItems: [
        'Perfiles incompletos en UNGM que nunca superan la validación de Nivel 1 o Nivel 2.',
        'Confusión entre solicitudes RFQ, ITB y RFP con ofertas técnicas mal estructuradas.',
        'Descalificación por omitir declaraciones de sostenibilidad, ética o estados financieros auditados.',
      ],
      solutionTitle: 'Arquitectura LicitadorPro (UNGM)',
      solutionItems: [
        'Inscripción, homologación y validación documental completa en UNGM (Básico, Nivel 1 y Nivel 2).',
        'Estructuración bilingüe (español / inglés) de propuestas técnicas y matrices financieras.',
        'Alineación estricta con políticas de cumplimiento, sostenibilidad y estándares PNUD, UNICEF y ACNUR.',
      ],
    },
    steps: [
      {
        roman: 'I',
        title: 'Registro & Validación UNGM',
        description:
          'Activamos y validamos tu perfil corporativo en United Nations Global Marketplace (Nivel Básico, Nivel 1 y Nivel 2) con códigos UNSPSC internacionales.',
      },
      {
        roman: 'II',
        title: 'Traducción Técnica & Estructuración',
        description:
          'Preparamos tu propuesta conforme al instrumento convocado (RFQ, ITB o RFP), incluyendo anexos de sostenibilidad, cumplimiento y metodología técnica.',
      },
      {
        roman: 'III',
        title: 'Presentación en Portal de Agencia',
        description:
          'Radicamos la oferta técnica y financiera separada en los portales de PNUD (Quantum), UNICEF, ACNUR u OPS dentro del huso horario oficial.',
      },
    ],
    faqs: [
      {
        question: '¿Una empresa pyme en Colombia puede licitar con Naciones Unidas?',
        answer:
          'Sí. Las agencias de la ONU y la banca multilateral contratan activamente con pymes locales y regionales a través del portal UNGM. El requisito clave es estar correctamente clasificado según el monto del contrato: Nivel Básico (contratos menores), Nivel 1 (hasta USD 200.000 aprox., requiere referencias y registro mercantil) y Nivel 2 (montos superiores, exige estados financieros auditados y certificaciones adicionales).',
      },
      {
        question: '¿Las propuestas para la ONU deben presentarse en inglés?',
        answer:
          'Depende de la agencia convocante y del país de ejecución. Muchos procesos locales para Colombia o Latinoamérica admiten español, pero las convocatorias regionales, globales o de agencias como UNICEF, ACNUR y PNUD suelen exigir pliegos y anexos técnicos en inglés. En LicitadorPro brindamos soporte técnico bilingüe completo para que el idioma no sea una barrera.',
      },
    ],
    finalCta: {
      title: 'Posiciona tu empresa como proveedor validado de Naciones Unidas.',
      subtitle:
        'Evaluamos tu elegibilidad en UNGM y te acompañamos desde la inscripción hasta la adjudicación.',
      buttonLabel: 'Asesoría para venderle a la ONU',
    },
  },
  'ariba-oracle': {
    routeKey: 'ariba-oracle',
    slug: '/ariba-oracle',
    platformDefault: 'SAP Ariba / Oracle',
    badge: 'VERTICAL III · PROVEEDORES CORPORATIVOS',
    metaTitle: 'Soporte y Gestión de Licitaciones en SAP Ariba y Oracle | LicitadorPro',
    metaDescription:
      '¿Te invitaron a licitar en SAP Ariba u Oracle y no sabes cómo operar la plataforma? Gestionamos tu onboarding, homologación y carga de ofertas.',
    h1: 'No pierdas tu cuenta corporativa por trabas en SAP Ariba u Oracle.',
    subtitle:
      'Nos encargamos del onboarding de proveedores, carga de cuestionarios de homologación, subastas inversas y radicación de ofertas en portales corporativos.',
    ctaLabel: 'Ayuda urgente con SAP Ariba / Oracle',
    painPoints: [
      'Invitaciones a licitar que vencen en 48 horas sin tener el perfil de proveedor aprobado.',
      'Bloqueos técnicos con certificados, pólizas y matrices de precios en Excel cargadas al sistema.',
      'Nerviosismo y errores de digitación durante subastas inversas en vivo.',
    ],
    comparison: {
      painTitle: 'Bloqueo Operativo en Portales Privados',
      painItems: [
        'Cuentas estándar mal vinculadas que impiden visualizar los eventos RFx del comprador.',
        'Cuestionarios de homologación (HSEQ, SARLAFT, financieros) devueltos por inconsistencias.',
        'Errores de coma o moneda en subastas inversas en vivo bajo presión de reloj.',
      ],
      solutionTitle: 'Arquitectura LicitadorPro (Ariba & Oracle)',
      solutionItems: [
        'Onboarding acelerado y configuración correcta de Ariba Network / Oracle Supplier Portal.',
        'Diligenciamiento y verificación integral de cuestionarios de homologación corporativa.',
        'Carga validada de matrices de precios y acompañamiento táctico en subastas inversas.',
      ],
    },
    steps: [
      {
        roman: 'I',
        title: 'Onboarding & Activación de Cuenta',
        description:
          'Desbloqueamos tu registro en SAP Ariba Network o Oracle Fusion Supplier Portal, vinculando correctamente tu ANID y permisos de usuario.',
      },
      {
        roman: 'II',
        title: 'Homologación & Carga Documental',
        description:
          'Estructuramos y cargamos cuestionarios de cumplimiento, certificaciones HSEQ, pólizas y matrices económicas en Excel sin errores de formato.',
      },
      {
        roman: 'III',
        title: 'Radicación & Subasta Inversa',
        description:
          'Presentamos la respuesta técnica y comercial en el evento RFx y te acompañamos en tiempo real durante rondas de subasta inversa.',
      },
    ],
    faqs: [
      {
        question: '¿Cuánto tarda activar una cuenta de proveedor en SAP Ariba?',
        answer:
          'Una cuenta Estándar (gratuita) puede quedar operativa el mismo día si el enlace de invitación del comprador está bien vinculado; sin embargo, la homologación interna del cliente corporativo (revisión de SARLAFT, HSEQ y estados financieros) puede tardar entre 48 horas y 2 semanas según la compañía. Una cuenta Empresarial requiere configuración adicional de perfil y suscripción. Actuar dentro de las primeras horas de recibida la invitación es crítico.',
      },
      {
        question: '¿Qué pasa si me invitaron a una licitación en Oracle ERP y no tengo usuario?',
        answer:
          'Activamos un protocolo de registro acelerado: gestionamos el alta en Oracle Supplier Portal mediante el enlace de invitación o solicitud de prospección, cargamos los soportes tributarios y bancarios exigidos y verificamos la recepción de credenciales para que puedas acceder al evento de negociación (RFQ/RFP) antes de que cierre la ventana de oferta.',
      },
    ],
    finalCta: {
      title: '¿Tienes una invitación que vence en 48 horas en Ariba u Oracle?',
      subtitle:
        'Nuestro equipo técnico toma el control operativo de la plataforma para que no pierdas la oportunidad.',
      buttonLabel: 'Ayuda urgente con SAP Ariba / Oracle',
    },
  },
};
