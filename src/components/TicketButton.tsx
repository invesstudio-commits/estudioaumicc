import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface TicketButtonProps {
  label: string;
  sublabel?: string;
  href: string;
  external?: boolean;
  variant: 'dark' | 'cream';
  baseRotate?: number;
  delay?: number;
  className?: string;
}

export function TicketButton({
  label,
  sublabel,
  href,
  external = false,
  variant,
  baseRotate = 0,
  delay = 0,
  className = '',
}: TicketButtonProps) {
  const isDark = variant === 'dark';

  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      initial={{ opacity: 0, y: 20, rotate: baseRotate }}
      whileInView={{ opacity: 1, y: 0, rotate: baseRotate }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{
        y: -3.5,
        scale: 1.02,
        rotate: baseRotate * 0.3,
        transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
      }}
      whileTap={{
        scale: 0.98,
        y: 0,
        transition: { duration: 0.12 },
      }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group ticket-notch relative flex items-center justify-between w-[84cqw] mx-auto rounded-[2.8cqw] pl-[6.4cqw] pr-[4.2cqw] py-[3.8cqw] shadow-[0_10px_24px_rgba(40,36,38,0.16)] hover:shadow-[0_16px_32px_rgba(40,36,38,0.24)] transition-shadow duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#282426] ${
        isDark ? 'bg-[#282426] text-[#EF3A8D]' : 'bg-[#FFF7EE] text-[#282426]'
      } ${className}`}
    >
      <div className="min-w-0 pr-[2cqw] flex flex-col">
        <span className="font-bold tracking-[-0.06em] text-[5.8cqw] leading-none whitespace-nowrap truncate">
          {label}
        </span>
        {sublabel && (
          <span
            className={`mt-[1.1cqw] text-[2.2cqw] font-normal tracking-[0.02em] whitespace-nowrap truncate ${
              isDark ? 'text-[#FFF7EE]/68' : 'text-[#282426]/65'
            }`}
          >
            {sublabel}
          </span>
        )}
      </div>

      {/* Dashed perforation divider + circular arrow badge matching exact reference */}
      <div className="flex items-center gap-[3.6cqw] shrink-0">
        <span
          aria-hidden="true"
          className={`h-[10cqw] border-l-[1.5px] border-dashed ${
            isDark ? 'border-[#BFA9EA]/85' : 'border-[#282426]/65'
          }`}
        />

        <span
          className={`w-[8.8cqw] h-[8.8cqw] min-w-[34px] min-h-[34px] rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
            isDark
              ? 'bg-[#EF3A8D] text-[#282426]'
              : 'bg-[#282426] text-[#BFA9EA]'
          }`}
        >
          <ArrowUpRight
            className="w-[4.8cqw] h-[4.8cqw] min-w-[18px] min-h-[18px] stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </motion.a>
  );
}
