import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LOGO_PROJECTS } from '../data/portfolioData';

const CAROUSEL_EASE = [0.22, 1, 0.36, 1] as const;
const CAROUSEL_DURATION = 0.48;

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export function LogofolioCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartX = useRef<number | null>(null);

  const total = LOGO_PROJECTS.length;
  const activeProject = LOGO_PROJECTS[activeIndex];

  const step = useCallback(
    (dir: 1 | -1) => {
      setDirection(dir);
      setActiveIndex((prev) => mod(prev + dir, total));
    },
    [total],
  );

  const selectIndex = useCallback(
    (targetIdx: number) => {
      if (targetIdx === activeIndex) return;
      const forwardDist = mod(targetIdx - activeIndex, total);
      const backwardDist = mod(activeIndex - targetIdx, total);
      setDirection(forwardDist <= backwardDist ? 1 : -1);
      setActiveIndex(targetIdx);
    },
    [activeIndex, total],
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 36) {
      step(delta < 0 ? 1 : -1);
    }
  };

  // Exact 5-slot cyclic horizontal thumbnail window synchronized with main logo
  const offsets = [-2, -1, 0, 1, 2];
  const visibleThumbnails = offsets.map((offset) => {
    const idx = mod(activeIndex + offset, total);
    return {
      offset,
      idx,
      project: LOGO_PROJECTS[idx],
      isActive: offset === 0,
    };
  });

  return (
    <div
      className="w-full"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          step(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          step(-1);
        }
      }}
    >
      {/* Main Logo Stage with Flanking Pink Arrows */}
      <div
        className="relative flex items-center justify-between px-[14.5cqw]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Previous Arrow */}
        <motion.button
          type="button"
          onClick={() => step(-1)}
          aria-label="Logotipo anterior"
          whileHover={{ scale: 1.1, backgroundColor: '#f54c9b' }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-[7.2cqw] h-[7.2cqw] min-w-[32px] min-h-[32px] rounded-full bg-[#EF3A8D] text-[#282426] flex items-center justify-center shrink-0 cursor-pointer shadow-[0_6px_18px_rgba(239,58,141,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF7EE]"
        >
          <ChevronLeft
            className="w-[4cqw] h-[4cqw] min-w-[16px] min-h-[16px] stroke-[3] -ml-0.5"
            aria-hidden="true"
          />
        </motion.button>

        {/* Animated Main Logo Showcase with subtle editorial framing */}
        <div className="relative flex-1 h-[31cqw] flex items-center justify-center overflow-hidden mx-[3cqw]">
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={activeProject.id}
              custom={direction}
              variants={{
                enter: (dir: number) => ({
                  x: dir * 58,
                  opacity: 0,
                  scale: 0.92,
                }),
                center: {
                  x: 0,
                  opacity: 1,
                  scale: 1,
                },
                exit: (dir: number) => ({
                  x: -dir * 58,
                  opacity: 0,
                  scale: 0.92,
                }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: CAROUSEL_DURATION,
                ease: CAROUSEL_EASE,
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <img
                src={activeProject.image}
                alt={activeProject.alt}
                draggable={false}
                className="max-h-[28.5cqw] max-w-[36cqw] w-auto h-auto object-contain select-none drop-shadow-[0_8px_22px_rgba(0,0,0,0.4)]"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next Arrow */}
        <motion.button
          type="button"
          onClick={() => step(1)}
          aria-label="Próximo logotipo"
          whileHover={{ scale: 1.1, backgroundColor: '#f54c9b' }}
          whileTap={{ scale: 0.9 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-[7.2cqw] h-[7.2cqw] min-w-[32px] min-h-[32px] rounded-full bg-[#EF3A8D] text-[#282426] flex items-center justify-center shrink-0 cursor-pointer shadow-[0_6px_18px_rgba(239,58,141,0.32)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF7EE]"
        >
          <ChevronRight
            className="w-[4cqw] h-[4cqw] min-w-[16px] min-h-[16px] stroke-[3] ml-0.5"
            aria-hidden="true"
          />
        </motion.button>
      </div>

      {/* Synchronized Discreet Project Identification + Subtle Category */}
      <div className="mt-[2.2cqw] h-[7.2cqw] flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.div
            key={`label-${activeProject.id}`}
            custom={direction}
            variants={{
              enter: (dir: number) => ({
                x: dir * 26,
                opacity: 0,
              }),
              center: {
                x: 0,
                opacity: 1,
              },
              exit: (dir: number) => ({
                x: -dir * 26,
                opacity: 0,
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: CAROUSEL_DURATION,
              ease: CAROUSEL_EASE,
            }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="flex items-center justify-center gap-[1.8cqw]">
              <span className="text-[2.2cqw] font-normal tabular-nums tracking-[0.06em] text-[#BFA9EA]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-[#EF3A8D] text-[2.2cqw] leading-none">
                ★
              </span>
              <span className="text-[2.85cqw] font-bold tracking-[-0.02em] uppercase text-[#FFF7EE]">
                {activeProject.name}
              </span>
            </div>
            <span className="mt-[0.5cqw] text-[2cqw] font-normal tracking-[0.04em] uppercase text-[#FFF7EE]/55">
              {activeProject.category}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Synchronized Horizontal Sliding 5-Logo Thumbnail Strip */}
      <div className="mt-[4cqw] px-[5.5cqw] overflow-hidden">
        <div className="grid grid-cols-5 items-center gap-[2.2cqw]">
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            {visibleThumbnails.map(({ project, idx, isActive }) => (
              <motion.button
                key={project.id}
                type="button"
                layout="position"
                custom={direction}
                variants={{
                  enter: (dir: number) => ({
                    x: dir * 36,
                    opacity: 0,
                    scale: 0.85,
                  }),
                  center: {
                    x: 0,
                    opacity: isActive ? 1 : 0.62,
                    scale: isActive ? 1.08 : 0.95,
                  },
                  exit: (dir: number) => ({
                    x: -dir * 36,
                    opacity: 0,
                    scale: 0.85,
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                whileHover={{ opacity: 1, scale: isActive ? 1.1 : 1.03 }}
                whileTap={{ scale: 0.94 }}
                transition={{
                  layout: { duration: CAROUSEL_DURATION, ease: CAROUSEL_EASE },
                  duration: CAROUSEL_DURATION,
                  ease: CAROUSEL_EASE,
                }}
                onClick={() => selectIndex(idx)}
                aria-label={`Selecionar projeto ${project.name}`}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex flex-col items-center justify-center py-[1cqw] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF3A8D] rounded-sm"
              >
                <div className="h-[11.5cqw] w-full flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.name}
                    draggable={false}
                    className={`max-h-[10.8cqw] max-w-full w-auto h-auto object-contain select-none transition-[filter] duration-300 ${
                      isActive
                        ? 'drop-shadow-[0_0_12px_rgba(239,58,141,0.34)]'
                        : 'group-hover:drop-shadow-[0_0_8px_rgba(255,247,238,0.18)]'
                    }`}
                  />
                </div>

                {/* Discreet project title under thumbnail */}
                <span
                  className={`mt-[1.4cqw] text-[1.75cqw] font-bold tracking-[0.02em] uppercase whitespace-nowrap truncate max-w-full transition-colors duration-300 ${
                    isActive
                      ? 'text-[#FFF7EE]'
                      : 'text-[#FFF7EE]/52 group-hover:text-[#FFF7EE]/85'
                  }`}
                >
                  {project.name}
                </span>

                {/* Discreet hairline active highlight */}
                <span
                  aria-hidden="true"
                  className={`mt-[0.8cqw] block h-[1.5px] rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-[5.2cqw] bg-[#EF3A8D] opacity-100'
                      : 'w-[1.5cqw] bg-[#FFF7EE]/20 opacity-0 group-hover:opacity-60'
                  }`}
                />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Discreet 6-step editorial progress track */}
      <div
        aria-hidden="true"
        className="mt-[3.4cqw] flex items-center justify-center gap-[1.4cqw]"
      >
        {LOGO_PROJECTS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectIndex(idx)}
            aria-label={`Ir para ${item.name}`}
            className={`h-[1.2cqw] min-h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeIndex
                ? 'w-[5.5cqw] bg-[#EF3A8D]'
                : 'w-[1.6cqw] bg-[#FFF7EE]/22 hover:bg-[#FFF7EE]/45'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
