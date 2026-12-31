import React from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient, isSupabaseConfiguredServer } from '@/lib/supabase/server';
import { DashboardClient } from './DashboardClient';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  if (!isSupabaseConfiguredServer()) {
    return (
      <section className="min-h-[calc(100vh-140px)] bg-alabaster py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl border border-cotation bg-ivory p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-brass">
            CONFIGURACIÓN REQUERIDA
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
            Portal de Clientes LicitadorPro
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slatejur">
            Conecta tu proyecto de Supabase configurando{' '}
            <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_URL</code> y{' '}
            <code className="font-mono text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>{' '}
            y ejecutando el esquema SQL en <code className="font-mono text-xs">supabase/schema.sql</code>.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block bg-obsidian px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-parchment"
          >
            Volver al Inicio
          </Link>
        </div>
      </section>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const { data: tenders } = await supabase
    .from('tenders')
    .select('*')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });

  return (
    <DashboardClient
      userEmail={user.email || ''}
      profile={profile}
      initialTenders={tenders || []}
    />
  );
}
