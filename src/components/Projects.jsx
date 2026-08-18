import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { projects } from "../data/portfolioData";
import { ExternalLink, GitBranch } from "lucide-react";
import { DraggableObject, Sticker, Tape } from "./Interactive";

export default function Projects() {
  const mainProjects = projects.slice(0, 2);
  const deckProjects = projects.slice(2);

  const targetRef = useRef(null);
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

          {/* Main Project 2: MMDU Incentive Management (Olive background block layout) */}
          {mainProjects[1] && (
            <div className="relative flex flex-col md:flex-row items-start gap-12 md:gap-16">
              <div className="w-full md:w-1/2 order-2 md:order-1 flex flex-col pt-8">
                <h4 className="text-3xl font-bold mb-2">
                  {mainProjects[1].title}
                </h4>
                <p className="font-mono text-sm text-text-muted mb-6 uppercase tracking-wider">
                  {mainProjects[1].description}
                </p>
                <p className="text-text leading-relaxed mb-8 max-w-md">
                  {mainProjects[1].overview}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {mainProjects[1].tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-text-muted underline decoration-border underline-offset-4"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-6 items-center">
                  <a
                    href={mainProjects[1].live}
                    className="inline-flex items-center gap-1 font-bold hover:text-accent transition-colors"
                  >
                    Read Case Study{" "}
                    <span className="font-mono text-sm font-normal text-text-muted">
                      ↗
                    </span>
                  </a>
                </div>
              </div>

              <div className="w-full md:w-1/2 order-1 md:order-2 relative min-h-[350px] flex justify-center items-center">
                <div className="absolute inset-0 bg-olive/10 border-l-[16px] border-olive -skew-y-2 z-0"></div>

                <DraggableObject
                  initialRotate={2}
                  className="relative z-10 w-4/5 aspect-[4/3] bg-white p-2 shadow-paper border border-border"
                >
                  <div className="w-full h-full bg-bg-alt flex flex-col border border-border/50 overflow-hidden relative">
                    {/* Placeholder as Loading State */}
                    <div className="w-full h-full absolute inset-0 flex flex-col z-0">
                      <div className="w-full h-6 bg-border/30 border-b border-border/50 flex items-center px-2">
                        <div className="w-2 h-2 rounded-full bg-border mr-1"></div>
                        <div className="w-2 h-2 rounded-full bg-border mr-1"></div>
                        <div className="w-2 h-2 rounded-full bg-border"></div>
                      </div>
                      <div className="flex-1 p-2 grid grid-cols-3 gap-2">
                        <div className="col-span-1 bg-border/20"></div>
                        <div className="col-span-2 grid grid-rows-2 gap-2">
                          <div className="bg-border/20"></div>
                          <div className="bg-border/20"></div>
                        </div>
                      </div>
                    </div>

                    {/* Actual Image overlay */}
                    {mainProjects[1].image &&
                      !mainProjects[1].image.includes("placeholders") && (
                        <img
                          src={mainProjects[1].image}
                          alt={mainProjects[1].title}
                          className="w-full h-full object-cover absolute inset-0 z-10"
                        />
                      )}
                  </div>
                </DraggableObject>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Horizontal Pinned Scroll Deck for the rest of projects */}
      {deckProjects.length > 0 && (
        <div
          ref={targetRef}
          className="h-[400vh] relative mt-24 md:mt-32 border-t border-border/50 bg-bg"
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

            <div className="w-full overflow-hidden flex pb-8 md:pb-0">
              <motion.div
                style={{ x }}
                className="flex gap-6 md:gap-16 px-6 md:px-[10%] w-max relative z-10"
              >
                {deckProjects.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className="w-[85vw] md:w-[45vw] lg:w-[40vw] flex-shrink-0 flex flex-col group"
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
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
