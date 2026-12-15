'use client';

import { motion } from 'motion/react';
import { ArrowUpRight, Mail, Moon, Sun } from 'lucide-react';
import { GithubIcon, InstagramIcon, LinkedinIcon, TelegramIcon } from './SocialIcons';
import { SeasonFooterAccent } from './seasons';
import { Lang, LANGS, LANG_LABELS, SITE_CONTACT, SiteCopy } from '../data/content';
import { langPath } from '../data/seo';

const LEAVE_REQUEST: Record<Lang, string> = { uz: 'So‘rov qoldirish', ru: 'Оставить заявку', en: 'Leave a request' };

interface CtaAndFooterProps {
  footerCopy: SiteCopy['footer'];
  navCopy: SiteCopy['nav'];
  isDark: boolean;
  lang: Lang;
  onToggleTheme: (dark: boolean) => void;
  onChangeLang: (lang: Lang) => void;
  onStartProject: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const CtaAndFooter: React.FC<CtaAndFooterProps> = ({
  footerCopy,
  navCopy,
  isDark,
  lang,
  onToggleTheme,
  onChangeLang,
  onStartProject,
  onOpenLegal,
}) => {
  return (
    <>
      {/* Section 9: Typography Footer */}
      <footer className="px-3 sm:px-6 pt-0 pb-[max(24px,env(safe-area-inset-bottom))] sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-[1360px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#080B07] text-[#F3F3EE] shadow-[0_24px_60px_-24px_rgba(11,12,11,0.45)] dark:shadow-none px-5 pt-7 pb-4 min-[400px]:px-6 sm:px-12 sm:pt-12 sm:pb-7"
        >
          {/* SEASON SLOT: footer card decoration (icicles on top, snow mounds at the bottom) */}
          <SeasonFooterAccent />
          {/* Logo mark watermark */}
          <svg
            viewBox="0 0 112 96"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-12 w-[260px] sm:-right-16 sm:-bottom-24 sm:w-[560px] opacity-[0.07]"
          >
            <path
              d="M12 90V44C12 22.4609 27.67 7 47 7C66.33 7 80 21.5 80 42V55L61 90H57V43C57 32.5 52.8 25.5 46 25.5C39.2 25.5 34.5 32.5 34.5 43V90H12Z"
              fill="#F3F3EE"
            />
            <path d="M84.5 7H105.5L69.5 90H48.5L84.5 7Z" fill="#F3F3EE" />
          </svg>

          <div className="relative z-10">
            {/* Wordmark + tagline */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8 pb-6 sm:pb-10">
              <a
                href="#home"
                aria-label={footerCopy.homeLabel}
                className="font-display font-bold uppercase leading-[0.9] tracking-[-0.055em] text-[#F3F3EE] select-none text-[clamp(52px,16.5vw,170px)] lg:text-[clamp(120px,13.5vw,225px)]"
              >
                NEX<span className="text-[#B5FF1D]">V</span>ULT
              </a>
              <div className="flex items-start gap-4 lg:max-w-[240px] lg:pt-3 shrink-0">
                <p className="text-[13px] sm:text-sm leading-relaxed text-[#A4AB9F] max-w-[220px] sm:max-lg:max-w-sm">
                  {footerCopy.tagline}
                </p>
                <button
                  type="button"
                  onClick={onStartProject}
                  aria-label={LEAVE_REQUEST[lang]}
                  className="icon-btn-glass chip-glass-dark w-11 h-11 rounded-full shrink-0"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="h-px bg-white/[0.1]" />

            {/* Nav links */}
            <nav
              aria-label={footerCopy.navLabel}
              className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-4 sm:gap-x-8 py-3 sm:py-6 text-sm text-[#D5DAD0]"
            >
              {(['home', 'services', 'portfolio', 'about', 'process', 'faq', 'contact'] as const).map((k) => (
                <a
                  key={k}
                  href={`#${k}`}
                  className="link-underline inline-flex items-center min-h-[44px] lg:min-h-[34px] w-fit"
                >
                  {navCopy[k]}
                </a>
              ))}
            </nav>

            <div className="h-px bg-white/[0.1]" />

            {/* Bottom row */}
            <div className="pt-4 sm:pt-5 flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:justify-between text-xs text-[#8E968C]">
              <div className="flex flex-col items-center text-center gap-y-1 sm:flex-row sm:flex-wrap sm:text-left sm:gap-x-5 lg:flex-nowrap">
                <span>{footerCopy.copyright}</span>
                <div className="flex flex-col items-center sm:flex-row sm:gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="link-underline inline-flex items-center justify-center min-h-[44px] px-1 cursor-pointer"
                  >
                    {footerCopy.privacy}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="link-underline inline-flex items-center justify-center min-h-[44px] px-1 cursor-pointer"
                  >
                    {footerCopy.terms}
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-center gap-y-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start gap-x-4">
                <div className="flex items-center gap-2" role="group" aria-label={footerCopy.themeLabel}>
                  <button
                    type="button"
                    aria-pressed={isDark}
                    aria-label={footerCopy.darkLabel}
                    onClick={() => onToggleTheme(true)}
                    className="chip-glass chip-glass-dark inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] min-w-[44px] lg:min-h-[40px] lg:min-w-0 rounded-full text-xs"
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span className="hidden min-[400px]:inline">{footerCopy.darkLabel}</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={!isDark}
                    aria-label={footerCopy.lightLabel}
                    onClick={() => onToggleTheme(false)}
                    className="chip-glass chip-glass-dark inline-flex items-center justify-center gap-1.5 px-3 min-h-[44px] min-w-[44px] lg:min-h-[40px] lg:min-w-0 rounded-full text-xs"
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span className="hidden min-[400px]:inline">{footerCopy.lightLabel}</span>
                  </button>
                </div>

                <div role="group" aria-label={footerCopy.langLabel} className="flex items-center gap-2">
                  {LANGS.map((code) => {
                    const active = lang === code;
                    return (
                      <a
                        key={code}
                        href={langPath(code)}
                        hrefLang={code}
                        lang={code}
                        aria-current={active ? 'page' : undefined}
                        title={LANG_LABELS[code].native}
                        onClick={(e) => {
                          // Modified clicks open the URL normally; plain clicks switch in place.
                          if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                          e.preventDefault();
                          if (!active) onChangeLang(code);
                        }}
                        className={`chip-glass chip-glass-dark inline-flex items-center px-3 min-h-[44px] min-w-[44px] lg:min-h-[40px] lg:min-w-0 rounded-full text-xs ${
                          active ? '!bg-white/[0.12] !text-[#F4F6F1]' : ''
                        }`}
                      >
                        {LANG_LABELS[code].short}
                      </a>
                    );
                  })}
                </div>

                {/* Social Links — configured in data/content.ts (SITE_CONTACT) */}
                <div className="flex items-center gap-2 text-[#C4CABF]">
                  {[
                    { href: SITE_CONTACT.telegram, label: 'Telegram', Icon: TelegramIcon },
                    { href: SITE_CONTACT.instagram, label: 'Instagram', Icon: InstagramIcon },
                    { href: SITE_CONTACT.github, label: 'GitHub', Icon: GithubIcon },
                    { href: SITE_CONTACT.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
                    { href: SITE_CONTACT.email ? `mailto:${SITE_CONTACT.email}` : '', label: 'Email', Icon: Mail },
                  ]
                    .filter((s) => s.href)
                    .map(({ href, label, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        aria-label={label}
                        className="icon-btn-glass chip-glass-dark w-11 h-11 lg:w-10 lg:h-10 rounded-xl"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    ))}
                  {!SITE_CONTACT.telegram && (
                    <button
                      type="button"
                      onClick={onStartProject}
                      aria-label={LEAVE_REQUEST[lang]}
                      className="icon-btn-glass chip-glass-dark w-11 h-11 lg:w-10 lg:h-10 rounded-xl"
                    >
                      <TelegramIcon className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </footer>
    </>
  );
};
