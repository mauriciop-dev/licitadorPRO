import type { Metadata } from 'next';
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppFloating } from '@/components/WhatsAppFloating';
import { BRAND, SITE_URL } from '@/lib/brand';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} | Arquitectura de Licitaciones · Consultoría Estratégica`,
    template: `%s`,
  },
  description:
    'Servicio B2B de outsourcing y arquitectura de licitaciones para SECOP II (Colombia), agencias de la ONU (UNGM), SAP Ariba y Oracle. De los pliegos a la adjudicación, sin carga operativa.',
  keywords: [
    'licitaciones SECOP II',
    'outsourcing de licitaciones Colombia',
    'consultoría licitaciones ONU UNGM',
    'SAP Ariba proveedores',
    'Oracle Supplier Portal',
    'LicitadorPro',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: SITE_URL,
    siteName: BRAND.name,
    title: `${BRAND.name} | Ingeniería Operativa para Ganar Licitaciones`,
    description:
      'Externaliza la estructuración, auditoría documental y radicación de licitaciones en SECOP II, ONU (UNGM), SAP Ariba y Oracle.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} | Arquitectura de Licitaciones`,
    description:
      'Outsourcing estratégico de licitaciones en SECOP II, UNGM, SAP Ariba y Oracle.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${newsreader.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-alabaster text-obsidian antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloating />
      </body>
    </html>
  );
}
