import React from 'react';
import Link from 'next/link';
import { BrandMark } from './BrandMark';
import { BRAND, getWhatsAppUrl } from '@/lib/brand';

export function Footer() {
  return (
    <footer className="border-t border-cotation-dark bg-obsidian-deep text-parchment">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark variant="dark" size="md" showWordmark showTagline />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-parchment/70">
              {BRAND.sloganPrimary} {BRAND.sloganSecondary}
            </p>
            <p className="mt-4 font-mono text-xs text-brass-light">
              {BRAND.domain} · {BRAND.email}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-brass-light">
              Verticales
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-parchment/75">
              <li>
                <Link href="/secop" className="hover:text-parchment transition-colors">
                  I. Contratación Estatal (SECOP II)
                </Link>
              </li>
              <li>
                <Link href="/onu" className="hover:text-parchment transition-colors">
                  II. Naciones Unidas (UNGM)
                </Link>
              </li>
              <li>
                <Link href="/ariba-oracle" className="hover:text-parchment transition-colors">
                  III. SAP Ariba & Oracle
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-brass-light">
              Plataforma
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-parchment/75">
              <li>
                <Link href="/login" className="hover:text-parchment transition-colors">
                  Iniciar Sesión
                </Link>
              </li>
              <li>
                <Link href="/registro" className="hover:text-parchment transition-colors">
                  Registro de Empresa
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-parchment transition-colors">
                  Portal de Clientes
                </Link>
              </li>
              <li>
                <Link href="/llms.txt" className="hover:text-parchment transition-colors">
                  llms.txt (GEO)
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-brass-light">
              Contacto Directo
            </h3>
            <div className="mt-4 space-y-3 text-sm text-parchment/75">
              <p>Atención ejecutiva B2B para Colombia y Latinoamérica.</p>
              <a
                href={getWhatsAppUrl('home')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-brass-light px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-brass-light transition-colors hover:bg-brass hover:text-parchment"
              >
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cotation-dark pt-6 text-xs text-parchment/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} LicitadorPro. Rigor Arquitectónico &
            Precisión Contractual.
          </p>
          <p className="font-mono">MARK v1.0 · Claroscuro Editorial</p>
        </div>
      </div>
    </footer>
  );
}
