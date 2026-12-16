'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { flushSync } from 'react-dom';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { Lang, LANGS, ProjectItem, SITE_COPY } from './data/content';
import { langPath } from './data/seo';
import {
  SectionId,
  SECTION_HASH_EVENT,
  SECTION_IDS,
  focusSection,
  getVisibleSection,
  parseSectionHash,
  sectionHash,
  sectionScrollTop,
  writeSectionHash,
} from './lib/sections';
import { Navbar } from './components/Navbar';
import { SeasonBackground } from './components/seasons';
import { HeroSculpture } from './components/HeroSculpture';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { MetricsAndPartner } from './components/MetricsAndPartner';
import { SmoothScroll } from './components/SmoothScroll';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { CtaAndFooter } from './components/CtaAndFooter';
import { InquiryModal, LegalModal, ProjectModal, ShowcaseModal } from './components/Modals';

const SKIP: Record<Lang, string> = { uz: 'Asosiy kontentga o‘tish', ru: 'Перейти к содержимому', en: 'Skip to content' };

// Survives App remounts caused by client-side language navigation (not used during hydration).
let lastIsDark: boolean | null = null;
let lastActiveSection: SectionId = 'home';
let skipLangHashScroll: { url: string; until: number } | null = null;

// A pending language switch: resolved once the new language has committed to the DOM,
// so the View Transition snapshots the old and the new page.
let pendingLangSwap: { lang: Lang; done: () => void } | null = null;

function isSuppressedLangHash(): boolean {
  const skip = skipLangHashScroll;
  if (!skip || Date.now() > skip.until) return false;
  return window.location.pathname + window.location.search + window.location.hash === skip.url;
}

export default function App({ lang }: { lang: Lang }) {
  const router = useRouter();
  const [isDark, setIsDark] = useState(() => lastIsDark ?? true);
  const [activeSection, setActiveSection] = useState<SectionId>(() => lastActiveSection);
  const activeSectionRef = useRef<SectionId>(lastActiveSection);
  const hashRef = useRef('');

  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showcaseOpen, setShowcaseOpen] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);

  const langRef = useRef(lang);
  langRef.current = lang;
  const copy = SITE_COPY[lang];

  const [prefsLoaded, setPrefsLoaded] = useState(false);

  const applyActive = useCallback((id: SectionId, syncHash = true) => {
    const hash = sectionHash(id);
    if (syncHash && window.location.hash !== hash) {
      writeSectionHash(id, 'replace');
      hashRef.current = hash;
    }
    if (activeSectionRef.current === id) return;
    activeSectionRef.current = id;
    lastActiveSection = id;
    setActiveSection(id);
  }, []);

  // Restore saved theme (the inline script in layout already painted the right theme)
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('nexvult-theme');
      if (savedTheme) setIsDark(savedTheme === 'dark');
    } catch {}
    setPrefsLoaded(true);
  }, []);

  // The language comes from the route. Keep <html lang> in sync after client-side navigations
  // and finish a pending language-switch transition once the new language is on screen.
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    if (pendingLangSwap && pendingLangSwap.lang === lang) {
      pendingLangSwap.done();
      pendingLangSwap = null;
    }
  }, [lang]);

  // Prefetch the other language pages so switching is instant
  useEffect(() => {
    LANGS.forEach((l) => l !== lang && router.prefetch(langPath(l)));
  }, [lang, router]);

  // Smooth theme switch: View Transitions crossfade, with a CSS-transition fallback
  const toggleTheme = useCallback((next: boolean) => {
    const root = document.documentElement;
    const apply = () => {
      root.classList.toggle('dark', next);
      root.style.colorScheme = next ? 'dark' : 'light';
      flushSync(() => setIsDark(next));
    };
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      apply();
      return;
    }
    if (typeof document.startViewTransition === 'function') {
      document.startViewTransition(apply);
      return;
    }
    root.classList.add('theme-transition');
    apply();
    window.setTimeout(() => root.classList.remove('theme-transition'), 400);
  }, []);

  // Language switch = client-side navigation to the language's URL (/, /ru, /en), keeping the
  // query, section hash and scroll position. Wrapped in a View Transition (blur crossfade);
  // CSS-class fallback without the API.
  const changeLang = useCallback(
    (next: Lang) => {
      if (next === langRef.current) return;
      try {
        localStorage.setItem('nexvult-lang', next);
      } catch {}
      const href = langPath(next) + window.location.search + window.location.hash;
      if (window.location.hash) skipLangHashScroll = { url: href, until: Date.now() + 2000 };
      const navigate = () => router.push(href, { scroll: false });
      const root = document.documentElement;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        navigate();
        return;
      }
      if (typeof document.startViewTransition === 'function') {
        root.dataset.vt = 'lang';
        const vt = document.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              const timer = window.setTimeout(resolve, 900); // never freeze the page on a slow network
              pendingLangSwap = {
                lang: next,
                done: () => {
                  window.clearTimeout(timer);
                  resolve();
                },
              };
              navigate();
            }),
        );
        vt.finished.finally(() => {
          delete document.documentElement.dataset.vt;
        });
        return;
      }
      pendingLangSwap = {
        lang: next,
        done: () => {
          const main = document.getElementById('main');
          main?.classList.remove('lang-fade');
          void main?.offsetWidth;
          main?.classList.add('lang-fade');
          window.setTimeout(() => main?.classList.remove('lang-fade'), 260);
        },
      };
      navigate();
    },
    [router],
  );

  // Sync Tailwind dark class on <html> and persist
  useEffect(() => {
    if (!prefsLoaded) return;
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    lastIsDark = isDark;
    try {
      localStorage.setItem('nexvult-theme', isDark ? 'dark' : 'light');
    } catch {}
  }, [isDark, prefsLoaded]);

  // Lock page scroll while any modal is open (prevents background scroll on mobile)
  const anyModalOpen = inquiryOpen || showcaseOpen || !!selectedProject || !!legalType;
  useEffect(() => {
    if (!anyModalOpen) return;
    // html has `scrollbar-gutter: stable`, so hiding overflow never shifts the layout
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [anyModalOpen]);

  useEffect(() => {
    let raf = 0;

    const measure = () => {
      applyActive(getVisibleSection());
    };
    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        measure();
      });
    };
    const goToHash = (behavior: ScrollBehavior, withFocus: boolean) => {
      const id = parseSectionHash(window.location.hash);
      if (!id) return;
      window.scrollTo({ top: sectionScrollTop(id), behavior });
      applyActive(id, false);
      if (withFocus) focusSection(id);
    };
    const onHistoryChange = () => {
      const hash = window.location.hash;
      if (hash === hashRef.current) return;
      hashRef.current = hash;
      if (isSuppressedLangHash()) return;
      goToHash('smooth', true);
    };
    const onSectionHashChange = (event: Event) => {
      const id = (event as CustomEvent<SectionId>).detail;
      hashRef.current = sectionHash(id);
      applyActive(id, false);
    };

    if (isSuppressedLangHash()) {
      skipLangHashScroll = null;
      hashRef.current = window.location.hash;
      measure();
    } else if (parseSectionHash(window.location.hash)) goToHash('auto', false);
    else measure();

    const observer = new IntersectionObserver(schedule, {
      rootMargin: '-25% 0px -60% 0px',
      threshold: [0, 0.25, 0.5, 1],
    });
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', onHistoryChange);
    window.addEventListener('popstate', onHistoryChange);
    window.addEventListener(SECTION_HASH_EVENT, onSectionHashChange);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', onHistoryChange);
      window.removeEventListener('popstate', onHistoryChange);
      window.removeEventListener(SECTION_HASH_EVENT, onSectionHashChange);
    };
  }, [applyActive]);

  // Top reading progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const openInquiryWithService = (serviceId?: string) => {
    setPreselectedService(serviceId);
    setInquiryOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll paused={anyModalOpen} />
      <a href="#main" className="skip-link">
        {SKIP[lang]}
      </a>
      <div className="relative min-h-dvh bg-[#F6F7F4] text-[#0B0C0B] dark:bg-[#060806] dark:text-[#F4F6F1] overflow-x-clip transition-colors duration-300">
        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[#68B800] dark:bg-[#B5FF1D] z-50 pointer-events-none"
        />

        {/* SEASON SLOT: global background layer */}
        <SeasonBackground />

        {/* Page content: inert while a modal is open (modals live outside this wrapper) */}
        <div className="contents" inert={anyModalOpen}>
        {/* Sticky 3-Zone Top Bar */}
        <Navbar
          copy={copy.nav}
          activeSection={activeSection}
          onOpenInquiry={() => openInquiryWithService()}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          lang={lang}
          onChangeLang={changeLang}
        />

        <main id="main" className="relative z-10">
          {/* Section 1: Hero */}
          <section id="home" className="screen-hero relative pt-6 pb-4 sm:py-10 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:pt-4 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:pb-4">
            <div className="w-full mx-auto max-w-[1240px] px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-10 lg:gap-8 items-center [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:items-start [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:grid-cols-2 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:gap-6">
                {/* Left Hero Copy */}
                <div className="lg:col-span-6">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-3 mb-4 sm:mb-6 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:mb-2"
                  >
                    <span className="w-6 h-[2px] bg-[#69B500] dark:bg-[#B5FF1D]" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-wide text-[#3A7000] dark:text-[#B5FF1D]">
                      {copy.hero.kicker}
                    </span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display font-semibold tracking-tight leading-[1.06] text-[clamp(1.85rem,9vw,2.3rem)] sm:text-[clamp(2.3rem,4.2vw,3.9rem)] text-[#0B0C0B] dark:text-[#F4F6F1] mb-4 sm:mb-6 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:text-[clamp(1.5rem,3.8vw,1.9rem)] [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:mb-2"
                    style={{ textWrap: 'balance' }}
                  >
                    {copy.hero.titleLine1}
                    <br />
                    <span className="text-[#3A7000] dark:text-[#B5FF1D]">
                      {copy.hero.titleLine2Accent}
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[15px] sm:text-lg leading-relaxed text-[#4D534B] dark:text-[#98A096] max-w-xl mb-6 sm:mb-9 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:text-sm [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:leading-snug [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:mb-3"
                  >
                    {copy.hero.subtitle}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:grid [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:grid-cols-2 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:gap-2"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openInquiryWithService()}
                      className="btn-primary btn-liquid inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-6 py-3 sm:py-3.5 min-h-[48px] text-[13px] sm:text-sm leading-tight text-center sm:whitespace-nowrap shrink-0 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:whitespace-normal [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:px-3 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:py-2 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:min-h-[44px] [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:text-[13px]"
                    >
                      <span>{copy.hero.primaryCta}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => setShowcaseOpen(true)}
                      className="btn-glass btn-liquid group inline-flex items-center justify-center sm:justify-start gap-2 sm:gap-3 pl-2 pr-3 sm:pl-2.5 sm:pr-5 py-2 min-h-[48px] text-[13px] sm:text-sm leading-tight text-left sm:whitespace-nowrap shrink-0 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:whitespace-normal [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:justify-center [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:gap-2 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:pl-2 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:pr-3 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:min-h-[44px] [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:text-[13px]"
                    >
                      <span className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 rounded-full bg-[#B5FF1D]/20 text-[#3A7000] dark:text-[#B5FF1D] flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </span>
                      <span>{copy.hero.secondaryCta}</span>
                    </button>
                  </motion.div>
                </div>

                {/* Right 3D Brand Sculpture */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-6 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:max-w-[min(300px,50vh)] [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:justify-self-center [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:w-full"
                >
                  <HeroSculpture isDark={isDark} />
                </motion.div>
              </div>
            </div>
          </section>

          {/* Section 2: Services */}
          <ServicesSection
            copy={copy.servicesSection}
            onSelectService={(serviceId) => openInquiryWithService(serviceId)}
          />

          {/* Section 3: Portfolio */}
          <PortfolioSection
            copy={copy.portfolioSection}
            onSelectProject={(project) => setSelectedProject(project)}
            onStartProject={() => openInquiryWithService()}
          />

          {/* Sections 4, 5: Why Choose Us + Process */}
          <MetricsAndPartner
            partnerCopy={copy.partnerSection}
            processCopy={copy.processSection}
            isDark={isDark}
            onStartProject={() => openInquiryWithService()}
          />

          <FaqSection lang={lang} onStartProject={() => openInquiryWithService()} />

          {/* Last screen: contact block + footer */}
          <div className="screen-last">
          <ContactSection lang={lang} onStartProject={() => openInquiryWithService()} />

          {/* Footer */}
          <CtaAndFooter
            footerCopy={copy.footer}
            navCopy={copy.nav}
            isDark={isDark}
            lang={lang}
            onToggleTheme={toggleTheme}
            onChangeLang={changeLang}
            onStartProject={() => openInquiryWithService()}
            onOpenLegal={(type) => setLegalType(type)}
          />
          </div>
        </main>
        </div>

        {/* Modals */}
        <InquiryModal
          lang={lang}
          open={inquiryOpen}
          onClose={() => setInquiryOpen(false)}
          copy={copy.modal}
          services={copy.servicesSection.items}
          initialServiceId={preselectedService}
        />

        <ProjectModal
          lang={lang}
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          copy={copy.portfolioSection}
          onBuildSimilar={() => openInquiryWithService()}
        />

        <ShowcaseModal
          lang={lang}
          open={showcaseOpen}
          onClose={() => setShowcaseOpen(false)}
          projects={copy.portfolioSection.items}
          title={copy.modal.demoTitle}
          subtitle={copy.modal.demoSubtitle}
          ctaLabel={copy.hero.primaryCta}
          onStartProject={() => openInquiryWithService()}
        />

        <LegalModal type={legalType} lang={lang} onClose={() => setLegalType(null)} />
      </div>
    </MotionConfig>
  );
}
