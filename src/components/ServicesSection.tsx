'use client';

import React, { useId, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  Check,
  Code2,
  Cpu,
  Database,
  Palette,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { ServiceItem, SiteCopy } from '../data/content';

interface ServicesSectionProps {
  copy: SiteCopy['servicesSection'];
  onSelectService: (serviceId: string) => void;
}

const ICON_MAP: Record<ServiceItem['icon'], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  smartphone: Smartphone,
  database: Database,
  palette: Palette,
  'shopping-bag': ShoppingBag,
  cpu: Cpu,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  copy,
  onSelectService,
}) => {
  const baseId = useId();
  const [activeId, setActiveId] = useState<string | null>(copy.items[0].id);

  return (
    <section id="services" className="relative py-14 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-[#0B0C0B] dark:text-[#F4F6F1] mb-4"
              style={{ textWrap: 'balance' }}
            >
              {copy.title}{' '}
              <span className="text-[#3A7000] dark:text-[#B5FF1D]">{copy.titleAccent}</span>
            </h2>
            <p className="text-base leading-relaxed text-[#525850] dark:text-[#98A096] max-w-md">
              {copy.subtitle}
            </p>
          </motion.div>

          <ul className="lg:col-span-7 flex flex-col gap-2.5 sm:gap-3" role="list">
            {copy.items.map((service) => {
              const Icon = ICON_MAP[service.icon];
              const isOpen = service.id === activeId;
              const panelId = `${baseId}-${service.id}`;
              return (
                <li
                  key={service.id}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'bg-white dark:bg-[#11150F] border-[#78CC00]/60 dark:border-[#B5FF1D]/55'
                      : 'bg-white/75 dark:bg-[#0B0E0A] border-black/[0.08] dark:border-white/[0.08]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setActiveId(isOpen ? null : service.id)}
                    className="w-full flex items-center gap-3.5 text-left px-4 sm:px-5 py-3.5 min-h-[56px] rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8F518]"
                  >
                    <span
                      className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#B5FF1D] text-[#080A08]'
                          : 'bg-[#B5FF1D]/12 text-[#3A7000] dark:text-[#B5FF1D]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-base font-semibold text-[#0B0C0B] dark:text-[#F4F6F1] leading-snug">
                        {service.title}
                      </span>
                      <span className="block text-sm text-[#5D635B] dark:text-[#8E968C] leading-snug">
                        {service.shortDesc}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 text-[#646B62] dark:text-[#8A9288] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-label={service.title}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-5 pb-5 pt-1">
                          <ul className="flex flex-col gap-2 mb-4">
                            {service.deliverables.map((line) => (
                              <li
                                key={line}
                                className="flex items-start gap-2.5 text-sm text-[#2C312B] dark:text-[#D5DBD3]"
                              >
                                <Check className="w-4 h-4 mt-0.5 text-[#3A7000] dark:text-[#B5FF1D] shrink-0" />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-xs text-[#646B62] dark:text-[#8A9288]">
                              {service.stack.join(' · ')}
                            </p>
                            <button
                              type="button"
                              onClick={() => onSelectService(service.id)}
                              className="btn-primary inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-full text-sm font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8F518]"
                            >
                              <span>{copy.requestServiceCta}</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
