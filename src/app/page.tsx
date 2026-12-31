import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  FileText,
  Globe2,
  Building2,
  Landmark,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { LeadCaptureForm } from '@/components/LeadCaptureForm';
import { BRAND, getWhatsAppUrl, SITE_URL } from '@/lib/brand';

const METHODOLOGY_PHASES = [
  {
    roman: 'I',
    title: 'Habilitación',
    detail: 'Auditoría de RUP, capacidad financiera, liquidez y códigos UNSPSC.',
  },
  {
    roman: 'II',
    title: 'Registro en Portales',
    detail: 'Activación y validación en SECOP II, UNGM, SAP Ariba y Oracle.',
  },
  {
    roman: 'III',
    title: 'Radar de Oportunidades',
    detail: 'Filtrado técnico de procesos con probabilidad real de adjudicación.',
  },
  {
    roman: 'IV',
    title: 'Auditoría de Pliegos',
    detail: 'Lectura jurídica y técnica con matriz de riesgos y subsanaciones.',
  },
  {
    roman: 'V',
    title: 'Estructuración de Oferta',
    detail: 'Armado documental, matrices económicas y radicación puntual.',
  },
];

const VERTICALS = [
  {
    href: '/secop',
    code: 'VERTICAL I · COLOMBIA',
    title: 'Contratación Estatal en SECOP II',
    description:
      'Externaliza tu área de licitaciones públicas. Auditamos pliegos, validamos tu RUP y radicamos ofertas sin errores de forma ni vencimientos.',
    icon: Landmark,
    cta: 'Explorar SECOP II',
  },
  {
    href: '/onu',
    code: 'VERTICAL II · MULTILATERAL',
    title: 'Agencias de la ONU (UNGM)',
    description:
      'Inscripción y validación de nivel en UNGM, traducción técnica bilingüe y estructuración de propuestas RFP, RFQ e ITB para PNUD, UNICEF y ACNUR.',
    icon: Globe2,
    cta: 'Explorar ONU / UNGM',
  },
  {
    href: '/ariba-oracle',
    code: 'VERTICAL III · CORPORATIVO',
    title: 'Proveedores SAP Ariba & Oracle',
    description:
      'Onboarding acelerado, cuestionarios de homologación, carga de matrices económicas y acompañamiento táctico en subastas inversas.',
    icon: Building2,
    cta: 'Explorar Ariba & Oracle',
  },
];

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: BRAND.name,
    description:
      'Firma de arquitectura de licitaciones y outsourcing B2B para SECOP II (Colombia), ONU (UNGM), SAP Ariba y Oracle.',
    url: SITE_URL,
    email: BRAND.email,
    areaServed: ['CO', 'LATAM'],
    slogan: BRAND.sloganPrimary,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO — Midnight Obsidian Editorial */}
      <section className="border-b border-cotation-dark bg-obsidian bg-architectural-grid-dark text-parchment">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-6">
                <BrandMark variant="dark" size="sm" showWordmark={false} />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass-light">
                {BRAND.tagline}
              </p>
              <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-editorial text-parchment sm:text-5xl lg:text-6xl">
                Ingeniería operativa para ganar licitaciones sin carga interna.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-parchment/80 sm:text-lg">
                Las empresas no pierden contratos por falta de capacidad técnica;
                los pierden por errores de forma, plazos vencidos y fricción en
                los portales. Operamos bajo un modelo{' '}
                <strong className="font-semibold text-parchment">
                  Service-as-a-Software
                </strong>
                : tú ejecutas el contrato; nosotros aseguramos que llegues
                habilitado, puntual y competitivo a la adjudicación.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={getWhatsAppUrl('home')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brass px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:bg-brass-light"
                >
                  Solicitar Diagnóstico por WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 border border-cotation-dark bg-graphite/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:border-brass-light hover:text-brass-light"
                >
                  <ShieldCheck className="h-4 w-4 text-brass-light" />
                  Acceso Portal de Clientes
                </Link>
              </div>
            </div>

            {/* Ficha Ejecutiva de Viabilidad — Muestra de criterio editorial */}
            <div className="lg:col-span-5">
              <div className="border border-cotation-dark bg-obsidian-deep p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-cotation-dark pb-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass-light">
                      ENTREGABLE DE AUDITORÍA
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-semibold text-parchment">
                      Ficha Ejecutiva de Viabilidad
                    </h2>
                  </div>
                  <FileText className="h-5 w-5 text-brass-light" />
                </div>

                <div className="mt-5 space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-cotation-dark/70 pb-2.5">
                    <span className="text-parchment/60">PROCESO</span>
                    <span className="text-parchment">LP-042 · SECOP II</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-cotation-dark/70 pb-2.5">
                    <span className="text-parchment/60">CAPACIDAD FINANCIERA</span>
                    <span className="text-emerald-400">100% HABILITADO</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-cotation-dark/70 pb-2.5">
                    <span className="text-parchment/60">CÓDIGO UNSPSC</span>
                    <span className="text-amber-400">72101500 · SIN RUP</span>
                  </div>
                </div>

                <div className="mt-5 border-l-2 border-terracotta bg-graphite p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-terracotta">
                    VEREDICTO TÉCNICO
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-parchment/85">
                    Cumples el 100% de capacidad financiera, pero el pliego exige
                    experiencia específica en código 72101500 no acreditada en
                    tu RUP actual.{' '}
                    <strong className="text-parchment">
                      Recomendación: No presentar.
                    </strong>
                  </p>
                </div>

                <p className="mt-4 text-[11px] text-parchment/55">
                  Criterio directo antes de invertir horas de tu equipo técnico.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRES VERTICALES */}
      <section className="border-b border-cotation bg-alabaster py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-brass">
                ESPECIALIZACIÓN POR ECOSISTEMA
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
                Tres verticales de contratación
              </h2>
            </div>
            <p className="max-w-md text-sm text-slatejur">
              Cada plataforma tiene reglas jurídicas, formatos y ventanas
              críticas distintas. Operamos con especialistas dedicados por
              ecosistema.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {VERTICALS.map((v) => {
              const Icon = v.icon;
              return (
                <Link
                  key={v.href}
                  href={v.href}
                  className="group flex flex-col justify-between border border-cotation bg-ivory p-8 transition-colors hover:border-obsidian hover:bg-alabaster"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-brass">
                        {v.code}
                      </span>
                      <Icon className="h-5 w-5 text-obsidian/70 transition-colors group-hover:text-brass" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-semibold text-obsidian">
                      {v.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slatejur">
                      {v.description}
                    </p>
                  </div>
                  <div className="mt-8 inline-flex items-center gap-2 border-t border-cotation pt-4 text-xs font-semibold uppercase tracking-wider text-obsidian group-hover:text-brass">
                    {v.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* METODOLOGÍA EN 5 FASES (NUMERACIÓN ROMANA) */}
      <section className="border-b border-cotation bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brass">
              SERVICE-AS-A-SOFTWARE
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
              Arquitectura de punta a punta en cinco fases
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border border-cotation bg-cotation sm:grid-cols-2 lg:grid-cols-5">
            {METHODOLOGY_PHASES.map((phase) => (
              <div key={phase.roman} className="bg-alabaster p-6">
                <span className="font-serif text-2xl font-semibold text-brass">
                  {phase.roman}.
                </span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-obsidian">
                  {phase.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slatejur">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPTURA DE LEADS + PORTAL */}
      <section className="bg-alabaster py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-brass">
                TORRE DE CONTROL
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
                Visibilidad total de cada proceso en curso
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slatejur">
                Nuestros clientes acceden al Portal LicitadorPro para seguir en
                tiempo real cada proceso por etapa (Diagnóstico, Revisión
                Documental y Radicación) y cargar documentos base en un entorno
                seguro.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/registro"
                  className="inline-flex items-center gap-2 bg-obsidian px-5 py-3 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:bg-brass"
                >
                  Crear Cuenta de Empresa
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 border border-obsidian px-5 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian transition-colors hover:bg-obsidian hover:text-parchment"
                >
                  Ingresar al Portal
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LeadCaptureForm
                defaultPlatform="Integral"
                sourceRoute="/"
                routeKey="home"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
