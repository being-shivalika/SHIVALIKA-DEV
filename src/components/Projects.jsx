import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "../data/portfolioData";
import { ExternalLink, GitBranch, ChevronLeft, ChevronRight } from "lucide-react";
import { DraggableObject, Sticker, Tape } from "./Interactive";
import CaseStudiesSection from "./CaseStudiesSection";

export default function Projects() {
  const mainProjects = projects.slice(0, 1);
  const deckProjects = projects.slice(2);

  const targetRef = useRef(null);
  const mobileCarouselRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile(); // Check on mount
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Explicitly calculate how far to slide based on the number of items.
  // Mobile cards are 85vw + gap. Desktop cards are ~45vw + gap.
  const maxSlide = isMobile
    ? `-${(deckProjects.length - 1) * 85}vw`
    : `-${(deckProjects.length - 1) * 45}vw`;

  const x = useTransform(scrollYProgress, [0, 1], ["0vw", maxSlide]);

  return (
    <section id="projects" className="py-24 md:py-32 bg-bg-alt relative">
      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="mb-24 md:mb-32">
          <h2 className="text-sm font-mono text-text-muted mb-2 uppercase tracking-widest">
            02 // Selected Work
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text">
            Case Studies
          </h3>
        </div>

        <div className="flex flex-col gap-32 md:gap-48">
          {/* Main Project 1: OptiMandi (Dark NASA-like layout) */}
          {mainProjects[0] && (
            <div className="relative flex flex-col md:flex-row items-center gap-12 md:gap-20">
              <div className="w-full md:w-1/2 relative min-h-[400px] flex justify-center items-center">
                <Tape rotate={-2} className="-top-4 left-1/4" />

                <div className="w-full max-w-md aspect-[4/3] bg-[#0A0A0A] p-2 shadow-paper border border-border/40 rotate-1 relative z-10">
                  <div className="absolute inset-2 border border-white/10 rounded-sm z-20 pointer-events-none"></div>
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/50 relative overflow-hidden bg-[#0A0A0A]">
                    {/* Placeholder as Loading State / Background */}
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at center, white 1px, transparent 1px)",
                        backgroundSize: "20px 20px",
                      }}
                    ></div>
                    <span className="font-mono text-sm tracking-widest uppercase z-10 text-center px-4">
                      OptiMandi AI Engine
                    </span>

                    {/* Actual Image overlay */}
                    {mainProjects[0].image && (
                      <img
                        src={mainProjects[0].image}
                        alt={mainProjects[0].title}
                        className="w-full h-full object-cover absolute inset-0 z-10"
                      />
                    )}
                  </div>
                </div>

                <DraggableObject
                  initialRotate={-10}
                  className="absolute -left-4 bottom-10 z-20"
                >
                  <Sticker text="Gemini AI + MERN" colorClass="bg-butter" />
                </DraggableObject>

                <DraggableObject
                  initialRotate={5}
                  className="absolute -right-8 top-10 z-0"
                >
                  <div className="w-24 h-24 rounded-full border border-dashed border-text-muted/30 flex items-center justify-center opacity-50">
                    <span className="text-xs font-mono text-text-muted">
                      data
                    </span>
                  </div>
                </DraggableObject>
              </div>

              <div className="w-full md:w-1/2 flex flex-col">
                <h4 className="text-3xl font-bold mb-2">
                  {mainProjects[0].title}
                </h4>
                <p className="font-mono text-sm text-text-muted mb-6 uppercase tracking-wider">
                  {mainProjects[0].description}
                </p>
                <p className="text-text leading-relaxed mb-8 max-w-md">
                  {mainProjects[0].overview}
                </p>

                <div className="flex gap-4 items-center mb-8 flex-wrap">
                  {mainProjects[0].tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-white px-2 py-1 rounded-sm border border-border shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-6 items-center">
                  <a
                    href={mainProjects[0].live}
                    className="inline-flex items-center gap-2 font-bold hover:text-accent transition-colors underline decoration-2 underline-offset-4"
                  >
                    Live demo <ExternalLink size={16} />
                  </a>
                  <a
                    href={mainProjects[0].code}
                    className="inline-flex items-center gap-2 font-medium text-text-muted hover:text-text transition-colors"
                  >
                    <GitBranch size={16} /> Source
                  </a>
                </div>
              </div>
            </div>
          )}

          </div>
        </div>

        <CaseStudiesSection />

      {/* DESKTOP: Horizontal Pinned Scroll Deck */}
      {deckProjects.length > 0 && (
        <div
          ref={targetRef}
          className="hidden md:block h-[400vh] relative mt-24 md:mt-32 border-t border-border/50 bg-bg"
        >
          <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-16 md:py-0">
            <div className="max-w-6xl mx-auto px-6 w-full mb-8 md:mb-12 flex items-center justify-between z-20 relative">
              <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text">
                Other Work
              </h3>
              <p className="font-mono text-sm text-text-muted">
                Scroll to explore →
              </p>
            </div>

            <div className="w-full overflow-hidden flex pb-0">
              <motion.div
                style={{ x }}
                className="flex gap-12 px-[10%] w-max relative z-10"
              >
                {/* Fun Custom Slide: Deadpool at the Start */}
                <div className="w-120 h-[45vh] md:h-[50vh] flex-shrink-0 flex items-center justify-center group m-0 p-0">
                  <div className="flex flex-row items-center justify-center h-full w-auto relative mr-10 p-0">
                    <DraggableObject
                      initialRotate={0}
                      className="relative z-10 h-full w-auto m-0 p-0"
                    >
                      <div>
                        <label className="font-mono text-sm text-text-muted block mb-2">
                          Swipe to Explore
                        </label>
                      </div>
                      <img
                        src="/deadpool.png"
                        alt="Deadpool"
                        className="h-full w-auto object-contain pointer-events-none drop-shadow-xl"
                      />
                    </DraggableObject>
                  </div>
                </div>

                {deckProjects.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className="w-[45vw] lg:w-[40vw] flex-shrink-0 flex flex-col group m-0"
                  >
                    <div className="w-full aspect-[16/10] bg-white p-3 shadow-paper border border-border mb-6 relative overflow-hidden transition-transform duration-500 md:group-hover:scale-[1.02]">
                      <div className="w-full h-full bg-bg flex items-center justify-center border border-border/50 relative overflow-hidden">
                        {/* Placeholder as Loading State */}
                        <div
                          className="absolute inset-0 opacity-10 z-0"
                          style={{
                            backgroundImage:
                              "radial-gradient(circle at 2px 2px, black 1px, transparent 0)",
                            backgroundSize: "16px 16px",
                          }}
                        ></div>
                        <span className="font-mono text-sm text-text-muted z-0 text-center px-4">
                          {proj.title} Preview
                        </span>

                        {/* Actual Image overlay */}
                        {proj.image && (
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="w-full h-full object-cover absolute inset-0 z-10"
                          />
                        )}
                      </div>

                      {/* Decorative tape for scrapbook feel */}
                      {idx % 2 === 0 ? (
                        <Tape rotate={-10} className="top-0 left-10" />
                      ) : (
                        <Tape rotate={15} className="bottom-2 right-10" />
                      )}
                    </div>

                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <h4 className="text-2xl font-bold mb-1 group-hover:text-accent transition-colors">
                          {proj.title}
                        </h4>
                        <p className="text-text-muted text-sm max-w-md">
                          {proj.description}
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <a
                          href={proj.live}
                          className="inline-flex items-center gap-1 font-bold text-text hover:text-accent transition-colors whitespace-nowrap"
                        >
                          Demo <ExternalLink size={14} />
                        </a>
                        <a
                          href={proj.code}
                          className="inline-flex items-center gap-1 font-medium text-text-muted hover:text-text transition-colors whitespace-nowrap"
                        >
                          Code <GitBranch size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Fun Custom Slide: Inosuke at the End */}
                <div className="w-auto h-[45vh] md:h-[50vh] flex-shrink-0 flex items-center justify-center group m-0 p-0">
                  <div className="flex flex-row items-center justify-center h-full w-auto relative m-0 p-0">
                    <DraggableObject
                      initialRotate={0}
                      className="relative z-20 h-full w-auto m-0 p-0"
                    >
                      <img
                        src="/inosuke.png"
                        alt="Inosuke"
                        className="h-full w-auto object-contain pointer-events-none drop-shadow-xl"
                      />
                    </DraggableObject>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE: Native Horizontal Swipe Deck (Manual Carousel) */}
      {deckProjects.length > 0 && (
        <div className="md:hidden bg-bg py-16 border-t border-border/50">
          <div className="px-6 w-full mb-8 flex items-center justify-between">
            <h3 className="text-3xl font-extrabold tracking-tight text-text">
              Other Work
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (mobileCarouselRef.current) {
                    mobileCarouselRef.current.scrollBy({
                      left: -window.innerWidth * 0.85,
                      behavior: "smooth",
                    });
                  }
                }}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center bg-white shadow-sm active:scale-95 transition-transform"
                aria-label="Scroll left"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => {
                  if (mobileCarouselRef.current) {
                    mobileCarouselRef.current.scrollBy({
                      left: window.innerWidth * 0.85,
                      behavior: "smooth",
                    });
                  }
                }}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center bg-white shadow-sm active:scale-95 transition-transform"
                aria-label="Scroll right"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div
            ref={mobileCarouselRef}
            className="w-full overflow-x-auto snap-x snap-mandatory flex gap-6 px-6 pb-8"
            style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
          >
            {/* Fun Custom Slide: Deadpool at the Start (MOBILE) */}
            <div className="w-auto h-[45vh] flex-shrink-0 flex items-center justify-center snap-center m-0 p-0">
              <div className="flex flex-row items-center justify-center h-full w-auto relative m-0 p-0">
                <DraggableObject
                  initialRotate={0}
                  className="relative z-10 h-full w-auto m-0 p-0"
                >
                  <img
                    src="/deadpool.png"
                    alt="Deadpool"
                    className="h-full w-auto object-contain pointer-events-none drop-shadow-xl"
                  />
                </DraggableObject>
              </div>
            </div>

            {deckProjects.map((proj, idx) => (
              <div
                key={proj.id}
                className="w-[85vw] flex-shrink-0 flex flex-col snap-center"
              >
                <div className="w-full aspect-[16/10] bg-white p-3 shadow-paper border border-border mb-6 relative overflow-hidden">
                  <div className="w-full h-full bg-bg flex items-center justify-center border border-border/50 relative overflow-hidden">
                    {/* Placeholder as Loading State */}
                    <div
                      className="absolute inset-0 opacity-10 z-0"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 2px 2px, black 1px, transparent 0)",
                        backgroundSize: "16px 16px",
                      }}
                    ></div>
                    <span className="font-mono text-sm text-text-muted z-0 text-center px-4">
                      {proj.title} Preview
                    </span>

                    {/* Actual Image overlay */}
                    {proj.image && (
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover absolute inset-0 z-10"
                      />
                    )}
                  </div>

                  {idx % 2 === 0 ? (
                    <Tape rotate={-10} className="top-0 left-10" />
                  ) : (
                    <Tape rotate={15} className="bottom-2 right-10" />
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <div>
                    <h4 className="text-2xl font-bold mb-1">{proj.title}</h4>
                    <p className="text-text-muted text-sm">
                      {proj.description}
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={proj.live}
                      className="inline-flex items-center gap-1 font-bold text-text hover:text-accent transition-colors"
                    >
                      Demo <ExternalLink size={14} />
                    </a>
                    <a
                      href={proj.code}
                      className="inline-flex items-center gap-1 font-medium text-text-muted hover:text-text transition-colors"
                    >
                      Code <GitBranch size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}

            {/* Fun Custom Slide: Inosuke at the End (MOBILE) */}
            <div className="w-auto h-[45vh] flex-shrink-0 flex items-center justify-center snap-center m-0 p-0">
              <div className="flex flex-row items-center justify-center h-full w-auto relative m-0 p-0">
                <DraggableObject
                  initialRotate={0}
                  className="relative z-20 h-full w-auto m-0 p-0"
                >
                  <img
                    src="/inosuke.png"
                    alt="Inosuke"
                    className="h-full w-auto object-contain pointer-events-none drop-shadow-xl"
                  />
                </DraggableObject>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
