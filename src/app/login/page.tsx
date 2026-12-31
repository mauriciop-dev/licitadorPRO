'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader2, Lock } from 'lucide-react';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { BrandMark } from '@/components/BrandMark';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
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
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMsg('Credenciales inválidas o usuario no verificado.');
      setLoading(false);
      return;
    }

    router.push('/dashboard');
    router.refresh();
  }

  return (
    <section className="min-h-[calc(100vh-140px)] bg-alabaster bg-architectural-grid py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md border border-cotation bg-ivory p-8 sm:p-10">
        <div className="mb-8 border-b border-cotation pb-6">
          <BrandMark variant="light" size="sm" showWordmark />
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-brass">
            PORTAL DE CLIENTES
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-obsidian">
            Iniciar Sesión
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-slatejur">
            Accede a tu torre de control para consultar el estado de tus
            licitaciones y cargar documentación base.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/80"
            >
              Correo corporativo
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="gerencia@empresa.com"
              className="w-full border border-cotation bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-brass focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/80"
            >
              Contraseña
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-cotation bg-alabaster px-3.5 py-2.5 text-sm text-obsidian focus:border-brass focus:outline-none"
            />
          </div>

          {errorMsg && (
            <p className="border border-terracotta/40 bg-terracotta/10 px-3 py-2 text-xs text-terracotta">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 bg-obsidian px-6 py-3 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:bg-brass disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Validando acceso...
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5 text-brass-light" />
                Ingresar al Portal
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-cotation pt-5 text-center text-xs text-slatejur">
          ¿Tu empresa aún no tiene cuenta?{' '}
          <Link
            href="/registro"
            className="font-semibold text-obsidian underline decoration-brass underline-offset-4 hover:text-brass"
          >
            Regístrate aquí
          </Link>
        </div>
      </div>
    </section>
  );
}
