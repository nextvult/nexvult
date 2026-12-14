'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { SiteCopy } from '../data/content';

interface MetricsAndPartnerProps {
  partnerCopy: SiteCopy['partnerSection'];
  processCopy: SiteCopy['processSection'];
  isDark: boolean;
  onStartProject: () => void;
}

export const MetricsAndPartner: React.FC<MetricsAndPartnerProps> = ({
  partnerCopy,
  processCopy,
  isDark,
  onStartProject,
}) => {
  const [activeLayer, setActiveLayer] = useState<number>(1);

  return (
    <>
      {/* Section 6: Why Choose Us + Interactive Isometric Glass Architecture */}
      <section id="about" className="relative py-14 sm:py-24 border-t border-black/[0.06] dark:border-white/[0.06]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Intro */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-[2px] bg-[#69B500] dark:bg-[#B5FF1D]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-[#3A7000] dark:text-[#B5FF1D]">
                  {partnerCopy.kicker}
                </span>
              </div>

              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-[#0B0C0B] dark:text-[#F4F6F1] mb-5"
                style={{ textWrap: 'balance' }}
              >
                {partnerCopy.title}{' '}
                <span className="text-[#3A7000] dark:text-[#B5FF1D]">
                  {partnerCopy.titleAccent}
                </span>
              </h2>

              <p className="text-base leading-relaxed text-[#525850] dark:text-[#98A096] mb-8">
                {partnerCopy.subtitle}
              </p>

              <button
                type="button"
                onClick={onStartProject}
                className="btn-glass inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm whitespace-nowrap shrink-0"
              >
                <span>{partnerCopy.cta}</span>
                <ArrowUpRight className="w-4 h-4 text-[#3A7000] dark:text-[#B5FF1D]" />
              </button>
            </motion.div>

            {/* Center Interactive 3D Isometric Glass Layers */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center py-6">
              <div className="relative w-[240px] h-[250px] sm:w-[320px] sm:h-[300px] origin-center scale-[0.85] min-[400px]:scale-100 flex items-center justify-center select-none">
                {/* 4 Stacked Isometric Plates */}
                <div className="relative w-44 h-56 flex items-center justify-center">
                  {[0, 1, 2, 3].map((layerIdx) => {
                    const isActive = activeLayer === layerIdx;
                    const baseOffset = (layerIdx - 1.5) * 34;
                    const activeShift = isActive ? -6 : 0;

                    return (
                      <motion.button
                        key={layerIdx}
                        type="button"
                        onClick={() => setActiveLayer(layerIdx)}
                        aria-label={partnerCopy.pillars[layerIdx]?.title}
                        aria-pressed={isActive}
                        animate={{
                          y: baseOffset + activeShift,
                          scale: isActive ? 1.03 : 1,
                        }}
                        transition={{
                          duration: 0.3,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{
                          zIndex: 10 - layerIdx,
                          transformOrigin: 'center center',
                        }}
                        className="absolute w-36 h-36 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8F518] rounded-2xl"
                      >
                        <div
                          className={`w-full h-full rounded-2xl border transition-all duration-300 [transform:rotateX(58deg)_rotateZ(45deg)] ${
                            isActive
                              ? 'bg-gradient-to-br from-[#C5FF45] via-[#A9F518] to-[#74CC00] border-[#ECFFBA] shadow-[0_18px_40px_rgba(0,0,0,0.25)]'
                              : isDark
                                ? 'bg-gradient-to-br from-white/[0.12] to-white/[0.03] border-white/[0.16] shadow-[0_14px_30px_rgba(0,0,0,0.45)] backdrop-blur-md hover:border-[#B5FF1D]/50'
                                : 'bg-gradient-to-br from-white/90 to-[#E7ECE2]/85 border-black/[0.14] shadow-[0_14px_30px_rgba(0,0,0,0.08)] backdrop-blur-md hover:border-[#68B800]/50'
                          }`}
                        />
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="text-xs font-medium text-[#3A7000] dark:text-[#B5FF1D] text-center mt-2">
                {partnerCopy.pillars[activeLayer]?.layerLabel}
              </div>
            </div>

            {/* Right Interactive Pillars */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {partnerCopy.pillars.map((pillar, idx) => {
                const isActive = activeLayer === idx;
                return (
                  <motion.button
                    key={pillar.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveLayer(idx)}
                    onMouseEnter={() => setActiveLayer(idx)}
                                        initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8F518] ${
                      isActive
                        ? 'bg-white dark:bg-[#11150F] border-[#78CC00]/55 dark:border-[#B5FF1D]/45'
                        : 'bg-transparent border-transparent'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2
                        className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${
                          isActive
                            ? 'text-[#3A7000] dark:text-[#B5FF1D]'
                            : 'text-[#8C948A] dark:text-[#666E64]'
                        }`}
                      />
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#0B0C0B] dark:text-[#F4F6F1] mb-1">
                          {pillar.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#5A6058] dark:text-[#8E968C]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: 4-Step Delivery Process */}
      <section id="process" className="relative py-14 sm:py-20 lg:py-24 border-t border-black/[0.06] dark:border-white/[0.06]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6 mb-8 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-6 h-[2px] bg-[#69B500] dark:bg-[#B5FF1D]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-[#3A7000] dark:text-[#B5FF1D]">
                  {processCopy.kicker}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-balance text-[#0B0C0B] dark:text-[#F4F6F1]">
                {processCopy.title}
              </h2>
            </div>
            <p className="text-sm text-[#5A6058] dark:text-[#969D94] max-w-md">
              {processCopy.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processCopy.steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-6 rounded-2xl border border-black/[0.07] dark:border-white/[0.07] bg-white/70 dark:bg-[#0B0E0A] flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-4">
                    <span className="font-mono-tabular font-semibold text-[#3A7000] dark:text-[#B5FF1D]">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0B0C0B] dark:text-[#F4F6F1] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5A6058] dark:text-[#8E968C]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
