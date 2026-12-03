import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { SOCIAL_POSTS, type SocialPostProject } from '../data/portfolioData';

/**
 * Curated editorial collage layout with intentional size variations, positions,
 * and overlapping depth while preserving 100% of every uploaded artwork's natural aspect ratio.
 */
const COLLAGE_LAYOUT: Record<
  string,
  {
    left: string;
    top: string;
    width: string;
    baseRotate: number;
    hoverRotate: number;
    zClass: string;
  }
> = {
  'fraq-girls-topo': {
    left: '2%',
    top: '10.5%',
    width: '30%',
    baseRotate: 10.5,
    hoverRotate: 3.5,
    zClass: 'z-10',
  },
  'static-club-basico': {
    left: '35.5%',
    top: '8%',
    width: '29.5%',
    baseRotate: -11.5,
    hoverRotate: -4,
    zClass: 'z-10',
  },
  'cafeteria-happy-hour': {
    left: '68.5%',
    top: '0.5%',
    width: '28.5%',
    baseRotate: -16.5,
    hoverRotate: -6,
    zClass: 'z-20',
  },
  'fraq-girls-tasha-tracie': {
    left: '6.5%',
    top: '48.5%',
    width: '29.5%',
    baseRotate: 11,
    hoverRotate: 3.5,
    zClass: 'z-20',
  },
  'elisa-kael-processo': {
    left: '36.5%',
    top: '43.5%',
    width: '31%',
    baseRotate: -4.2,
    hoverRotate: -1,
    zClass: 'z-30',
  },
  'static-club-camiseta': {
    left: '69.5%',
    top: '46.5%',
    width: '28.5%',
    baseRotate: 5.5,
    hoverRotate: 1.5,
    zClass: 'z-20',
  },
};

interface PostCardProps {
  post: SocialPostProject;
  index: number;
  isActive: boolean;
  onEngage: (id: string | null) => void;
  onTouchActivate: (id: string) => void;
}

function SocialPostCard({
  post,
  index,
  isActive,
  onEngage,
  onTouchActivate,
}: PostCardProps) {
  const geom = COLLAGE_LAYOUT[post.id];

  return (
    <motion.figure
      style={{
        left: geom.left,
        top: geom.top,
        width: geom.width,
      }}
      initial={{ opacity: 0, y: 26, rotate: geom.baseRotate * 1.12 }}
      whileInView={{ opacity: 1, y: 0, rotate: geom.baseRotate }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.72,
        delay: (index % 3) * 0.08 + Math.floor(index / 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => onEngage(post.id)}
      onMouseLeave={() => onEngage(null)}
      onTouchStart={() => onTouchActivate(post.id)}
      data-active={isActive ? 'true' : 'false'}
      className={`social-post-card absolute flex flex-col items-center cursor-default select-none touch-manipulation ${
        isActive ? 'z-40' : geom.zClass
      }`}
    >
      {/* Continuous independent floating layer */}
      <div
        className={`social-float-layer w-full ${post.floatClass}`}
        style={{ animationDelay: post.floatDelay }}
      >
        {/* Purely visual hover zoom & tilt correction — strictly non-clickable */}
        <motion.div
          animate={{
            scale: isActive ? 1.075 : 1,
            rotate: isActive ? geom.hoverRotate - geom.baseRotate : 0,
            y: isActive ? -6 : 0,
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Authentic jagged pastel masking/washi tape strip */}
          <div
            aria-hidden="true"
            style={{
              backgroundColor: post.tapeColor,
              transform: `translateX(-50%) rotate(${post.tapeRotate}deg)`,
            }}
            className="washi-tape pointer-events-none absolute -top-[1.5cqw] left-1/2 z-20 w-[52%] h-[2.8cqw] opacity-95 shadow-sm"
          />

          {/* Framed editorial print preserving 100% of original proportions, text, and colors */}
          <div
            className={`bg-[#FFF7EE] p-[0.95cqw] transition-shadow duration-300 ${
              isActive
                ? 'shadow-[0_20px_42px_rgba(0,0,0,0.68)]'
                : 'shadow-[0_12px_26px_rgba(0,0,0,0.48)]'
            }`}
          >
            <div className="relative w-full overflow-hidden bg-[#282426]">
              <img
                src={post.image}
                alt={post.alt}
                draggable={false}
                decoding="async"
                className="w-full h-auto block pointer-events-none select-none"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.figure>
  );
}

export function SocialPostsShowcase() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [touchActiveId, setTouchActiveId] = useState<string | null>(null);
  const activeId = hoveredId ?? touchActiveId;

  useEffect(() => {
    if (!touchActiveId) return;
    const timer = window.setTimeout(() => setTouchActiveId(null), 1800);
    return () => window.clearTimeout(timer);
  }, [touchActiveId]);

  return (
    <div className="w-full">
      {/* Exact 3x2 Overlapping Collage using all 6 original full-resolution artworks */}
      <div className="relative w-full h-[94cqw]">
        {SOCIAL_POSTS.map((post, index) => (
          <SocialPostCard
            key={post.id}
            post={post}
            index={index}
            isActive={activeId === post.id}
            onEngage={setHoveredId}
            onTouchActivate={(id) =>
              setTouchActiveId((prev) => (prev === id ? null : id))
            }
          />
        ))}
      </div>

      {/* Discreet visual editorial index of the 6 works (unboxed typography, non-clickable) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-[2.5cqw] px-[6cqw] select-none"
      >
        <div className="border-t border-[#FFF7EE]/12 pt-[3.4cqw] grid grid-cols-2 gap-x-[4cqw] gap-y-[1.8cqw]">
          {SOCIAL_POSTS.map((post) => {
            const highlighted = activeId === post.id;
            return (
              <div
                key={post.id}
                className={`flex items-baseline gap-[1.5cqw] transition-all duration-250 ${
                  highlighted ? 'translate-x-1' : ''
                }`}
              >
                <span
                  className={`text-[1.9cqw] tabular-nums transition-colors duration-250 ${
                    highlighted ? 'text-[#EF3A8D]' : 'text-[#BFA9EA]/70'
                  }`}
                >
                  {post.indexLabel}
                </span>
                <p className="text-[2.05cqw] leading-snug truncate">
                  <strong
                    className={`font-bold uppercase tracking-[-0.01em] transition-colors duration-250 ${
                      highlighted ? 'text-[#FFF7EE]' : 'text-[#FFF7EE]/82'
                    }`}
                  >
                    {post.name}
                  </strong>
                  <span aria-hidden="true" className="mx-[1cqw] text-[#BFA9EA]/45">
                    ·
                  </span>
                  <span
                    className={`transition-colors duration-250 ${
                      highlighted ? 'text-[#BFA9EA]' : 'text-[#FFF7EE]/55'
                    }`}
                  >
                    {post.subtitle}
                  </span>
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
