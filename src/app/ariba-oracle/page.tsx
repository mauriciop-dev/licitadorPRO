import type { Metadata } from 'next';
import { LANDINGS } from '@/lib/landings-data';
import { LandingTemplate } from '@/components/LandingTemplate';
import { SITE_URL } from '@/lib/brand';

const config = LANDINGS['ariba-oracle'];

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: config.metaTitle,
    description: config.metaDescription,
    alternates: {
      canonical: `${SITE_URL}${config.slug}`,
    },
    openGraph: {
      title: config.metaTitle,
      description: config.metaDescription,
      url: `${SITE_URL}${config.slug}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: config.metaTitle,
      description: config.metaDescription,
    },
  };
}

export default function AribaOraclePage() {
  return <LandingTemplate config={config} />;
}
