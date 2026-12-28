import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/residences';

interface HeroSectionProps {
  onExplore: () => void;
  onOpenBooking: () => void;
}

export function HeroSection({ onExplore, onOpenBooking }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-end"
    >
      {/* Parallax architectural background with slow Ken Burns zoom */}
      <motion.div
        style={{ y: imageParallaxY }}
        className="absolute inset-0 w-full h-[112%] -top-[4%] overflow-hidden"
      >
        <img
          src={HERO_IMAGE}
          alt="Maison Solis architectural residence terrace at dusk"
          className="w-full h-full object-cover animate-ken-burns"
        />
        {/* Subtle top scrim for static watermark legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,15,13,0.42) 0%, rgba(16,15,13,0.08) 38%, rgba(16,15,13,0.72) 100%)',
          }}
        />
      </motion.div>

      {/* Main editorial hero content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pb-28 sm:pb-24 pt-32"
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-[1px] w-10 bg-[#C4A87E]/80" />
              <span className="text-[11px] tracking-[0.26em] uppercase text-[#EDE8DE]/85">
                Worli Sea Face · Mumbai
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial font-light text-[#F7F5F0] text-[clamp(2.85rem,6.4vw,5.75rem)] leading-[0.98] tracking-[-0.025em]"
              >
                Architecture shaped by{' '}
                <span className="italic font-light text-[#E3D3B8]">light</span>, silence,
                and proportion.
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <button
                onClick={onExplore}
                className="shimmer-btn group inline-flex items-center gap-3 px-7 py-3.5 border border-[#F7F5F0]/45 bg-[#F7F5F0] text-[#161614] text-[12px] font-medium tracking-[0.12em] uppercase transition-all duration-300 hover:bg-[#E8DFCE] cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.25}
                />
              </button>

              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 py-3 text-[12px] tracking-[0.14em] uppercase text-[#F7F5F0]/88 border-b border-[#F7F5F0]/35 hover:border-[#C4A87E] hover:text-[#E3D3B8] transition-colors cursor-pointer"
              >
                Request Private Dossier
              </button>
            </motion.div>
          </div>

          {/* Floating glass metric strip at bottom corner */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-auto backdrop-blur-xl bg-[#161614]/45 border border-[#F7F5F0]/18 px-6 py-4"
          >
            <div className="grid grid-cols-3 gap-6 sm:gap-8 divide-x divide-[#F7F5F0]/15">
              <div className="pr-2">
                <p className="font-editorial text-2xl sm:text-3xl text-[#F7F5F0] leading-none">
                  04
                </p>
                <p className="mt-1.5 text-[10px] tracking-[0.16em] uppercase text-[#EDE8DE]/72">
                  Residences Left
                </p>
              </div>
              <div className="pl-6">
                <p className="font-editorial text-2xl sm:text-3xl text-[#F7F5F0] leading-none">
                  Q4 &apos;27
                </p>
                <p className="mt-1.5 text-[10px] tracking-[0.16em] uppercase text-[#EDE8DE]/72">
                  Possession
                </p>
              </div>
              <div className="pl-6">
                <p className="font-editorial text-2xl sm:text-3xl text-[#F7F5F0] leading-none">
                  Private
                </p>
                <p className="mt-1.5 text-[10px] tracking-[0.16em] uppercase text-[#EDE8DE]/72">
                  Keyed Elevators
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
