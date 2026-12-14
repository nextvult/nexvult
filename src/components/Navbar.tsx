'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { NexvultLogo } from './NexvultLogo';
import { SeasonHeaderEdge, SeasonLogoAccent } from './seasons';
import { LANGS, LANG_LABELS, Lang, SiteCopy } from '../data/content';
import { langPath } from '../data/seo';

interface NavbarProps {
  copy: SiteCopy['nav'];
  activeSection: string;
  onOpenInquiry: () => void;
  isDark: boolean;
  onToggleTheme: (next: boolean) => void;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;
const BLADE_SPRING = { type: 'spring', stiffness: 520, damping: 42, mass: 0.7 } as const;
const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A7000] dark:focus-visible:ring-[#B5FF1D]';

/** Segmented UZ · RU · EN control; the selected segment carries the lime blade plate. */
const LangSwitch: React.FC<{
  lang: Lang;
  onChange: (lang: Lang) => void;
  label: string;
  idPrefix: string;
  size?: 'md' | 'lg';
  className?: string;
}> = ({ lang, onChange, label, idPrefix, size = 'md', className = '' }) => (
  <div role="group" aria-label={label} className={`nv-lang chip-glass items-center rounded-full ${size === 'lg' ? 'inline-flex' : ''} ${className}`}>
    {LANGS.map((code) => {
      const opt = { code, ...LANG_LABELS[code] };
      const active = lang === code;
      return (
        <a
          key={opt.code}
          href={langPath(code)}
          hrefLang={code}
          lang={opt.code}
          aria-current={active ? 'page' : undefined}
          title={opt.native}
          onClick={(e) => {
            // Let modified clicks (new tab/window) through; otherwise switch smoothly in place.
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            if (!active) onChange(code);
          }}
          className={`relative isolate inline-flex items-center justify-center rounded-full font-semibold tracking-[0.08em] transition-colors duration-200 ${FOCUS_RING} ${
            size === 'lg' ? 'h-10 w-12 text-[13px]' : 'h-10 w-10 text-[11.5px]'
          } ${
            active
              ? 'text-[#0B0C0B] dark:text-[#F4F6F1]'
              : 'text-[#6A7068] hover:text-[#0B0C0B] dark:text-[#8E958C] dark:hover:text-[#F4F6F1]'
          }`}
        >
          {active && (
            <motion.span layoutId={`${idPrefix}-blade`} className="nv-blade-slot nv-blade-slot--lang" transition={BLADE_SPRING} aria-hidden="true">
              {/* neutral plate only, no green */}
              <span className="absolute inset-0 rounded-full bg-white shadow-[0_1px_3px_rgba(11,12,11,0.16),0_0_0_1px_rgba(11,12,11,0.05)] dark:bg-white/[0.12] dark:shadow-none" />
            </motion.span>
          )}
          <span className="relative z-[1]">{opt.short}</span>
        </a>
      );
    })}
  </div>
);

/**
 * Header geometry is taken from the logo mark:
 *  - the lime "blade" (parallelogram leaning ~23° right) is the active/hover nav indicator,
 *    the divider between nav and actions, the mobile active marker and the scrolled accent;
 *  - the rounded "arch" is the pill's caps and the logo's hover target.
 */
export const Navbar: React.FC<NavbarProps> = ({
  copy,
  activeSection,
  onOpenInquiry,
  isDark,
  onToggleTheme,
  lang,
  onChangeLang,
}) => {
  const t = (uzText: string, ruText: string, enText: string) =>
    lang === 'uz' ? uzText : lang === 'ru' ? ruText : enText;
  const themeAria = isDark
    ? t('Yorug‘ rejimga o‘tish', 'Включить светлую тему', 'Switch to light theme')
    : t('Qorong‘i rejimga o‘tish', 'Включить тёмную тему', 'Switch to dark theme');
  const langGroupLabel = t('Sayt tili', 'Язык сайта', 'Site language');
  const ThemeIcon = isDark ? Sun : Moon;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'home', label: copy.home, href: '#home' },
    { id: 'services', label: copy.services, href: '#services' },
    { id: 'portfolio', label: copy.portfolio, href: '#portfolio' },
    { id: 'about', label: copy.about, href: '#about' },
    { id: 'process', label: copy.process, href: '#process' },
    { id: 'faq', label: copy.faq, href: '#faq' },
    { id: 'contact', label: copy.contact, href: '#contact' },
  ];
  const desktopIds = ['services', 'portfolio', 'faq', 'contact'];
  const desktopLinks = links.filter((l) => desktopIds.includes(l.id));

  // Close the mobile menu on Escape and when resizing up to desktop
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => mq.matches && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenisActive = !reduced && window.matchMedia('(pointer: fine)').matches;
    setMobileOpen(false);
    // Desktop: SmoothScroll (Lenis) intercepts anchor clicks itself, so do not double-handle.
    if (lenisActive) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    let target: HTMLElement | null = null;
    try {
      target = document.querySelector<HTMLElement>(decodeURIComponent(href));
    } catch {
      return;
    }
    if (!target) return;
    e.preventDefault();
    const el = target;
    // The collapsing menu shifts layout and aborts native smooth scrolling, so wait for the
    // exit animation (0.28s) to finish before scrolling.
    window.setTimeout(() => {
      requestAnimationFrame(() => {
        if (href === '#home') window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        history.replaceState(null, '', href);
        if (el.tabIndex < 0 && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.focus?.({ preventScroll: true });
      });
    }, 320);
  };

  return (
    <header
      data-scrolled={scrolled || undefined}
      data-open={mobileOpen || undefined}
      className={`site-header nv-header sticky top-7 sm:top-9 mt-6 sm:mt-8 z-40 mx-auto w-[calc(100%-24px)] sm:w-[calc(100%-32px)] max-w-[1240px] rounded-[22px] lg:rounded-full border backdrop-blur-xl backdrop-saturate-150 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.22)] dark:shadow-[0_12px_40px_-10px_rgba(0,0,0,0.7)] ${
        scrolled || mobileOpen
          ? 'bg-[#F6F7F4]/90 dark:bg-[#0A0D0A]/85 border-black/[0.09] dark:border-white/[0.12]'
          : 'bg-[#F6F7F4]/65 dark:bg-[#0A0D0A]/55 border-black/[0.06] dark:border-white/[0.08]'
      }`}
    >
      {/* SEASON SLOT 1/2: top-edge decoration (snow heaps + icicles) */}
      <SeasonHeaderEdge scrolled={scrolled} />

      {/* Scrolled accent: a lime hairline that starts as a blade under the logo and fades out */}
      <span className="nv-accent" aria-hidden="true">
        <span className="nv-accent-blade" />
        <span className="nv-accent-line" />
      </span>

      <div className="site-header-inner nv-inner pl-3 pr-2.5 sm:pl-4 sm:pr-3 lg:pl-5 lg:pr-3 flex items-center justify-between gap-3 lg:gap-5">
        {/* Brand */}
        <a
          href="#home"
          className={`nv-logo-hover group inline-flex items-center min-h-10 rounded-full px-2 -mx-0.5 ${FOCUS_RING}`}
          aria-label={t('NEXVULT bosh sahifa', 'NEXVULT — главная', 'NEXVULT Home')}
        >
          <span className="relative inline-flex">
            <NexvultLogo size="md" interactive />
            {/* SEASON SLOT 2/2: logo cap */}
            <SeasonLogoAccent size="md" />
          </span>
        </a>

        {/* Desktop navigation: a lime blade slides under the active link */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2 ml-auto"
          aria-label={t('Asosiy navigatsiya', 'Основная навигация', 'Primary Navigation')}
          onMouseLeave={() => setHovered(null)}
        >
          {desktopLinks.map((link) => {
            const isActive = activeSection === link.id;
            const isHovered = hovered === link.id && !isActive;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                onMouseEnter={() => setHovered(link.id)}
                onFocus={() => setHovered(link.id)}
                onBlur={() => setHovered(null)}
                className={`relative isolate inline-flex items-center h-10 px-4 text-sm font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors duration-200 ${FOCUS_RING} ${
                  isActive
                    ? 'text-[#0B0C0B] dark:text-[#F4F6F1]'
                    : 'text-[#545A52] hover:text-[#0B0C0B] dark:text-[#9AA198] dark:hover:text-[#F4F6F1]'
                }`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="nv-hover-blade"
                    className="nv-blade-slot"
                    transition={BLADE_SPRING}
                    aria-hidden="true"
                  >
                    <span className="nv-blade-bg nv-blade-bg--hover" />
                  </motion.span>
                )}
                {isActive && (
                  <motion.span
                    layoutId="nv-active-blade"
                    className="nv-blade-slot"
                    transition={BLADE_SPRING}
                    aria-hidden="true"
                  >
                    <span className="nv-blade-bg nv-blade-bg--active">
                      <span className="nv-blade-edge" />
                    </span>
                  </motion.span>
                )}
                <span className="relative z-[1]">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Blade-angled divider between navigation and actions */}
        <span className="nv-divider hidden lg:block" aria-hidden="true" />

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleTheme(!isDark)}
            className="icon-btn-glass w-10 h-10 rounded-full"
            aria-label={themeAria}
          >
            <ThemeIcon className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <LangSwitch
            lang={lang}
            onChange={onChangeLang}
            label={langGroupLabel}
            idPrefix="nv-lang-d"
            className="hidden lg:inline-flex"
          />

          <button
            type="button"
            onClick={onOpenInquiry}
            className="btn-primary btn-liquid hidden sm:inline-flex items-center gap-2 h-10 pl-4 pr-3.5 text-sm whitespace-nowrap shrink-0"
          >
            <span>{copy.cta}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="icon-btn-glass lg:hidden w-10 h-10 rounded-full"
            aria-label={mobileOpen ? t('Menyuni yopish', 'Закрыть меню', 'Close menu') : t('Menyuni ochish', 'Открыть меню', 'Open menu')}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            id="mobile-nav"
            data-lenis-prevent
            className="lg:hidden overflow-hidden"
          >
            <div className="nv-mobile-panel mx-2 mb-2 px-1.5 pt-2 pb-4 max-h-[calc(100dvh-100px)] overflow-y-auto">
              <nav className="flex flex-col" aria-label={t('Mobil navigatsiya', 'Мобильная навигация', 'Mobile Navigation')}>
                {links.map((link, i) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      aria-current={isActive ? 'true' : undefined}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.24, delay: 0.03 + i * 0.025, ease: EASE }}
                      className={`group relative flex items-center gap-3 min-h-11 px-3 rounded-xl text-[15px] font-medium transition-colors ${FOCUS_RING} ${
                        isActive
                          ? 'text-[#0B0C0B] dark:text-[#F4F6F1] bg-[#B5FF1D]/[0.16] dark:bg-[#B5FF1D]/[0.07]'
                          : 'text-[#4B5149] dark:text-[#A4ABA2] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <span
                        className={`nv-mini-blade ${isActive ? 'nv-mini-blade--on' : ''}`}
                        aria-hidden="true"
                      />
                      {link.label}
                    </motion.a>
                  );
                })}
              </nav>
              <div className="mt-2 pt-2 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center gap-2">
                <LangSwitch
                  lang={lang}
                  onChange={onChangeLang}
                  label={langGroupLabel}
                  idPrefix="nv-lang-m"
                  size="lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenInquiry();
                  }}
                  className="btn-primary btn-liquid flex-1 inline-flex items-center justify-center gap-2 min-h-11 px-4 text-sm"
                >
                  <span>{copy.cta}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
