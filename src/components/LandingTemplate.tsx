import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  AlertTriangle,
  ShieldCheck,
  FileCheck2,
} from 'lucide-react';
import type { LandingConfig } from '@/lib/landings-data';
import { getWhatsAppUrl, SITE_URL, BRAND } from '@/lib/brand';
import { LeadCaptureForm } from './LeadCaptureForm';

interface LandingTemplateProps {
  config: LandingConfig;
}

export function LandingTemplate({ config }: LandingTemplateProps) {
  const whatsappUrl = getWhatsAppUrl(config.routeKey);

  const professionalServiceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${BRAND.name} — ${config.platformDefault}`,
    description: config.metaDescription,
    url: `${SITE_URL}${config.slug}`,
    areaServed: ['CO', 'LATAM'],
    serviceType: `Consultoría y Outsourcing de Licitaciones en ${config.platformDefault}`,
    provider: {
      '@type': 'Organization',
      name: BRAND.name,
      url: SITE_URL,
      email: BRAND.email,
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: config.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />

      {/* 1. HERO SECTION — Midnight Obsidian */}
      <section className="relative border-b border-cotation-dark bg-obsidian bg-architectural-grid-dark text-parchment">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass-light">
            {config.badge}
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl font-semibold leading-[1.1] tracking-editorial text-parchment sm:text-5xl lg:text-6xl">
            {config.h1}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-parchment/80 sm:text-lg">
            {config.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brass px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:bg-brass-light"
            >
              {config.ctaLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/registro"
              className="inline-flex items-center gap-2 border border-cotation-dark bg-graphite/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:border-brass-light hover:text-brass-light"
            >
              <ShieldCheck className="h-4 w-4 text-brass-light" />
              Registrar Empresa en Portal
            </Link>
          </div>

          {/* Puntos de dolor cubiertos */}
          <div className="mt-14 grid grid-cols-1 gap-px border border-cotation-dark bg-cotation-dark md:grid-cols-3">
            {config.painPoints.map((point, idx) => (
              <div key={idx} className="bg-obsidian-deep p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-brass-light">
                  <AlertTriangle className="h-3.5 w-3.5 text-terracotta" />
                  <span>RIESGO OPERATIVO 0{idx + 1}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-parchment/85">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EL DOLOR VS. LA SOLUCIÓN — Papel Alabastro */}
      <section className="border-b border-cotation bg-alabaster py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brass">
              ANÁLISIS COMPARATIVO
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
              Por qué se pierden las licitaciones viables
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="border border-cotation bg-ivory p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
                SIN ARQUITECTURA DEDICADA
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-obsidian">
                {config.comparison.painTitle}
              </h3>
              <ul className="mt-6 space-y-4">
                {config.comparison.painItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slatejur">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-terracotta" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-obsidian bg-obsidian p-8 text-parchment">
              <p className="font-mono text-xs uppercase tracking-widest text-brass-light">
                MODELO SERVICE-AS-A-SOFTWARE
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-parchment">
                {config.comparison.solutionTitle}
              </h3>
              <ul className="mt-6 space-y-4">
                {config.comparison.solutionItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-parchment/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass-light" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. QUÉ INCLUYE EL SERVICIO (3 PASOS CLAROS) */}
      <section className="border-b border-cotation bg-ivory py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brass">
              METODOLOGÍA DE EJECUCIÓN
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
              Tres fases de ingeniería contractual
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {config.steps.map((step) => (
              <div
                key={step.roman}
                className="flex flex-col justify-between border border-cotation bg-alabaster p-7"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-cotation pb-4">
                    <span className="font-serif text-3xl font-semibold text-brass">
                      {step.roman}.
                    </span>
                    <FileCheck2 className="h-5 w-5 text-obsidian/60" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-obsidian">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slatejur">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FORMULARIO RÁPIDO DE DIAGNÓSTICO + Q&A GEO/SEO */}
      <section className="border-b border-cotation bg-alabaster py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Q&A Bloque GEO/SEO */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-brass">
                CRITERIO TÉCNICO · PREGUNTAS FRECUENTES
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
                Claridad operativa antes de ofertar
              </h2>
              <div className="mt-8 space-y-6">
                {config.faqs.map((faq, idx) => (
                  <article
                    key={idx}
                    className="border border-cotation bg-ivory p-6"
                  >
                    <h3 className="font-serif text-xl font-semibold text-obsidian">
                      {faq.question}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slatejur">
                      {faq.answer}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Formulario de captura */}
            <div className="lg:col-span-6">
              <LeadCaptureForm
                defaultPlatform={config.platformDefault}
                sourceRoute={config.slug}
                routeKey={config.routeKey}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA FINAL */}
      <section className="bg-obsidian py-20 text-parchment">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass-light">
            ACCIÓN INMEDIATA
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-parchment sm:text-4xl">
            {config.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-parchment/80 sm:text-base">
            {config.finalCta.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brass px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:bg-brass-light"
            >
              {config.finalCta.buttonLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 border border-cotation-dark px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-parchment/90 transition-colors hover:border-brass-light"
            >
              Ir al Portal de Clientes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
