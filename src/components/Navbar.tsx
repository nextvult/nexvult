'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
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

const BLADE_SPRING = { type: 'spring', stiffness: 520, damping: 42, mass: 0.7 } as const;
/** Mobile menu open/close transition length (ms); keep in sync with the duration-200 classes. */
const MENU_MS = 200;
type MenuState = 'closed' | 'open' | 'closing';
// Survives the remount caused by a language navigation, so the header does not re-animate its height.
let lastScrolled = false;
const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A7000] dark:focus-visible:ring-[#B5FF1D]';

/** Delay before the route change so the plate's slide is seen before the page crossfade (ms). */
const LANG_SLIDE_MS = 150;

/**
 * Segmented UZ · RU · EN control. One neutral plate slides under the selected segment with a
 * plain CSS transform (see `.nv-lang` in liquid.css). The plate moves optimistically on click,
 * then the language route change follows.
 */
const LangSwitch: React.FC<{
  lang: Lang;
  onChange: (lang: Lang) => void;
  label: string;
  /** Stretch the segments across the full width (mobile menu) */
  fill?: boolean;
  className?: string;
}> = ({ lang, onChange, label, fill = false, className = '' }) => {
  const [pending, setPending] = useState<Lang | null>(null);
  const timers = useRef<number[]>([]);
  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };
  useEffect(() => {
    setPending(null);
    return clearTimers;
  }, [lang]);
  const shown = pending ?? lang;

  const pick = (code: Lang) => {
    if (code === shown) return;
    clearTimers();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onChange(code);
      return;
    }
    setPending(code);
    timers.current = [
      window.setTimeout(() => onChange(code), LANG_SLIDE_MS),
      // If the navigation never lands, fall back to the real language.
      window.setTimeout(() => setPending(null), 4000),
    ];
  };

  return (
    <div
      role="group"
      aria-label={label}
      style={{ '--nv-lang-i': LANGS.indexOf(shown) } as React.CSSProperties}
      className={`nv-lang ${fill ? 'nv-lang--fill flex w-full' : 'inline-flex'} ${className}`}
    >
      <span className="nv-lang-plate" aria-hidden="true" />
      {LANGS.map((code) => {
        const opt = LANG_LABELS[code];
        const active = shown === code;
        return (
          <a
            key={code}
            href={langPath(code)}
            hrefLang={code}
            lang={code}
            aria-current={lang === code ? 'page' : undefined}
            title={opt.native}
            onClick={(e) => {
              // Let modified clicks (new tab/window) through; otherwise switch smoothly in place.
              if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              pick(code);
            }}
            className={`relative z-[1] inline-flex items-center justify-center rounded-full font-semibold tracking-[0.08em] transition-colors duration-200 ${FOCUS_RING} ${
              fill ? 'h-11 flex-1 text-[13px]' : 'h-8 w-10 text-[11.5px]'
            } ${
              active
                ? 'text-[#0B0C0B] dark:text-[#F4F6F1]'
                : 'text-[#6A7068] hover:text-[#0B0C0B] dark:text-[#8E958C] dark:hover:text-[#F4F6F1]'
            }`}
          >
            {opt.short}
          </a>
        );
      })}
    </div>
  );
};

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
  // 'closing' keeps the panel mounted while it fades out (pointer-events off, page already unlocked)
  const [menu, setMenu] = useState<MenuState>('closed');
  const mobileOpen = menu === 'open';
  const closeTimer = useRef<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(() => lastScrolled);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      lastScrolled = window.scrollY > 8;
      setScrolled(lastScrolled);
    };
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

  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const openMenu = () => {
    window.clearTimeout(closeTimer.current);
    setMenu('open');
  };

  // Closing is a CSS opacity/transform fade; the page unlocks immediately (menu !== 'open').
  const closeMenu = useCallback((restoreFocus = false) => {
    window.clearTimeout(closeTimer.current);
    setMenu((m) => (m === 'closed' ? m : 'closing'));
    closeTimer.current = window.setTimeout(
      () => setMenu((m) => (m === 'closing' ? 'closed' : m)),
      prefersReduced() ? 0 : MENU_MS,
    );
    if (restoreFocus) toggleRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // While open: Escape closes, Tab stays inside the bottom sheet, resizing to desktop closes,
  // and focus moves into the menu (no visible ring after a tap; keyboard users land on link 1).
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
      }
      const sheet = panelRef.current;
      if (e.key !== 'Tab' || !sheet) return;
      const items = Array.from(
        sheet.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.getClientRects().length > 0);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !sheet.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !sheet.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => mq.matches && closeMenu();
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    panelRef.current?.querySelector<HTMLElement>('a[href]')?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [mobileOpen, closeMenu]);

  // Scroll lock while open. html has `scrollbar-gutter: stable`, so overflow:hidden causes no
  // layout jump; no position:fixed trick, so the scroll position never moves. Always released
  // on close/unmount. Lenis (desktop pointers only) ignores wheel events from the header and the
  // backdrop via data-lenis-prevent, so the page cannot be scrolled behind the menu either.
  useEffect(() => {
    if (!mobileOpen) return;
    const { documentElement: html, body } = document;
    const prev = [html.style.overflow, body.style.overflow];
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prev[0];
      body.style.overflow = prev[1];
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const reduced = prefersReduced();
    const lenisActive = !reduced && window.matchMedia('(pointer: fine)').matches;
    closeMenu();
    // Desktop pointers: SmoothScroll (Lenis) intercepts anchor clicks itself, so do not double-handle.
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
    // The menu overlays the page (no layout shift), so scroll right away: one frame lets React
    // release the scroll lock first.
    requestAnimationFrame(() => {
      let top = 0;
      if (href !== '#home') {
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
        // Full-screen sections (.screen) pad their own top under the header: align them to the viewport top
        const offset = el.classList.contains('screen') ? 0 : margin > 0 ? margin : headerBottom + 16;
        top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
      }
      window.scrollTo({ top, behavior: reduced ? 'instant' : 'smooth' });
      history.replaceState(null, '', href);
      if (el.tabIndex < 0 && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus?.({ preventScroll: true });
    });
  };

  // Drag-to-close for the bottom sheet (handle row only, so the link list still scrolls).
  const [dragY, setDragY] = useState(0);
  const dragStart = useRef<number | null>(null);
  const onSheetDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStart.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onSheetDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStart.current === null) return;
    setDragY(Math.max(0, e.clientY - dragStart.current));
  };
  const onSheetDragEnd = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    if (dragY > 80) closeMenu(true);
    setDragY(0);
  };

  const menuMounted = menu !== 'closed';
  const menuClosing = menu === 'closing';
  const menuLabel = mobileOpen
    ? t('Menyuni yopish', 'Закрыть меню', 'Close menu')
    : t('Menyuni ochish', 'Открыть меню', 'Open menu');

  return (
    <>
    {/* Mobile menu backdrop: plain dim layer (no blur), outside the header because the header's
        backdrop-filter would otherwise become the containing block of this fixed layer. */}
    {menuMounted && (
      <div
        aria-hidden="true"
        data-lenis-prevent
        onClick={() => closeMenu()}
        className={`lg:hidden fixed inset-0 z-[60] touch-none bg-[#0B0C0B]/40 dark:bg-black/65 transition-opacity duration-200 ease-out starting:opacity-0 motion-reduce:transition-none ${
          menuClosing ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      />
    )}
    <header
      ref={headerRef}
      data-scrolled={scrolled || undefined}
      data-open={mobileOpen || undefined}
      data-lenis-prevent={mobileOpen || undefined}
      className={`site-header nv-header sticky top-7 sm:top-9 mt-6 sm:mt-8 [@media(max-height:640px)]:top-2 [@media(max-height:640px)]:mt-2 z-40 mx-auto w-[calc(100%-24px)] sm:w-[calc(100%-32px)] max-w-[1240px] rounded-[22px] lg:rounded-full border backdrop-blur-xl backdrop-saturate-150 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.22)] dark:shadow-[0_12px_40px_-10px_rgba(0,0,0,0.7)] ${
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

      <div className="site-header-inner nv-inner pl-3 pr-2.5 sm:pl-4 sm:pr-3 lg:pl-5 lg:pr-3 flex items-center justify-between gap-2 min-[360px]:gap-3 lg:gap-3 xl:gap-5">
        {/* Brand */}
        <a
          href="#home"
          className={`nv-logo-hover group inline-flex items-center min-h-11 rounded-full px-1.5 min-[360px]:px-2 -mx-0.5 shrink-0 ${FOCUS_RING}`}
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
          className="hidden lg:flex items-center gap-0.5 xl:gap-2 ml-auto"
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
                className={`relative isolate inline-flex items-center h-10 px-3 xl:px-4 text-sm font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors duration-200 ${FOCUS_RING} ${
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
        <div className="flex items-center gap-1.5 min-[360px]:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onToggleTheme(!isDark)}
            className="icon-btn-glass hidden min-[360px]:inline-flex w-11 h-11 rounded-full"
            aria-label={themeAria}
          >
            <ThemeIcon className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <LangSwitch
            lang={lang}
            onChange={onChangeLang}
            label={langGroupLabel}
            className="max-lg:hidden"
          />

          <button
            type="button"
            onClick={onOpenInquiry}
            className="btn-primary btn-liquid hidden sm:inline-flex items-center gap-2 h-11 lg:h-10 pl-4 pr-3.5 text-sm whitespace-nowrap shrink-0"
          >
            <span>{copy.cta}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            ref={toggleRef}
            onClick={() => (mobileOpen ? closeMenu() : openMenu())}
            className="icon-btn-glass lg:hidden w-11 h-11 rounded-full touch-manipulation"
            aria-label={menuLabel}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

    </header>

    {/* Mobile navigation: bottom sheet. Only opacity/transform animate (CSS transition +
        @starting-style); no backdrop-filter. Drag the handle down (or tap the backdrop / X /
        press Escape) to close. The id exists only while open so SmoothScroll does not delay. */}
    {menuMounted && (
      <div
        ref={panelRef}
        id={mobileOpen ? 'mobile-nav' : undefined}
        role="dialog"
        aria-modal="true"
        aria-label={t('Menyu', 'Меню', 'Menu')}
        data-lenis-prevent
        style={dragY > 0 ? { translate: `0 ${dragY}px`, transition: 'none' } : undefined}
        className={`lg:hidden fixed inset-x-0 bottom-0 z-[61] transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none starting:translate-y-full ${
          menuClosing ? 'translate-y-full pointer-events-none' : 'translate-y-0'
        }`}
      >
        <div className="nv-mobile-panel mx-auto max-w-[560px] max-h-[88dvh] overflow-y-auto overscroll-contain rounded-t-[28px] border border-b-0 border-black/[0.08] dark:border-white/[0.1] bg-[#F6F7F4] dark:bg-[#0C0F0C] shadow-[0_-18px_50px_-16px_rgba(0,0,0,0.35)] dark:shadow-[0_-18px_50px_-12px_rgba(0,0,0,0.85)] px-4 pb-0">
          {/* Handle + title row (drag area) */}
          <div
            className="sticky top-0 z-[1] -mx-4 px-4 pt-2.5 pb-2 bg-[#F6F7F4] dark:bg-[#0C0F0C] touch-none"
            onPointerDown={onSheetDragStart}
            onPointerMove={onSheetDragMove}
            onPointerUp={onSheetDragEnd}
            onPointerCancel={onSheetDragEnd}
          >
            <div className="mx-auto h-1.5 w-11 rounded-full bg-black/15 dark:bg-white/20" aria-hidden="true" />
            <div className="mt-2.5 flex items-center justify-between">
              <span className="font-display text-lg font-semibold text-[#0B0C0B] dark:text-[#F4F6F1]">
                {t('Menyu', 'Меню', 'Menu')}
              </span>
              <button
                type="button"
                onClick={() => closeMenu(true)}
                className={`w-10 h-10 inline-flex items-center justify-center rounded-full bg-black/[0.05] dark:bg-white/[0.07] text-[#0B0C0B] dark:text-[#F4F6F1] touch-manipulation ${FOCUS_RING}`}
                aria-label={t('Menyuni yopish', 'Закрыть меню', 'Close menu')}
              >
                <X className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav className="mt-1 grid" aria-label={t('Mobil navigatsiya', 'Мобильная навигация', 'Mobile Navigation')}>
            {links.map((link, idx) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group flex items-center gap-3.5 min-h-[52px] [@media(max-height:640px)]:min-h-[44px] px-3 -mx-1 rounded-2xl touch-manipulation transition-colors duration-150 ${FOCUS_RING} ${
                    isActive
                      ? 'bg-[#B5FF1D]/[0.18] dark:bg-[#B5FF1D]/[0.08]'
                      : 'active:bg-black/[0.05] dark:active:bg-white/[0.06]'
                  }`}
                >
                  <span
                    className={`font-mono-tabular w-6 text-[11px] font-semibold ${
                      isActive ? 'text-[#3A7000] dark:text-[#B5FF1D]' : 'text-[#8C948A] dark:text-[#5F675D]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`flex-1 font-display text-[17px] font-semibold ${
                      isActive ? 'text-[#0B0C0B] dark:text-[#F4F6F1]' : 'text-[#2C312B] dark:text-[#C9CFC7]'
                    }`}
                  >
                    {link.label}
                  </span>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform group-active:translate-x-0.5 group-active:-translate-y-0.5 ${
                      isActive ? 'text-[#3A7000] dark:text-[#B5FF1D]' : 'text-[#A3AAA1] dark:text-[#4F574D]'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <div className="sticky bottom-0 z-[1] mt-3 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] bg-[#F6F7F4] dark:bg-[#0C0F0C] border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <LangSwitch
              lang={lang}
              onChange={onChangeLang}
              label={langGroupLabel}
              fill
            />
            <button
              type="button"
              onClick={() => onToggleTheme(!isDark)}
              className="icon-btn-glass w-12 h-12 rounded-full touch-manipulation [backdrop-filter:none] [-webkit-backdrop-filter:none]"
              aria-label={themeAria}
            >
              <ThemeIcon className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                closeMenu();
                onOpenInquiry();
              }}
              className="btn-primary btn-liquid col-span-2 inline-flex items-center justify-center gap-2 min-h-[52px] [@media(max-height:640px)]:min-h-[48px] w-full px-4 text-[15px] touch-manipulation"
            >
              <span>{copy.cta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
};
