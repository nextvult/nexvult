'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SITE_CONTACT, type Lang } from '../data/content';
import { CONTACT_COPY, CONTACT_EXTRA } from '../data/contact';

const ease = [0.16, 1, 0.3, 1] as const;

const cardBase =
  'group relative flex flex-col rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white/70 dark:bg-white/[0.03] p-5 sm:p-6 min-w-0 min-h-[44px] transition-colors hover:border-[#5CA300]/50 dark:hover:border-[#B5FF1D]/40 focus-visible:outline-2 focus-visible:outline-[#3A7000] dark:focus-visible:outline-[#B5FF1D]';

export function ContactSection({ lang, onStartProject }: { lang: Lang; onStartProject: () => void }) {
  const c = CONTACT_COPY[lang];
  const [copied, setCopied] = useState(false);

  const tg = SITE_CONTACT.telegram.trim();
  const email = SITE_CONTACT.email.trim();
  const phone = CONTACT_EXTRA.phone.trim();
  const tgHandle = tg ? '@' + tg.replace(/\/+$/, '').split('/').pop()!.replace(/^@/, '') : '';
  const tgHref = tg ? (tg.startsWith('http') ? tg : `https://t.me/${tg.replace(/^@/, '')}`) : '';
  const hasChannels = Boolean(tg || email || phone);

  const copyTimer = useRef<number | null>(null);
  useEffect(() => () => { if (copyTimer.current) window.clearTimeout(copyTimer.current); }, []);

  const copyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  const iconBox =
    'flex h-11 w-11 items-center justify-center rounded-xl bg-[#5CA300]/10 dark:bg-[#B5FF1D]/10 text-[#3A7000] dark:text-[#B5FF1D]';
  const labelCls = 'text-sm font-semibold text-[#0B0C0B] dark:text-[#F4F6F1]';
  const hintCls = 'text-xs text-[#525850] dark:text-[#98A096]';
  const valueCls = 'font-display text-lg font-semibold tracking-tight text-[#0B0C0B] dark:text-[#F4F6F1] break-all';

  const info = [
    { icon: Clock, label: c.hoursLabel, value: c.hoursValue },
    { icon: MapPin, label: c.locationLabel, value: CONTACT_EXTRA.address.trim() || c.locationValue },
  ];

  return (
    <section id="contact" className="relative py-14 sm:py-24">
      <div className="container mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[2px] bg-[#69B500] dark:bg-[#B5FF1D]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wide text-[#3A7000] dark:text-[#B5FF1D]">{c.kicker}</span>
            </div>
            <h2
              className="font-display text-[26px] sm:text-4xl lg:text-[38px] xl:text-[42px] font-semibold tracking-tight leading-[1.12] text-[#0B0C0B] dark:text-[#F4F6F1] mb-4"
              style={{ textWrap: 'balance' }}
            >
              {c.title} <span className="text-[#3A7000] dark:text-[#B5FF1D]">{c.titleAccent}</span>
            </h2>
            <p className="text-base leading-relaxed text-[#525850] dark:text-[#98A096] max-w-md mb-8">
              {hasChannels ? c.subtitle : c.emptyNote}
            </p>

            <button
              type="button"
              onClick={onStartProject}
              className="btn-primary btn-liquid inline-flex min-h-[44px] items-center justify-center gap-2 px-6 py-3 text-sm font-semibold whitespace-nowrap"
            >
              <span>{c.formCta}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <p className="mt-4 text-xs text-[#525850] dark:text-[#98A096]">{c.responseNote}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.05, ease }}
            className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4 min-w-0 content-start"
          >
            {tg && (
              <a
                href={tgHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardBase} col-span-2 gap-6`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={iconBox}>
                    <Send className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#525850] dark:text-[#98A096] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className={labelCls}>{c.telegram.label}</div>
                  <div className={`${valueCls} text-2xl sm:text-3xl my-1`}>{tgHandle}</div>
                  <div className={hintCls}>{c.telegram.hint}</div>
                </div>
              </a>
            )}

            {email && (
              <div className="relative min-w-0 col-span-2 sm:col-span-1">
                <a
                  href={`mailto:${email}`}
                  className={`${cardBase} h-full gap-5 pr-16`}
                >
                  <span className={iconBox}>
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className={labelCls}>{c.email.label}</div>
                    <div className={`${valueCls} text-base sm:text-lg my-1`}>{email}</div>
                    <div className={hintCls}>{c.email.hint}</div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? c.copied : c.copy}
                  title={copied ? c.copied : c.copy}
                  className="icon-btn-glass absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-xl text-[#3A7000] dark:text-[#B5FF1D]"
                >
                  {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                </button>
                <span role="status" aria-live="polite" className="sr-only">
                  {copied ? c.copied : ''}
                </span>
                {copied && (
                  <span className="pointer-events-none absolute right-3 bottom-3 rounded-md bg-[#3A7000] dark:bg-[#B5FF1D] px-2 py-1 text-[11px] font-semibold text-white dark:text-[#060806]">
                    {c.copied}
                  </span>
                )}
              </div>
            )}

            {phone && (
              <a
                href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                className={`${cardBase} col-span-2 sm:col-span-1 gap-5`}
              >
                <span className={iconBox}>
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className={labelCls}>{c.phone.label}</div>
                  <div className={`${valueCls} text-base sm:text-lg my-1`}>{phone}</div>
                  <div className={hintCls}>{c.phone.hint}</div>
                </div>
              </a>
            )}

            {info.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 rounded-2xl border border-dashed border-black/[0.1] dark:border-white/[0.1] p-4 sm:p-5 min-w-0"
              >
                <span className={iconBox}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className={hintCls}>{label}</div>
                  <div className="text-sm font-semibold text-[#0B0C0B] dark:text-[#F4F6F1]">{value}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
