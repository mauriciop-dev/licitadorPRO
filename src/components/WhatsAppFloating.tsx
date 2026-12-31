'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { MessageSquare } from 'lucide-react';
import { getWhatsAppUrl, type RouteKey } from '@/lib/brand';

function resolveRouteKey(pathname: string): RouteKey {
  if (pathname.startsWith('/secop')) return 'secop';
  if (pathname.startsWith('/onu')) return 'onu';
  if (pathname.startsWith('/ariba-oracle')) return 'ariba-oracle';
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin'))
    return 'portal';
  return 'home';
}

export function WhatsAppFloating() {
  const pathname = usePathname();
  const routeKey = resolveRouteKey(pathname);
  const href = getWhatsAppUrl(routeKey);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a LicitadorPro por WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 border border-brass bg-obsidian px-4 py-3 text-xs font-semibold uppercase tracking-wider text-parchment shadow-lg transition-all hover:bg-brass hover:text-parchment"
    >
      <MessageSquare className="h-4 w-4 text-brass-light" />
      <span className="hidden sm:inline">Mesa de Licitaciones</span>
    </a>
  );
}
