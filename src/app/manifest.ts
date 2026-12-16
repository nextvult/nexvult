import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'NEXVULT',
    short_name: 'NEXVULT',
    description:
      'Veb-saytlar, mobil ilovalar va maxsus CRM tizimlarini ishlab chiqadigan IT studiya.',
    lang: 'uz',
    start_url: '/',
    display: 'standalone',
    background_color: '#060806',
    theme_color: '#060806',
    icons: [
      { src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
      { src: '/apple-icon', type: 'image/png', sizes: '180x180' },
    ],
  };
}
