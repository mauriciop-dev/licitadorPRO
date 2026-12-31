'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface Lead {
  id: string;
  full_name: string;
  company_name: string;
  nit_or_country: string;
  platform: string;
  contact_info: string;
  source_route: string;
  status: string;
  created_at: string;
}

interface ClientProfile {
  id: string;
  email: string;
  full_name: string | null;
  company_name: string | null;
  nit_or_country: string | null;
  role: string;
}

interface Tender {
  id: string;
  client_id: string;
  process_code: string;
  title: string;
  entity_name: string;
  platform: string;
  stage: string;
  viability_verdict: string;
}

interface AdminClientProps {
  initialLeads: Lead[];
  clients: ClientProfile[];
  initialTenders: Tender[];
}

export function AdminClient({
  initialLeads,
  clients,
  initialTenders,
}: AdminClientProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [tenders, setTenders] = useState<Tender[]>(initialTenders);
  const [tab, setTab] = useState<'leads' | 'tenders' | 'clients'>('leads');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  async function updateLeadStatus(id: string, status: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from('leads')
      .update({ status })
      .eq('id', id);

    if (!error) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status } : l))
      );
      setSavedNotice('Estado del lead actualizado.');
    }
  }

  async function updateTender(
    id: string,
    patch: { stage?: string; viability_verdict?: string }
  ) {
    const supabase = createClient();
    const { error } = await supabase.from('tenders').update(patch).eq('id', id);

    if (!error) {
      setTenders((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...patch } : t))
      );
      setSavedNotice('Licitación actualizada correctamente.');
    }
  }

  return (
    <section className="min-h-[calc(100vh-140px)] bg-alabaster py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 border-b border-cotation pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brass">
              ADMINISTRACIÓN CENTRAL
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-obsidian">
              Gestión de Leads, Clientes y Licitaciones
            </h1>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 border border-obsidian px-4 py-2 text-xs font-semibold uppercase tracking-wider text-obsidian hover:bg-obsidian hover:text-parchment"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al Portal
          </Link>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-cotation pb-4">
          {[
            { key: 'leads', label: `Leads (${leads.length})` },
            { key: 'tenders', label: `Licitaciones (${tenders.length})` },
            { key: 'clients', label: `Clientes (${clients.length})` },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key as 'leads' | 'tenders' | 'clients')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                tab === item.key
                  ? 'bg-obsidian text-parchment'
                  : 'border border-cotation bg-ivory text-obsidian hover:border-obsidian'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {savedNotice && (
          <div className="mt-4 flex items-center gap-2 border border-verdict/30 bg-ivory px-4 py-2.5 text-xs text-verdict">
            <CheckCircle2 className="h-4 w-4" />
            <span>{savedNotice}</span>
          </div>
        )}

        {/* TAB LEADS */}
        {tab === 'leads' && (
          <div className="mt-6 overflow-x-auto border border-cotation bg-ivory">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-cotation bg-obsidian text-parchment uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Contacto</th>
                  <th className="px-4 py-3">Empresa / NIT</th>
                  <th className="px-4 py-3">Plataforma</th>
                  <th className="px-4 py-3">Ruta</th>
                  <th className="px-4 py-3">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cotation">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-alabaster">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-obsidian">
                        {lead.full_name}
                      </div>
                      <div className="font-mono text-[11px] text-slatejur">
                        {lead.contact_info}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-obsidian">{lead.company_name}</div>
                      <div className="font-mono text-[11px] text-slatejur">
                        {lead.nit_or_country}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono">{lead.platform}</td>
                    <td className="px-4 py-3 font-mono text-slatejur">
                      {lead.source_route}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.status}
                        onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                        className="border border-cotation bg-alabaster px-2.5 py-1.5 font-mono text-xs"
                      >
                        <option value="nuevo">nuevo</option>
                        <option value="contactado">contactado</option>
                        <option value="en_diagnostico">en_diagnostico</option>
                        <option value="convertido">convertido</option>
                        <option value="descartado">descartado</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB TENDERS */}
        {tab === 'tenders' && (
          <div className="mt-6 overflow-x-auto border border-cotation bg-ivory">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-cotation bg-obsidian text-parchment uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Proceso</th>
                  <th className="px-4 py-3">Entidad</th>
                  <th className="px-4 py-3">Plataforma</th>
                  <th className="px-4 py-3">Etapa</th>
                  <th className="px-4 py-3">Veredicto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cotation">
                {tenders.map((t) => (
                  <tr key={t.id} className="hover:bg-alabaster">
                    <td className="px-4 py-3">
                      <div className="font-mono font-semibold text-obsidian">
                        {t.process_code}
                      </div>
                      <div className="text-slatejur">{t.title}</div>
                    </td>
                    <td className="px-4 py-3">{t.entity_name}</td>
                    <td className="px-4 py-3 font-mono">{t.platform}</td>
                    <td className="px-4 py-3">
                      <select
                        value={t.stage}
                        onChange={(e) =>
                          updateTender(t.id, { stage: e.target.value })
                        }
                        className="border border-cotation bg-alabaster px-2.5 py-1.5 font-mono text-xs"
                      >
                        <option value="Diagnóstico">Diagnóstico</option>
                        <option value="Revisión Documental">
                          Revisión Documental
                        </option>
                        <option value="Radicación">Radicación</option>
                        <option value="Adjudicado">Adjudicado</option>
                        <option value="No Viable">No Viable</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={t.viability_verdict}
                        onChange={(e) =>
                          updateTender(t.id, {
                            viability_verdict: e.target.value,
                          })
                        }
                        className="border border-cotation bg-alabaster px-2.5 py-1.5 font-mono text-xs"
                      >
                        <option value="En evaluación">En evaluación</option>
                        <option value="Viable">Viable</option>
                        <option value="Con Observaciones">
                          Con Observaciones
                        </option>
                        <option value="No Viable">No Viable</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB CLIENTS */}
        {tab === 'clients' && (
          <div className="mt-6 overflow-x-auto border border-cotation bg-ivory">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-cotation bg-obsidian text-parchment uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">Empresa</th>
                  <th className="px-4 py-3">Contacto</th>
                  <th className="px-4 py-3">NIT / País</th>
                  <th className="px-4 py-3">Rol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cotation">
                {clients.map((c) => (
                  <tr key={c.id} className="hover:bg-alabaster">
                    <td className="px-4 py-3 font-semibold text-obsidian">
                      {c.company_name || 'Sin empresa'}
                    </td>
                    <td className="px-4 py-3">
                      <div>{c.full_name}</div>
                      <div className="font-mono text-[11px] text-slatejur">
                        {c.email}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono">
                      {c.nit_or_country || '—'}
                    </td>
                    <td className="px-4 py-3 font-mono uppercase">{c.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
