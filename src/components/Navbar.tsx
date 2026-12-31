'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { getWhatsAppUrl, type RouteKey } from '@/lib/brand';

function getRouteKey(pathname: string): RouteKey {
  if (pathname.startsWith('/secop')) return 'secop';
  if (pathname.startsWith('/onu')) return 'onu';
  if (pathname.startsWith('/ariba-oracle')) return 'ariba-oracle';
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin'))
    return 'portal';
  return 'home';
}

const NAV_LINKS = [
  { href: '/secop', label: 'SECOP II' },
  { href: '/onu', label: 'ONU / UNGM' },
  { href: '/ariba-oracle', label: 'SAP Ariba & Oracle' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const routeKey = getRouteKey(pathname);
  const whatsappHref = getWhatsAppUrl(routeKey);

  return (
    <header className="sticky top-0 z-50 border-b border-cotation-dark bg-obsidian text-parchment">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="focus:outline-none">
          <BrandMark
            variant="dark"
            size="sm"
            showWordmark
            showTagline={false}
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  active
                    ? 'text-brass-light border-b border-brass-light pb-0.5'
                    : 'text-parchment/80 hover:text-parchment'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 border border-cotation-dark px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-parchment/90 transition-colors hover:border-brass-light hover:text-brass-light"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-brass-light" />
            Portal Clientes
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-brass px-4 py-2 text-xs font-semibold uppercase tracking-wider text-parchment transition-colors hover:bg-brass-light"
          >
            Diagnóstico WhatsApp
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="inline-flex items-center justify-center border border-cotation-dark p-2 text-parchment md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-cotation-dark bg-obsidian-deep px-4 py-5 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-sm font-medium text-parchment/90"
            >
              Inicio
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-parchment/90"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-cotation-dark pt-4">
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 border border-cotation-dark px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-parchment"
              >
                <ShieldCheck className="h-4 w-4 text-brass-light" />
                Portal Clientes
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-brass px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-parchment"
              >
                Diagnóstico por WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
