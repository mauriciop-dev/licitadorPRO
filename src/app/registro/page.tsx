'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { BrandMark } from '@/components/BrandMark';

export default function RegistroPage() {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [nitOrCountry, setNitOrCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    if (!isSupabaseConfigured()) {
      setErrorMsg(
        'Supabase aún no está configurado en las variables de entorno (.env.local).'
      );
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
          company_name: companyName.trim(),
          nit_or_country: nitOrCountry.trim(),
          phone: phone.trim(),
        },
      },
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
      return;
    }

    setDone(true);
    setLoading(false);
  }

  return (
    <section className="min-h-[calc(100vh-140px)] bg-alabaster bg-architectural-grid py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl border border-cotation bg-ivory p-8 sm:p-10">
        <div className="mb-8 border-b border-cotation pb-6">
          <BrandMark variant="light" size="sm" showWordmark />
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-brass">
            ALTA DE PROVEEDOR · PORTAL B2B
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-obsidian">
            Registro de Empresa
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-slatejur">
            Crea tu cuenta corporativa para radicar documentos base y dar
            seguimiento a tus licitaciones en SECOP II, UNGM, Ariba u Oracle.
          </p>
        </div>

        {done ? (
          <div className="border border-verdict/30 bg-alabaster p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 shrink-0 text-verdict" />
              <div>
                <h2 className="font-serif text-2xl font-semibold text-obsidian">
                  Cuenta corporativa creada
                </h2>
                <p className="mt-2 text-sm text-slatejur">
                  Revisa tu correo electrónico (<span className="font-mono">{email}</span>) para confirmar tu cuenta e ingresar al Portal de Clientes.
                </p>
                <Link
                  href="/login"
                  className="mt-5 inline-flex items-center gap-2 bg-obsidian px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-parchment hover:bg-brass"
                >
                  Ir a Iniciar Sesión
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/80">
                Nombre completo
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Laura Gómez"
                className="w-full border border-cotation bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-brass focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/80">
                Empresa / Razón Social
              </label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Constructora Norte S.A.S."
                className="w-full border border-cotation bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-brass focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/80">
                NIT / País
              </label>
              <input
                type="text"
                required
                value={nitOrCountry}
                onChange={(e) => setNitOrCountry(e.target.value)}
                placeholder="900.456.789-1 · Colombia"
                className="w-full border border-cotation bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-brass focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/80">
                WhatsApp / Teléfono
              </label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+57 310 000 0000"
                className="w-full border border-cotation bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-brass focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/80">
                Correo corporativo
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="licitaciones@empresa.com"
                className="w-full border border-cotation bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-brass focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/80">
                Contraseña (mín. 6 caracteres)
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-cotation bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-brass focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="sm:col-span-2 border border-terracotta/40 bg-terracotta/10 px-3 py-2 text-xs text-terracotta">
                {errorMsg}
              </p>
            )}

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 bg-brass px-6 py-3 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:bg-brass-light disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creando cuenta...
                  </>
                ) : (
                  <>
                    Registrar Empresa
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 border-t border-cotation pt-5 text-center text-xs text-slatejur">
          ¿Ya tienes acceso?{' '}
          <Link
            href="/login"
            className="font-semibold text-obsidian underline decoration-brass underline-offset-4 hover:text-brass"
          >
            Inicia sesión aquí
          </Link>
        </div>
      </div>
    </section>
  );
}
