'use client';

import React, { useState } from 'react';
import { CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import { getWhatsAppUrl, type RouteKey } from '@/lib/brand';

interface LeadCaptureFormProps {
  defaultPlatform?: 'SECOP II' | 'ONU / UNGM' | 'SAP Ariba / Oracle' | 'Integral';
  sourceRoute: string;
  routeKey: RouteKey;
  dark?: boolean;
}

export function LeadCaptureForm({
  defaultPlatform = 'SECOP II',
  sourceRoute,
  routeKey,
  dark = false,
}: LeadCaptureFormProps) {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [nitOrCountry, setNitOrCountry] = useState('');
  const [platform, setPlatform] = useState<string>(defaultPlatform);
  const [contactInfo, setContactInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          company_name: companyName,
          nit_or_country: nitOrCountry,
          platform,
          contact_info: contactInfo,
          source_route: sourceRoute,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Ocurrió un error al enviar el formulario.');
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg('No se pudo conectar con el servidor. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  }

  const surfaceClass = dark
    ? 'bg-graphite border border-cotation-dark text-parchment'
    : 'bg-ivory border border-cotation text-obsidian';

  const inputClass = dark
    ? 'w-full border border-cotation-dark bg-obsidian-deep px-3.5 py-2.5 text-sm text-parchment placeholder:text-parchment/40 focus:border-brass-light focus:outline-none'
    : 'w-full border border-cotation bg-alabaster px-3.5 py-2.5 text-sm text-obsidian placeholder:text-slatejur/60 focus:border-brass focus:outline-none';

  const labelClass = dark
    ? 'block text-xs font-semibold uppercase tracking-wider text-parchment/80 mb-1.5'
    : 'block text-xs font-semibold uppercase tracking-wider text-obsidian/80 mb-1.5';

  if (submitted) {
    const waFollowUp = getWhatsAppUrl(
      routeKey,
      `Hola LicitadorPro, acabo de registrar a ${companyName} (${platform}) para diagnóstico rápido. Mi contacto es ${contactInfo}.`
    );

    return (
      <div className={`p-8 ${surfaceClass}`}>
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-verdict" />
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-brass">
              DIAGNÓSTICO REGISTRADO
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold">
              Solicitud recibida con éxito
            </h3>
            <p className="mt-2 text-sm leading-relaxed opacity-80">
              Un arquitecto de licitaciones revisará el perfil de{' '}
              <strong className="font-semibold">{companyName}</strong> para{' '}
              <strong className="font-semibold">{platform}</strong> y se pondrá
              en contacto a través de <span className="font-mono">{contactInfo}</span>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waFollowUp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brass px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:bg-brass-light"
              >
                Acelerar por WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setCompanyName('');
                  setNitOrCountry('');
                  setContactInfo('');
                }}
                className="border border-cotation px-4 py-2.5 text-xs font-medium uppercase tracking-wider opacity-80 hover:opacity-100"
              >
                Enviar otra consulta
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`p-6 sm:p-8 ${surfaceClass}`}>
      <div className="mb-6 border-b border-cotation/60 pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-brass">
          FICHA DE DIAGNÓSTICO RÁPIDO
        </p>
        <h3 className="mt-1 font-serif text-2xl font-semibold">
          Evalúa la viabilidad de tu próximo proceso
        </h3>
        <p className="mt-1 text-xs opacity-75">
          Respuesta técnica directa, sin compromisos ni llamadas comerciales genéricas.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className={labelClass}>
            Nombre completo
          </label>
          <input
            id="lead-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ej. Carlos Mendoza"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="lead-company" className={labelClass}>
            Empresa / Razón Social
          </label>
          <input
            id="lead-company"
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Ej. Ingeniería Andina S.A.S."
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="lead-nit" className={labelClass}>
            NIT / País
          </label>
          <input
            id="lead-nit"
            type="text"
            required
            value={nitOrCountry}
            onChange={(e) => setNitOrCountry(e.target.value)}
            placeholder="Ej. 900.123.456-7 · Colombia"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="lead-platform" className={labelClass}>
            Plataforma de interés
          </label>
          <select
            id="lead-platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className={inputClass}
          >
            <option value="SECOP II">SECOP II (Colombia)</option>
            <option value="ONU / UNGM">ONU / UNGM</option>
            <option value="SAP Ariba / Oracle">SAP Ariba / Oracle</option>
            <option value="Integral">Gestión Integral Multiplataforma</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="lead-contact" className={labelClass}>
            WhatsApp o Correo corporativo
          </label>
          <input
            id="lead-contact"
            type="text"
            required
            value={contactInfo}
            onChange={(e) => setContactInfo(e.target.value)}
            placeholder="Ej. +57 310 000 0000 o gerencia@empresa.com"
            className={inputClass}
          />
        </div>
      </div>

      {errorMsg && (
        <p className="mt-4 border border-terracotta/40 bg-terracotta/10 px-3 py-2 text-xs text-terracotta">
          {errorMsg}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 bg-brass px-6 py-3 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:bg-brass-light disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Registrando...
            </>
          ) : (
            <>
              Solicitar Diagnóstico
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
        <span className="font-mono text-[11px] opacity-65">
          Confidencialidad contractual garantizada.
        </span>
      </div>
    </form>
  );
}
