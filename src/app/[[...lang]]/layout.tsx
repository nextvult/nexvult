import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Geist_Mono, Onest } from 'next/font/google';
import { LANGS } from '@/data/content';
import { SITE_URL } from '@/data/seo';
import { resolveLang } from './lang';
import '../globals.css';
import '../liquid.css';
import '../transitions.css';
import '../winter.css';

const sans = Onest({ subsets: ['latin', 'latin-ext'], variable: '--font-onest', display: 'swap' });
const display = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});
const mono = Geist_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist-mono',
  display: 'swap',
});

// uz is served at "/" (empty optional catch-all), ru and en at "/ru" and "/en".
export function generateStaticParams() {
  return LANGS.map((l) => ({ lang: l === 'uz' ? [] : [l] }));
}
// Unknown paths (/foo, /uz, /ru/x) fall through to page.tsx, which calls notFound() so the
// custom not-found.tsx renders inside this layout with a 404 status.

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const yandexVerification = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'NEXVULT',
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  ...(googleVerification || yandexVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(yandexVerification ? { yandex: yandexVerification } : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#060806' },
    { media: '(prefers-color-scheme: light)', color: '#F6F7F4' },
  ],
};

// Runs before first paint: applies the saved theme so there is no light/dark flash.
const themeScript = `(function(){try{var t=localStorage.getItem('nexvult-theme');var d=t?t==='dark':true;var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

// Without JavaScript (some crawlers, reader modes) motion's entrance states (inline opacity:0 /
// transforms) would never animate in; show everything as-is instead. No effect when JS runs.
const noJsStyle = `<style>[style*="opacity:0"]{opacity:1!important}[style*="transform:translate"]{transform:none!important}</style>`;

export default async function RootLayout({ children, params }: LayoutProps<'/[[...lang]]'>) {
  const lang = resolveLang((await params).lang) ?? 'uz';
  return (
    <html
      lang={lang}
      className={`dark ${sans.variable} ${display.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript dangerouslySetInnerHTML={{ __html: noJsStyle }} />
      </head>
      <body className="bg-[#F6F7F4] text-[#0D0F0C] dark:bg-[#060806] dark:text-[#F4F6F1] antialiased selection:bg-[#B4FF1C] selection:text-[#080A08]">
        {children}
      </body>
    </html>
  );
}
