import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://ianzro.com' },
    { url: 'https://ianzro.com/services/ai-app-rescue' },
    { url: 'https://ianzro.com/services/legacy-modernization' },
    { url: 'https://ianzro.com/profile' }
  ];
}
