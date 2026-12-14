'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { SeasonHeroSnow } from './seasons';

interface HeroSculptureProps {
  isDark: boolean;
}

/**
 * Interactive 3D-layered NEXVULT emblem centerpiece with
 * smooth pointer parallax inspired by the reference visual.
 */
export const HeroSculpture: React.FC<HeroSculptureProps> = ({ isDark }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 22, mass: 0.8 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // Tilt follows a mouse/pen only: on touch, pointermove fires while the finger scrolls the
    // page and would keep the spring (and the drop-shadowed emblem's repaint) running.
    if (e.pointerType === 'touch') return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[280px] sm:h-[420px] lg:h-[440px] xl:h-[500px] flex items-center justify-center select-none [perspective:1100px]"
      aria-hidden="true"
    >
      {/* Ambient Radial Aura */}

      {/* Floor Reflection Horizon */}
      <div className="absolute bottom-12 w-[82%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

      {/* 3D Interactive Stage */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-[250px] sm:w-[370px] h-[250px] sm:h-[370px] flex items-center justify-center"
      >
        {/* Floating Sculptural NEXVULT 3D Emblem */}
        <motion.div
          className="relative z-10 w-[170px] sm:w-[250px] h-[170px] sm:h-[250px] flex items-center justify-center drop-shadow-[0_26px_42px_rgba(0,0,0,0.45)]"
        >
          <svg
            viewBox="0 0 240 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <defs>
              {/* Dark metallic arch gradient */}
              <linearGradient id="archMetallicDark" x1="30" y1="20" x2="155" y2="195" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3B403A" />
                <stop offset="35%" stopColor="#1B1E1B" />
                <stop offset="78%" stopColor="#0C0E0C" />
                <stop offset="100%" stopColor="#232822" />
              </linearGradient>
              {/* Light slate metallic arch gradient */}
              <linearGradient id="archMetallicLight" x1="30" y1="20" x2="155" y2="195" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2D312C" />
                <stop offset="45%" stopColor="#141714" />
                <stop offset="100%" stopColor="#080908" />
              </linearGradient>
              {/* Arch depth bevel */}
              <linearGradient id="archBevel" x1="28" y1="22" x2="110" y2="180" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#B5FF1D" stopOpacity="0.12" />
              </linearGradient>
              {/* Electric Lime Prism */}
              <linearGradient id="limePrism" x1="178" y1="16" x2="110" y2="202" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D6FF70" />
                <stop offset="40%" stopColor="#B5FF1D" />
                <stop offset="100%" stopColor="#6DC400" />
              </linearGradient>
              {/* Lime side extrusion */}
              <linearGradient id="limeExtrude" x1="185" y1="20" x2="132" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7FD600" />
                <stop offset="100%" stopColor="#4A8A00" />
              </linearGradient>
            </defs>

            {/* 3D Extruded Back Depth of Arch */}
            <path
              d="M38 198V100C38 54 68 20 108 20C148 20 176 52 176 96V122L134 198H126V97C126 75 117 60 103 60C89 60 79 75 79 97V198H38Z"
              fill="#070807"
              opacity="0.7"
              transform="translate(-10, 6)"
            />

            {/* Main 3D Metallic Arch */}
            <path
              d="M34 198V98C34 52 65 18 106 18C146 18 175 50 175 94V120L132 198H124V96C124 73 115 58 101 58C87 58 77 73 77 96V198H34Z"
              fill={isDark ? 'url(#archMetallicDark)' : 'url(#archMetallicLight)'}
              stroke="url(#archBevel)"
              strokeWidth="1.5"
            />

            <SeasonHeroSnow isDark={isDark} />

            {/* Soft internal specular highlight along arch inner curve */}
            <path
              d="M44 192V98C44 59 70 28 106 28C136 28 158 49 164 80"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* 3D Lime Blade Side Extrusion */}
            <path
              d="M180 18H218L142 198H104L180 18Z"
              fill="url(#limeExtrude)"
              transform="translate(7, 4)"
            />

            {/* Luminous Lime Blade Front Face */}
            <g>
              <path
                d="M178 18H218L142 198H102L178 18Z"
                fill="url(#limePrism)"
              />
            </g>

            {/* Crisp specular edge highlight on Lime Blade */}
            <path
              d="M179 19L104 196"
              stroke="#EEFFB8"
              strokeWidth="1.6"
              strokeOpacity="0.85"
            />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
};
