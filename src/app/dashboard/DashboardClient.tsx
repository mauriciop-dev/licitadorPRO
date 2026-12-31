'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FileUp,
  LogOut,
  Plus,
  Shield,
  CheckCircle2,
  Clock,
  FileCheck2,
  Loader2,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface TenderDoc {
  name: string;
  path: string;
  uploaded_at: string;
}

interface Tender {
  id: string;
  process_code: string;
  title: string;
  entity_name: string;
  platform: string;
  stage: string;
  viability_verdict: string;
  closing_date: string | null;
  estimated_budget: string | null;
  documents: TenderDoc[];
}

interface Profile {
  id: string;
  full_name: string | null;
  company_name: string | null;
  nit_or_country: string | null;
  role: string;
}

interface DashboardClientProps {
  userEmail: string;
  profile: Profile | null;
  initialTenders: Tender[];
}

const STAGES = ['Diagnóstico', 'Revisión Documental', 'Radicación'] as const;

export function DashboardClient({
  userEmail,
  profile,
  initialTenders,
}: DashboardClientProps) {
  const router = useRouter();
  const [tenders, setTenders] = useState<Tender[]>(initialTenders);
  const [showNewForm, setShowNewForm] = useState(false);
  const [processCode, setProcessCode] = useState('');
  const [title, setTitle] = useState('');
  const [entityName, setEntityName] = useState('');
  const [platform, setPlatform] = useState('SECOP II');
  const [closingDate, setClosingDate] = useState('');
  const [creating, setCreating] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  }

  async function handleCreateTender(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setCreating(true);
    setFeedback(null);

    const supabase = createClient();
    const { data, error } = await supabase
      .from('tenders')
      .insert([
        {
          client_id: profile.id,
          process_code: processCode.trim(),
          title: title.trim(),
          entity_name: entityName.trim(),
          platform,
          stage: 'Diagnóstico',
          closing_date: closingDate || null,
        },
      ])
      .select()
      .single();

    if (!error && data) {
      setTenders((prev) => [data as Tender, ...prev]);
      setShowNewForm(false);
      setProcessCode('');
      setTitle('');
      setEntityName('');
      setClosingDate('');
      setFeedback('Proceso registrado en etapa de Diagnóstico.');
    }
    setCreating(false);
  }

  async function handleUploadDocument(
    tender: Tender,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file || !profile) return;
    setUploadingId(tender.id);
    setFeedback(null);

    const supabase = createClient();
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const filePath = `${profile.id}/${tender.id}/${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from('tender-documents')
      .upload(filePath, file);

    if (uploadError) {
      setFeedback(`Error cargando documento: ${uploadError.message}`);
      setUploadingId(null);
      return;
    }

    const updatedDocs: TenderDoc[] = [
      ...(Array.isArray(tender.documents) ? tender.documents : []),
      {
        name: file.name,
        path: filePath,
        uploaded_at: new Date().toISOString(),
      },
    ];

    const { error: updateError } = await supabase
      .from('tenders')
      .update({ documents: updatedDocs })
      .eq('id', tender.id);

    if (!updateError) {
      setTenders((prev) =>
        prev.map((t) =>
          t.id === tender.id ? { ...t, documents: updatedDocs } : t
        )
      );
      setFeedback(`Documento "${file.name}" cargado en ${tender.process_code}.`);
    }
    setUploadingId(null);
  }

  return (
    <section className="min-h-[calc(100vh-140px)] bg-alabaster py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Cabecera Ejecutiva */}
        <div className="flex flex-col justify-between gap-6 border-b border-cotation pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-brass">
              TORRE DE CONTROL DEL CLIENTE
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
              {profile?.company_name || 'Portal de Licitaciones'}
            </h1>
            <p className="mt-2 font-mono text-xs text-slatejur">
              {profile?.full_name || userEmail} ·{' '}
              {profile?.nit_or_country || 'Cuenta Corporativa'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {profile?.role === 'admin' && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 border border-brass bg-obsidian px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-brass-light hover:bg-brass hover:text-parchment"
              >
                <Shield className="h-4 w-4" />
                Vista Administrativa
              </Link>
            )}
            <button
              type="button"
              onClick={() => setShowNewForm((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-brass px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-parchment hover:bg-brass-light"
            >
              <Plus className="h-4 w-4" />
              Nuevo Proceso
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 border border-cotation bg-ivory px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-obsidian hover:border-obsidian"
            >
              <LogOut className="h-4 w-4" />
              Salir
            </button>
          </div>
        </div>

        {/* Resumen por Etapas */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STAGES.map((stage) => {
            const count = tenders.filter((t) => t.stage === stage).length;
            return (
              <div
                key={stage}
                className="border border-cotation bg-ivory p-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-widest text-slatejur">
                  ETAPA
                </p>
                <div className="mt-2 flex items-baseline justify-between">
                  <h2 className="font-serif text-xl font-semibold text-obsidian">
                    {stage}
                  </h2>
                  <span className="font-mono text-2xl font-semibold text-brass">
                    {count}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {feedback && (
          <div className="mt-6 flex items-center gap-2 border border-verdict/30 bg-ivory px-4 py-3 text-xs text-verdict">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        {/* Formulario Nuevo Proceso */}
        {showNewForm && (
          <form
            onSubmit={handleCreateTender}
            className="mt-6 border border-obsidian bg-ivory p-6"
          >
            <h3 className="font-serif text-xl font-semibold text-obsidian">
              Registrar proceso para auditoría y radicación
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <input
                type="text"
                required
                value={processCode}
                onChange={(e) => setProcessCode(e.target.value)}
                placeholder="Código (ej. LP-042-2026)"
                className="border border-cotation bg-alabaster px-3.5 py-2.5 text-sm focus:border-brass focus:outline-none"
              />
              <input
                type="text"
                required
                value={entityName}
                onChange={(e) => setEntityName(e.target.value)}
                placeholder="Entidad o Comprador"
                className="border border-cotation bg-alabaster px-3.5 py-2.5 text-sm focus:border-brass focus:outline-none"
              />
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="border border-cotation bg-alabaster px-3.5 py-2.5 text-sm focus:border-brass focus:outline-none"
              >
                <option value="SECOP II">SECOP II</option>
                <option value="ONU / UNGM">ONU / UNGM</option>
                <option value="SAP Ariba">SAP Ariba</option>
                <option value="Oracle">Oracle</option>
              </select>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Objeto contractual del proceso"
                className="sm:col-span-2 border border-cotation bg-alabaster px-3.5 py-2.5 text-sm focus:border-brass focus:outline-none"
              />
              <input
                type="date"
                value={closingDate}
                onChange={(e) => setClosingDate(e.target.value)}
                className="border border-cotation bg-alabaster px-3.5 py-2.5 text-sm focus:border-brass focus:outline-none"
              />
            </div>
            <div className="mt-4 flex gap-3">
              <button
                type="submit"
                disabled={creating}
                className="bg-obsidian px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-parchment hover:bg-brass"
              >
                {creating ? 'Guardando...' : 'Crear Proceso'}
              </button>
              <button
                type="button"
                onClick={() => setShowNewForm(false)}
                className="border border-cotation px-4 py-2.5 text-xs uppercase tracking-wider text-slatejur"
              >
                Cancelar
              </button>
            </div>
          </form>
        )}

        {/* Listado de Licitaciones */}
        <div className="mt-8 space-y-4">
          {tenders.length === 0 ? (
            <div className="border border-cotation bg-ivory p-10 text-center">
              <Clock className="mx-auto h-7 w-7 text-brass" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-obsidian">
                Aún no tienes procesos registrados
              </h3>
              <p className="mt-1 text-sm text-slatejur">
                Haz clic en &ldquo;Nuevo Proceso&rdquo; para cargar tu primera
                licitación y adjuntar los documentos base (RUP, estados
                financieros, pólizas).
              </p>
            </div>
          ) : (
            tenders.map((tender) => (
              <div
                key={tender.id}
                className="border border-cotation bg-ivory p-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-cotation pb-4 md:flex-row md:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                      <span className="bg-obsidian px-2.5 py-1 text-parchment">
                        {tender.process_code}
                      </span>
                      <span className="border border-cotation px-2.5 py-1 text-obsidian">
                        {tender.platform}
                      </span>
                      <span className="border border-brass/50 bg-brass/10 px-2.5 py-1 text-brass">
                        {tender.stage}
                      </span>
                      <span className="text-slatejur">
                        Veredicto: {tender.viability_verdict}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-obsidian">
                      {tender.title}
                    </h3>
                    <p className="mt-1 text-xs text-slatejur">
                      Entidad: {tender.entity_name}
                      {tender.closing_date
                        ? ` · Cierre: ${tender.closing_date}`
                        : ''}
                    </p>
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-2 border border-obsidian bg-alabaster px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-obsidian transition-colors hover:bg-obsidian hover:text-parchment">
                    {uploadingId === tender.id ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Subiendo...
                      </>
                    ) : (
                      <>
                        <FileUp className="h-4 w-4 text-brass" />
                        Cargar Documento Base
                      </>
                    )}
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => handleUploadDocument(tender, e)}
                    />
                  </label>
                </div>

                {Array.isArray(tender.documents) &&
                  tender.documents.length > 0 && (
                    <div className="mt-4">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-slatejur">
                        DOCUMENTOS CARGADOS ({tender.documents.length})
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {tender.documents.map((doc, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 border border-cotation bg-alabaster px-3 py-1.5 font-mono text-xs text-obsidian"
                          >
                            <FileCheck2 className="h-3.5 w-3.5 text-verdict" />
                            {doc.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
