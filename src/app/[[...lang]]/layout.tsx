import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Golos_Text, Unbounded } from 'next/font/google';
import { LANGS } from '@/data/content';
import { SITE_URL } from '@/data/seo';
import { resolveLang } from './lang';
import '../globals.css';
import '../liquid.css';
import '../transitions.css';
import '../winter.css';

// One pair covers Latin + Cyrillic for uz/ru/en (no per-language font switching).
// Body/UI: Golos Text (variable 400–900). Display: Unbounded (variable 200–900); heading weight,
// tracking and size are tuned in globals.css because Unbounded is a wide face.
// `subsets` only decides what is preloaded: the generated CSS still contains every subset
// (cyrillic, latin-ext) behind unicode-range, so /ru downloads cyrillic on demand. Uzbek's
// o‘/g‘ use U+2018 (and U+02BB where typed), both inside the latin subset.
const sans = Golos_Text({ subsets: ['latin'], variable: '--font-golos', display: 'swap' });
const display = Unbounded({ subsets: ['latin'], variable: '--font-unbounded', display: 'swap' });
const mono = Geist_Mono({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist-mono',
  display: 'swap',
  preload: false, // only used for small numerals below the fold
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
  authors: [{ name: 'NEXVULT', url: SITE_URL }],
  creator: 'NEXVULT',
  publisher: 'NEXVULT',
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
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
// Lightweight splash: pure HTML/CSS, hidden as soon as the page has loaded (capped at 1.8s so a
// slow image never blocks the user). Toggled via a data attribute on <html> (which already has
// suppressHydrationWarning), so React hydration is not affected.
const loaderScript = `(function(){var r=document.documentElement,t0=Date.now(),done=false;function h(){if(done)return;done=true;setTimeout(function(){r.setAttribute('data-loaded','')},Math.max(0,900-(Date.now()-t0)))}if(document.readyState==='complete')h();else{addEventListener('load',h,{once:true});setTimeout(h,2000)}})();`;

const noJsStyle = `<style>#nx-loader{display:none!important}[style*="opacity:0"]{opacity:1!important}[style*="transform:translate"]{transform:none!important}</style>`;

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
        <div id="nx-loader" aria-hidden="true">
          <div className="nx-loader-inner">
            <svg viewBox="0 0 112 96" fill="none" className="nx-loader-logo">
              <defs>
                <clipPath id="nx-blade-clip">
                  <path d="M84.5 7H105.5L69.5 90H48.5L84.5 7Z" />
                </clipPath>
              </defs>
              <path
                className="nx-loader-arch"
                pathLength={1}
                d="M12 90V44C12 22.4609 27.67 7 47 7C66.33 7 80 21.5 80 42V55L61 90H57V43C57 32.5 52.8 25.5 46 25.5C39.2 25.5 34.5 32.5 34.5 43V90H12Z"
              />
              <g className="nx-loader-blade">
                <path d="M84.5 7H105.5L69.5 90H48.5L84.5 7Z" />
                <g clipPath="url(#nx-blade-clip)">
                  <rect className="nx-loader-glint" x="40" y="-20" width="70" height="16" fill="#fff" />
                </g>
              </g>
            </svg>
            <span className="nx-loader-word font-display">
              NEX<span>V</span>ULT
            </span>
          </div>
        </div>
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
        {children}
      </body>
    </html>
  );
}
