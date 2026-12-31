import React from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient, isSupabaseConfiguredServer } from '@/lib/supabase/server';
import { AdminClient } from './AdminClient';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!isSupabaseConfiguredServer()) {
    redirect('/dashboard');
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
    .select('role')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'admin') {
    return (
      <section className="min-h-[calc(100vh-140px)] bg-alabaster py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl border border-terracotta/40 bg-ivory p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
            ACCESO RESTRINGIDO
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
            Vista exclusiva para administradores
          </h1>
          <p className="mt-3 text-sm text-slatejur">
            Tu cuenta tiene rol de cliente. Si necesitas acceso administrativo,
            solicítalo al arquitecto titular en Supabase.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-block bg-obsidian px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-parchment"
          >
            Volver al Portal de Clientes
          </Link>
        </div>
      </section>
    );
  }

  const [{ data: leads }, { data: clients }, { data: tenders }] =
    await Promise.all([
      supabase.from('leads').select('*').order('created_at', { ascending: false }),
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('tenders').select('*').order('created_at', { ascending: false }),
    ]);

  return (
    <AdminClient
      initialLeads={leads || []}
      clients={clients || []}
      initialTenders={tenders || []}
    />
  );
}
