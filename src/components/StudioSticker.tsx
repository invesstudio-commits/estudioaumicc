import { motion } from 'motion/react';

interface StudioStickerProps {
  /** 'cream' = #FFF7EE text & oval ring | 'pink' = #F39AC3 light pink text & oval ring */
  tone?: 'cream' | 'pink';
  rotate?: number;
  reverseDrift?: boolean;
  className?: string;
}

export function StudioSticker({
  tone = 'cream',
  rotate = 0,
  reverseDrift = false,
  className = '',
}: StudioStickerProps) {
  const color = tone === 'pink' ? '#F39AC3' : '#FFF7EE';

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, x: reverseDrift ? -14 : 14, rotate: rotate - 3 }}
      whileInView={{ opacity: 1, x: 0, rotate }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`pointer-events-none select-none inline-block ${className}`}
    >
      <div
        className={`relative inline-flex items-center justify-center px-[2.4cqw] py-[0.8cqw] ${
          reverseDrift ? 'animate-sticker-drift-rev' : 'animate-sticker-drift'
        }`}
      >
        {/* Signature thin angled oval orbit ring from AUMI visual identity */}
        <svg
          viewBox="0 0 240 72"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full overflow-visible"
          preserveAspectRatio="none"
        >
          <ellipse
            cx="120"
            cy="36"
            rx="116"
            ry="24"
            stroke={color}
            strokeWidth="1.7"
            strokeOpacity="0.9"
            transform="rotate(-4 120 36)"
          />
        </svg>

        <span
          style={{ color }}
          className="font-sticker-stretch relative z-10 text-[4.5cqw] leading-none whitespace-nowrap"
        >
          @estudioaumi
        </span>
      </div>
    </motion.div>
  );
}
