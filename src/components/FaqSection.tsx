'use client';

import { useId, useState } from 'react';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import type { Lang } from '../data/content';
import { FAQ_COPY } from '../data/faq';
import { SeasonFrostCorner } from './seasons';

export function FaqSection({ lang, onStartProject }: { lang: Lang; onStartProject: () => void }) {
  const copy = FAQ_COPY[lang];
  const [open, setOpen] = useState<number>(0);
  const uid = useId();

  return (
    <section id="faq" className="relative py-14 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-[2px] bg-[#69B500] dark:bg-[#B5FF1D]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-[#3A7000] dark:text-[#B5FF1D]">
                  {copy.kicker}
                </span>
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-[#0B0C0B] dark:text-[#F4F6F1] mb-4"
                style={{ textWrap: 'balance' }}
              >
                {copy.title}{' '}
                <span className="text-[#3A7000] dark:text-[#B5FF1D]">{copy.titleAccent}</span>
              </h2>
              <p className="text-base leading-relaxed text-[#525850] dark:text-[#98A096] max-w-md mb-8">
                {copy.subtitle}
              </p>

              <div className="relative overflow-hidden rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white/80 dark:bg-[#0B0E0A] p-5 sm:p-6">
                <SeasonFrostCorner corner="tr" size={96} />
                <p className="text-sm leading-relaxed text-[#525850] dark:text-[#98A096] mb-4">
                  {copy.ctaText}
                </p>
                <button type="button" onClick={onStartProject} className="btn-primary inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 px-6 py-3 text-sm font-semibold whitespace-nowrap">
                  {copy.ctaButton}
                </button>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-8 flex flex-col gap-3">
            {copy.items.map((it, i) => {
              const isOpen = open === i;
              const btnId = `${uid}-b${i}`;
              const panelId = `${uid}-p${i}`;
              return (
                <div
                  key={i}
                  className={`rounded-2xl border bg-white/80 dark:bg-[#0B0E0A] transition-colors duration-200 ${
                    isOpen
                      ? 'border-[#5CA300]/40 dark:border-[#B5FF1D]/30'
                      : 'border-black/[0.08] dark:border-white/[0.08] hover:border-[#5CA300]/30 dark:hover:border-[#B5FF1D]/20'
                  }`}
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full min-h-14 items-center justify-between gap-4 rounded-2xl px-5 sm:px-6 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8F518]"
                    >
                      <span className="font-display text-base sm:text-lg font-medium text-[#0B0C0B] dark:text-[#F4F6F1] min-w-0">
                        {it.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/[0.1] dark:border-white/[0.12] text-[#3A7000] dark:text-[#B5FF1D] transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={16} />
                      </span>
                    </button>
                  </h3>
                  {/* Every answer is in the server HTML (FAQ content is indexable); closed panels are
                      collapsed and inert. FAQPage JSON-LD is rendered once per page on the server. */}
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    initial={false}
                    animate={isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    inert={!isOpen}
                    className="overflow-hidden"
                  >
                    <p className="px-5 sm:px-6 pb-5 text-[15px] leading-relaxed text-[#525850] dark:text-[#98A096]">
                      {it.a}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
