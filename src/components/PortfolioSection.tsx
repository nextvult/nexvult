'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { ProjectItem, SiteCopy } from '../data/content';

interface PortfolioSectionProps {
  copy: SiteCopy['portfolioSection'];
  onSelectProject: (project: ProjectItem) => void;
  onStartProject: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  copy,
  onSelectProject,
  onStartProject,
}) => {
  const [filter, setFilter] = useState<'all' | 'crm' | 'mobile' | 'ecommerce'>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    filter === 'all'
      ? copy.items
      : copy.items.filter((item) => item.category === filter);

  return (
    <section id="portfolio" className="relative py-14 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-10 lg:gap-8 items-end mb-6 sm:mb-12">
          {/* Left Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[2px] bg-[#69B500] dark:bg-[#B5FF1D]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wide text-[#3A7000] dark:text-[#B5FF1D]">
                {copy.kicker}
              </span>
            </div>

            <h2
              className="font-display text-[26px] sm:text-4xl lg:text-[38px] xl:text-[42px] font-semibold tracking-tight leading-[1.12] text-[#0B0C0B] dark:text-[#F4F6F1] mb-4"
              style={{ textWrap: 'balance' }}
            >
              {copy.title}{' '}
              <span className="text-[#3A7000] dark:text-[#B5FF1D]">
                {copy.titleAccent}
              </span>
            </h2>

            <p className="text-base leading-relaxed text-[#525850] dark:text-[#98A096] max-w-md">
              {copy.subtitle}
            </p>
          </motion.div>

          {/* Right Filter Bar + CTA */}
          <div className="lg:col-span-7 flex flex-wrap items-center justify-between lg:justify-end gap-x-4 gap-y-3">
            <div
              className="w-full min-[480px]:w-auto grid grid-cols-2 min-[480px]:inline-flex min-[480px]:flex-wrap items-stretch min-[480px]:items-center gap-1.5 min-[480px]:gap-1 p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.06]"
              role="group"
              aria-label={copy.filtersLabel}
            >
              {copy.filters.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(tab.id)}
                    className="chip-glass px-2.5 min-[400px]:px-3.5 py-2 min-h-[44px] lg:min-h-0 text-xs leading-tight rounded-full whitespace-normal min-[480px]:whitespace-nowrap text-center"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onStartProject}
              className="btn-glass inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs whitespace-nowrap shrink-0 w-full min-[480px]:w-auto"
            >
              <span>{copy.viewAll}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#3A7000] dark:text-[#B5FF1D]" />
            </button>
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          key={visibleProjects.map((p) => p.id).join('|')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`swipe-row -mx-5 px-5 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:gap-5 xl:gap-6 md:overflow-visible ${
            visibleProjects.length === 1
              ? 'md:grid-cols-1 md:max-w-2xl'
              : visibleProjects.length === 2
                ? 'md:grid-cols-2'
                : visibleProjects.length === 3
                  ? 'md:grid-cols-3'
                  : 'md:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {visibleProjects.map((project, idx) => {
            const hasFailed = failedImages[project.id];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx, 4) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex flex-col shrink-0 w-[82%] min-[480px]:w-[60%] snap-start md:w-auto md:shrink rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-white/80 dark:bg-[#0B0E0A] overflow-hidden cursor-pointer transition-colors hover:border-[#5CA300]/40 dark:hover:border-[#B5FF1D]/30 focus-within:ring-2 focus-within:ring-[#3A7000] dark:focus-within:ring-[#A8F518]"
              >
                {/* 4:3 Showcase Render */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D100C]">
                  {!hasFailed ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 82vw, (max-width: 1024px) 50vw, 300px"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="card-zoom object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0F140E] to-[#1A2217] text-[#B5FF1D] p-6 text-center">
                      <Layers className="w-8 h-8 opacity-80" />
                      <span className="text-sm font-medium text-white">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent card-shade opacity-60" />
                  <span aria-hidden="true" className="card-arrow pointer-events-none absolute right-3 top-3 w-9 h-9 rounded-full bg-[#B5FF1D] text-[#080A08] flex items-center justify-center shadow-lg">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Card Copy & Unboxed Metadata */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 sm:gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#646B62] dark:text-[#8E968C] mb-2">
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center rounded-full border border-[#69B500]/40 dark:border-[#B5FF1D]/35 bg-[#B5FF1D]/15 px-2 py-0.5 text-xs font-medium text-[#3F7A00] dark:text-[#B5FF1D]">
                        {copy.conceptBadge}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-semibold text-[#0B0C0B] dark:text-[#F4F6F1] card-title leading-snug mb-2 text-balance">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left focus-visible:outline-none after:absolute after:inset-0 after:content-['']"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="text-xs leading-relaxed text-[#5A6058] dark:text-[#8A9288] line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-medium text-[#3A7000] dark:text-[#B5FF1D]">
                      {project.impactMetric}
                    </span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4 text-[#3A7000] dark:text-[#B5FF1D] shrink-0" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
