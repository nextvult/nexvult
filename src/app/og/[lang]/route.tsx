import { ImageResponse } from 'next/og';
import { LANGS, type Lang } from '@/data/content';
import { SEO_COPY } from '@/data/seo';

// Per-language Open Graph / Twitter image, prerendered at build time: /og/uz, /og/ru, /og/en
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}
export const dynamicParams = false;

const size = { width: 1200, height: 630 };

export async function GET(_req: Request, ctx: RouteContext<'/og/[lang]'>) {
  const { lang } = await ctx.params;
  const seo = SEO_COPY[(LANGS.includes(lang as Lang) ? lang : 'uz') as Lang];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#060806',
          backgroundImage:
            'radial-gradient(circle at 100% 0%, rgba(181,255,29,0.28) 0%, rgba(181,255,29,0) 55%), linear-gradient(rgba(244,246,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(244,246,241,0.04) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 60px 60px, 60px 60px',
          color: '#F4F6F1',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <svg width="78" height="67" viewBox="0 0 112 96" fill="none">
            <path
              d="M12 90V44C12 22.4609 27.67 7 47 7C66.33 7 80 21.5 80 42V55L61 90H57V43C57 32.5 52.8 25.5 46 25.5C39.2 25.5 34.5 32.5 34.5 43V90H12Z"
              fill="#F4F6F1"
            />
            <path d="M84.5 7H105.5L69.5 90H48.5L84.5 7Z" fill="#B5FF1D" />
          </svg>
          <div style={{ display: 'flex', marginLeft: 24, fontSize: 44, fontWeight: 700, letterSpacing: '0.24em' }}>
            NEX<span style={{ color: '#B5FF1D' }}>V</span>ULT
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            maxWidth: 1040,
          }}
        >
          <span>{seo.ogLine1}</span>
          <span>
            {seo.ogLine2}&nbsp;<span style={{ color: '#B5FF1D' }}>{seo.ogAccent}</span>
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: 28,
            color: 'rgba(244,246,241,0.6)',
            letterSpacing: '0.08em',
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: 6, background: '#B5FF1D', marginRight: 16 }} />
          nexvult.uz · {seo.locality}
        </div>
      </div>
    ),
    {
      ...size,
      headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' },
    },
  );
}
