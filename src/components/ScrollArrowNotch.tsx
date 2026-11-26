import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface ScrollArrowNotchProps {
  targetId: string;
  notchBgClass: string;
  underBgClass: string;
  iconColorClass: string;
  label: string;
}

export function ScrollArrowNotch({
  targetId,
  notchBgClass,
  underBgClass,
  iconColorClass,
  label,
}: ScrollArrowNotchProps) {
  const handleScroll = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className={`relative z-20 flex justify-center h-0 ${underBgClass}`}>
      <motion.button
        type="button"
        onClick={handleScroll}
        aria-label={label}
        initial={{ opacity: 0, y: -4 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`w-[8.2cqw] h-[4.1cqw] min-w-[32px] min-h-[18px] rounded-b-full flex items-center justify-center pb-[0.5cqw] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF7EE] ${notchBgClass}`}
      >
        <ChevronDown
          className={`w-[3.4cqw] h-[3.4cqw] min-w-[13px] min-h-[13px] stroke-[2.5] animate-arrow-bob ${iconColorClass}`}
          aria-hidden="true"
        />
      </motion.button>
    </div>
  );
}
