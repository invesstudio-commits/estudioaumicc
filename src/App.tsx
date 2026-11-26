import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { AUMI_WORDMARK_IMG, CONTACT_LINKS, SERVICES } from './data/portfolioData';
import { StudioSticker } from './components/StudioSticker';
import { ScrollArrowNotch } from './components/ScrollArrowNotch';
import { LogofolioCarousel } from './components/LogofolioCarousel';
import { SocialPostsShowcase } from './components/SocialPostsShowcase';
import { TicketButton } from './components/TicketButton';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

type NavSectionId = 'servicos' | 'portfolio' | 'contato';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);
  const [activeService, setActiveService] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const ids: NavSectionId[] = ['servicos', 'portfolio', 'contato'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 140) setActiveSection(null);
    };
    window.addEventListener('scroll', handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Outer stage preserves AUMI's vertical mobile editorial proportions cleanly across devices */}
      <div className="min-h-screen w-full bg-[#171416] flex justify-center">
        <div
          id="topo"
          className="aumi-canvas w-full max-w-[480px] min-h-screen bg-[#282426] overflow-x-clip shadow-[0_0_70px_rgba(0,0,0,0.65)]"
        >
          {/* ======================== TOP NAVIGATION BAR ======================== */}
          <header className="sticky top-0 z-50 bg-[#282426]/95 backdrop-blur-md">
            <div className="px-[5.5cqw] h-[7.2cqw] min-h-[44px] flex items-center justify-between gap-[2cqw]">
              {/* Brand Wordmark */}
              <motion.button
                type="button"
                onClick={scrollToTop}
                aria-label="Estúdio Aumi — Voltar ao topo"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.18 }}
                className="shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF3A8D] rounded-sm"
              >
                <img
                  src={AUMI_WORDMARK_IMG}
                  alt="Aumi"
                  className="h-[3.9cqw] min-h-[16px] w-auto object-contain select-none"
                />
              </motion.button>

              {/* Primary Navigation Links with Active Section Tracking */}
              <nav
                aria-label="Navegação principal"
                className="flex items-center gap-[3.2cqw] text-[2.3cqw] font-normal tracking-[-0.015em] uppercase text-[#FFF7EE]/90"
              >
                {(
                  [
                    { id: 'servicos', label: 'SERVIÇOS' },
                    { id: 'portfolio', label: 'PORTFÓLIO' },
                    { id: 'contato', label: 'CONTATO' },
                  ] as const
                ).map((item, idx) => {
                  const isCurrent = activeSection === item.id;
                  return (
                    <span key={item.id} className="inline-flex items-center gap-[3.2cqw]">
                      <a
                        href={`#${item.id}`}
                        className={`relative whitespace-nowrap shrink-0 py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF3A8D] ${
                          isCurrent
                            ? 'text-[#EF3A8D] font-bold'
                            : 'text-[#FFF7EE]/90 hover:text-[#EF3A8D]'
                        }`}
                      >
                        {item.label}
                        {isCurrent && (
                          <motion.span
                            layoutId="nav-active-underline"
                            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                            className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#EF3A8D]"
                          />
                        )}
                      </a>
                      {idx < 2 && (
                        <span
                          aria-hidden="true"
                          className="text-[#FFF7EE]/45 select-none"
                        >
                          //
                        </span>
                      )}
                    </span>
                  );
                })}
              </nav>

              {/* Single Signature Typographic Star ★ */}
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, rotate: -25 }}
                animate={{ opacity: 1, rotate: 0 }}
                whileHover={{ rotate: 24, scale: 1.15 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="shrink-0 select-none text-[4cqw] leading-none text-transparent [-webkit-text-stroke:1.25px_#FFF7EE]"
              >
                ★
              </motion.span>
            </div>

            {/* Subtle editorial scroll progress hairline */}
            <div className="h-[1.5px] w-full bg-[#FFF7EE]/8 overflow-hidden">
              <motion.div
                style={{ scaleX: smoothProgress }}
                className="h-full w-full bg-[#EF3A8D] origin-left"
              />
            </div>
          </header>

          <main>
            {/* ======================== HERO SECTION ======================== */}
            <section className="relative bg-[#FFF7EE] text-[#282426] pt-[7cqw] pb-[8.5cqw] px-[5cqw] overflow-hidden">
              {/* Large Lilac Typographic ★ Star bleeding off left edge beside @ESTÚDIO */}
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.78, rotate: -28 }}
                animate={{ opacity: 1, scale: 1, rotate: -14 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="pointer-events-none select-none absolute -left-[4cqw] top-[5cqw] text-[29cqw] leading-none text-[#BFA9EA] z-0"
              >
                <span className="inline-block animate-star-breathe">★</span>
              </motion.span>

              {/* Primary Hero Display Lockup — Larger & Tighter Alte Haas Grotesk Bold */}
              <h1 className="relative z-10 w-full flex flex-col items-end">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                  className="pt-[4.8cqw] pb-0 leading-none"
                >
                  <span className="font-display-stretch-tall text-right text-[16.8cqw] text-[#282426]">
                    @ESTÚDIO
                  </span>
                </motion.div>

                <div className="w-full flex items-end justify-end gap-[2.8cqw] mt-[4.2cqw]">
                  {/* Intro Copy tucked beside AUMI with improved hierarchy */}
                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.16,
                      ease: EDITORIAL_EASE,
                    }}
                    className="text-right text-[4.35cqw] leading-[1.02] tracking-[-0.055em] text-[#282426] pb-[2.8cqw] shrink-0"
                  >
                    Explore nossos serviços,
                    <br />
                    conheça nossos projetos e
                    <br />
                    <strong className="font-bold">se sinta em casa!</strong>
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.1,
                      ease: EDITORIAL_EASE,
                    }}
                    className="pt-0 pb-[3.6cqw] leading-none shrink-0"
                  >
                    <span className="font-display-stretch-tall text-right text-[16.8cqw] text-[#282426]">
                      AUMI
                    </span>
                  </motion.div>
                </div>
              </h1>

              {/* Quiet editorial colophon line filling the lower breath with intention */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.3, ease: EDITORIAL_EASE }}
                className="relative z-10 mt-[3.5cqw] pt-[2.8cqw] border-t border-[#282426]/12 flex items-center justify-between text-[2cqw] tracking-[0.06em] uppercase text-[#282426]/65 select-none"
              >
                <span>ESTÚDIO CRIATIVO</span>
                <span aria-hidden="true" className="text-[#EF3A8D] text-[2.2cqw]">
                  ★
                </span>
                <span>IDENTIDADE & REDES SOCIAIS</span>
                <span aria-hidden="true" className="text-[#BFA9EA] text-[2.2cqw]">
                  ★
                </span>
                <span>PORTFÓLIO</span>
              </motion.div>
            </section>

            {/* Flush Downward Semicircle Notch: Hero (#FFF7EE) -> Services (#EF3A8D) */}
            <ScrollArrowNotch
              targetId="servicos"
              notchBgClass="bg-[#FFF7EE]"
              underBgClass="bg-[#EF3A8D]"
              iconColorClass="text-[#BFA9EA]"
              label="Ir para Serviços"
            />

            {/* ======================== SERVICES SECTION ======================== */}
            <section
              id="servicos"
              className="relative bg-[#EF3A8D] text-[#282426] pt-[7cqw] pb-[10.5cqw] overflow-x-clip scroll-mt-11"
            >
              {/* Larger, Tighter Stacked Editorial Title + Oval Stickers */}
              <div className="relative pl-[0.5cqw] pr-[2cqw]">
                {/* Top-right tilted @estudioaumi oval ring sticker */}
                <StudioSticker
                  tone="cream"
                  rotate={13}
                  className="absolute right-[2.5cqw] top-[8cqw] z-20"
                />

                <h2 className="pt-[4.4cqw] pb-[4.2cqw] text-[16.6cqw] leading-[1.16] text-[#282426]">
                  {['SERVIÇOS', 'QUE A AUMI', 'OFERECE:'].map((line, i) => (
                    <motion.span
                      key={line}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.65,
                        delay: i * 0.09,
                        ease: EDITORIAL_EASE,
                      }}
                      className="block"
                    >
                      <span className="font-display-stretch">{line}</span>
                    </motion.span>
                  ))}
                </h2>

                {/* Second tilted @estudioaumi oval sticker overlapping bottom of OFERECE: */}
                <div className="-mt-[6.2cqw] pl-[30cqw] relative z-20">
                  <StudioSticker tone="cream" rotate={-13} reverseDrift />
                </div>
              </div>

              {/* Numbered Editorial Service Rows with subtle interactive detail */}
              <div className="mt-[6.5cqw] px-[10cqw]">
                <ul className="divide-y divide-[#FFF7EE]/70 border-t border-b border-[#FFF7EE]/35">
                  {SERVICES.map((service, index) => {
                    const isFocused = activeService === service.number;
                    return (
                      <motion.li
                        key={service.number}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.55,
                          delay: index * 0.1,
                          ease: EDITORIAL_EASE,
                        }}
                        onMouseEnter={() => setActiveService(service.number)}
                        onMouseLeave={() => setActiveService(null)}
                        onClick={() =>
                          setActiveService((prev) =>
                            prev === service.number ? null : service.number,
                          )
                        }
                        className="group py-[3cqw] text-[#FFF7EE] cursor-pointer"
                      >
                        <div className="flex items-baseline justify-between gap-[3cqw]">
                          <span className="text-[2.6cqw] font-normal tabular-nums tracking-[-0.02em] text-[#FFF7EE]/90 transition-transform duration-200 group-hover:translate-x-1">
                            {service.number}
                          </span>
                          <span className="text-right text-[5.1cqw] font-normal tracking-[-0.05em] uppercase transition-transform duration-200 group-hover:-translate-x-1">
                            {service.title}
                          </span>
                        </div>
                        <p
                          className={`text-right text-[2.25cqw] leading-snug tracking-[-0.01em] transition-all duration-300 ${
                            isFocused
                              ? 'mt-[1cqw] text-[#FFF7EE] opacity-100'
                              : 'mt-[0.6cqw] text-[#FFF7EE]/72 opacity-85'
                          }`}
                        >
                          {service.detail}
                        </p>
                      </motion.li>
                    );
                  })}
                </ul>

                {/* Three Typographic ★ Stars Divider (left solid, center outlined, right solid) */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: 0.18, ease: EDITORIAL_EASE }}
                  aria-hidden="true"
                  className="mt-[6cqw] flex items-center justify-around text-[#FFF7EE] select-none"
                >
                  <span className="text-[3.2cqw] leading-none animate-star-breathe">
                    ★
                  </span>
                  <span
                    className="text-[3.6cqw] leading-none text-transparent [-webkit-text-stroke:1.1px_#FFF7EE] animate-star-breathe"
                    style={{ animationDelay: '-2.4s' }}
                  >
                    ★
                  </span>
                  <span
                    className="text-[3.2cqw] leading-none animate-star-breathe"
                    style={{ animationDelay: '-4.8s' }}
                  >
                    ★
                  </span>
                </motion.div>
              </div>

              {/* Bottom-left peeking pink @estudioaumi oval sticker straddling seam into dark section */}
              <div className="pointer-events-none absolute -left-[7cqw] -bottom-[2.8cqw] z-30">
                <StudioSticker tone="pink" rotate={-13} />
              </div>
            </section>

            {/* Flush Downward Semicircle Notch: Services (#EF3A8D) -> Logofólio (#282426) */}
            <ScrollArrowNotch
              targetId="portfolio"
              notchBgClass="bg-[#EF3A8D]"
              underBgClass="bg-[#282426]"
              iconColorClass="text-[#FFF7EE]"
              label="Ir para Portfólio"
            />

            {/* ======================== PORTFOLIO DARK CANVAS ======================== */}
            <div id="portfolio" className="relative bg-[#282426] text-[#FFF7EE] scroll-mt-11">
              {/* ------------ LOGOFÓLIO SUBSECTION ------------ */}
              <section className="relative pt-[9cqw] pb-[7.5cqw] overflow-x-clip">
                {/* Quiet section kicker */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                  className="text-center text-[2cqw] tracking-[0.14em] uppercase text-[#BFA9EA]/75 mb-[1cqw]"
                >
                  SELEÇÃO DE MARCAS · 06 PROJETOS
                </motion.p>

                {/* Larger, Tighter Stretched Alte Haas Grotesk Bold LOGOFÓLIO + Pink Oval Sticker */}
                <div className="relative flex justify-center mb-[5.5cqw]">
                  <div className="relative inline-block">
                    <StudioSticker
                      tone="pink"
                      rotate={-12}
                      reverseDrift
                      className="absolute -right-[6cqw] top-[1cqw] z-20"
                    />

                    <motion.h2
                      initial={{ opacity: 0, y: 22, rotate: 3 }}
                      whileInView={{ opacity: 1, y: 0, rotate: 2 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                      className="py-[4.4cqw] text-center leading-none"
                    >
                      <span className="font-display-stretch-tall text-[16.8cqw] text-[#FFF7EE]">
                        LOGOFÓLIO
                      </span>
                    </motion.h2>
                  </div>
                </div>

                {/* Synchronized Main + 5-Logo Sliding Thumbnail Carousel */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                >
                  <LogofolioCarousel />
                </motion.div>

                {/* Credits + Animated Pink Hairline Divider */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                  className="mt-[6.5cqw] text-center px-[8cqw]"
                >
                  <p className="text-[2.4cqw] tracking-[-0.02em] leading-[1.35] text-[#FFF7EE]/88 font-bold">
                    © Estúdio Aumi. Todos os direitos reservados. //
                    <br />
                    Logotipos desenvolvidos por{' '}
                    <span className="text-[#BFA9EA]">Estúdio Aumi.</span>
                  </p>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.75, delay: 0.12, ease: EDITORIAL_EASE }}
                    className="mx-auto mt-[4.5cqw] h-[1.5px] w-[54cqw] bg-[#EF3A8D] origin-center"
                  />
                </motion.div>
              </section>

              {/* ------------ DESIGN DE REDES SOCIAIS SUBSECTION ------------ */}
              <section className="relative pt-[4cqw] pb-[10.5cqw] overflow-x-clip">
                {/* Exact Reference Silhouette: Larger, Tightly Stacked Lilac Title + 3 Cream ★ Accents */}
                <div className="relative px-[4.5cqw] mb-[1.5cqw]">
                  {/* Left Cream ★ bleeding near DESIGN & @estudioaumi */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: -14 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                    className="pointer-events-none select-none absolute -left-[3.5cqw] top-[20cqw] text-[12cqw] text-[#FFF7EE] leading-none"
                  >
                    <span className="inline-block animate-star-breathe">★</span>
                  </motion.span>

                  {/* Right Cream ★ beside REDES */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.7, rotate: 20 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 16 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
                    className="pointer-events-none select-none absolute right-[1cqw] top-[24cqw] text-[7.5cqw] text-[#FFF7EE] leading-none"
                  >
                    <span
                      className="inline-block animate-star-breathe"
                      style={{ animationDelay: '-2.2s' }}
                    >
                      ★
                    </span>
                  </motion.span>

                  {/* Lower Right Cream ★ tucked beside SOCIAIS */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: -10 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.18, ease: EDITORIAL_EASE }}
                    className="pointer-events-none select-none absolute right-[20.5cqw] bottom-[6cqw] text-[7.6cqw] text-[#FFF7EE] leading-none"
                  >
                    <span
                      className="inline-block animate-star-breathe"
                      style={{ animationDelay: '-4.4s' }}
                    >
                      ★
                    </span>
                  </motion.span>

                  <h2 className="pt-[4.2cqw] pb-[4.2cqw] text-[15.8cqw] leading-[1.15] text-[#BFA9EA] -rotate-[3.5deg]">
                    {/* Line 1: Wide DESIGN DE */}
                    <motion.span
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                      className="block pl-[7cqw]"
                    >
                      <span className="font-display-stretch">DESIGN DE</span>
                    </motion.span>

                    {/* Line 2: @estudioaumi tucked cleanly in the left pocket + REDES flush right */}
                    <div className="relative block text-right pr-[2cqw]">
                      <StudioSticker
                        tone="cream"
                        rotate={-13}
                        className="absolute left-[7cqw] top-[52%] -translate-y-1/2 scale-[1.06] z-20"
                      />
                      <motion.span
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.65,
                          delay: 0.09,
                          ease: EDITORIAL_EASE,
                        }}
                        className="inline-block"
                      >
                        <span className="font-display-stretch">REDES</span>
                      </motion.span>
                    </div>

                    {/* Line 3: SOCIAIS flush left tucked snugly underneath @estudioaumi & REDES */}
                    <motion.span
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.18,
                        ease: EDITORIAL_EASE,
                      }}
                      className="block pl-[1.5cqw] -mt-[0.3cqw]"
                    >
                      <span className="font-display-stretch">SOCIAIS</span>
                    </motion.span>
                  </h2>
                </div>

                {/* Non-Clickable 3x2 Overlapping Collage using all 6 newly uploaded full-resolution artworks */}
                <SocialPostsShowcase />
              </section>
            </div>

            {/* Flush Downward Semicircle Notch: Social Media (#282426) -> Contact (#BFA9EA) */}
            <ScrollArrowNotch
              targetId="contato"
              notchBgClass="bg-[#282426]"
              underBgClass="bg-[#BFA9EA]"
              iconColorClass="text-[#FFF7EE]"
              label="Ir para Contato"
            />

            {/* ======================== CONTACT & FOOTER SECTION ======================== */}
            <section
              id="contato"
              className="relative bg-[#BFA9EA] text-[#282426] pt-[11.5cqw] pb-[6cqw] overflow-x-clip scroll-mt-11"
            >
              {/* Subtle editorial ★ accents framing the closing section */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute left-[5cqw] top-[9cqw] text-[4.5cqw] leading-none text-[#282426]/20 animate-star-breathe"
              >
                ★
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-[6cqw] top-[14cqw] text-[3.5cqw] leading-none text-[#FFF7EE]/75 animate-star-breathe"
                style={{ animationDelay: '-3s' }}
              >
                ★
              </span>

              {/* Contact Callout Title — Larger & Tighter Alte Haas Grotesk Bold */}
              <div className="px-[7cqw] text-center">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                  className="text-[2.1cqw] font-bold tracking-[0.14em] uppercase text-[#282426]/70 mb-[2cqw]"
                >
                  VAMOS CRIAR JUNTOS ★ {CONTACT_LINKS.instagramHandle}
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                  className="font-bold tracking-[-0.068em] leading-[0.95] uppercase text-[6.3cqw] text-[#282426]"
                >
                  CHEGOU ATÉ AQUI? ENTÃO
                  <br />
                  VAMOS CONVERSAR.
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
                  className="mt-[2.4cqw] text-[2.8cqw] leading-[1.35] tracking-[-0.02em] text-[#282426]/80 max-w-[74cqw] mx-auto"
                >
                  Solicite um orçamento para identidade visual, logotipos ou design de redes sociais diretamente pelo WhatsApp.
                </motion.p>
              </div>

              {/* Signature Perforated Ticket Buttons with Real WhatsApp & Instagram Links */}
              <div className="mt-[6.5cqw] flex flex-col items-center">
                <TicketButton
                  label="Contato e orçamento"
                  sublabel="WhatsApp · Atendimento direto"
                  href={CONTACT_LINKS.whatsapp}
                  external
                  variant="dark"
                  baseRotate={0}
                  delay={0.05}
                  className="relative z-10"
                />
                <TicketButton
                  label="Siga o nosso instagram"
                  sublabel={`${CONTACT_LINKS.instagramHandle} · Bastidores e projetos`}
                  href={CONTACT_LINKS.instagram}
                  external
                  variant="cream"
                  baseRotate={2.2}
                  delay={0.14}
                  className="relative z-20 -mt-[1.1cqw]"
                />
              </div>

              {/* Professional Editorial Footer */}
              <footer className="mt-[10.5cqw] px-[6.5cqw]">
                <div className="border-t border-[#282426]/20 pt-[4.5cqw]">
                  {/* Top Footer Row: Studio Identity + Quick Links */}
                  <div className="flex items-center justify-between gap-[3cqw]">
                    <div className="flex items-center gap-[2cqw]">
                      <span className="font-bold uppercase tracking-[-0.03em] text-[3cqw] text-[#282426]">
                        ESTÚDIO AUMI
                      </span>
                      <span aria-hidden="true" className="text-[2.2cqw] text-[#EF3A8D]">
                        ★
                      </span>
                    </div>

                    <div className="flex items-center gap-[3cqw] text-[2.25cqw] font-bold tracking-[-0.01em] uppercase text-[#282426]/85">
                      <a
                        href="#servicos"
                        className="hover:text-[#EF3A8D] transition-colors duration-200"
                      >
                        Serviços
                      </a>
                      <a
                        href="#portfolio"
                        className="hover:text-[#EF3A8D] transition-colors duration-200"
                      >
                        Portfólio
                      </a>
                      <a
                        href={CONTACT_LINKS.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#EF3A8D] transition-colors duration-200"
                      >
                        WhatsApp
                      </a>
                      <a
                        href={CONTACT_LINKS.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#EF3A8D] transition-colors duration-200"
                      >
                        Instagram
                      </a>
                    </div>
                  </div>

                  {/* Bottom Footer Row: Copyright + Back to Top */}
                  <div className="mt-[3.5cqw] pt-[2.8cqw] border-t border-[#282426]/12 flex items-center justify-between gap-[2cqw] text-[2.15cqw] font-normal tracking-[-0.015em] text-[#282426]/85">
                    <span>© Estúdio Aumi. Todos os direitos reservados.</span>

                    <motion.button
                      type="button"
                      onClick={scrollToTop}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center gap-[1cqw] font-bold uppercase whitespace-nowrap cursor-pointer text-[#282426] hover:text-[#EF3A8D] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#282426]"
                    >
                      <span>VOLTAR AO TOPO</span>
                      <ArrowUp className="w-[2.6cqw] h-[2.6cqw] min-w-[11px] min-h-[11px] stroke-[2.5]" aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>
              </footer>
            </section>
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
