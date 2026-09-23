import { motion } from "framer-motion";
import shivalikaCutout from "../assets/shivalika-cutout.png";
import { Sticker, Note, Tape, DraggableObject } from "./Interactive";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 bg-bg selection:bg-butter selection:text-text"
    >
      {/* Background Grid Pattern (very subtle) */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, black 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      ></div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between">
        {/* Left: Text Content (Slightly asymmetrical) */}
        <div className="w-full md:w-[55%] flex flex-col justify-center relative mt-6 md:mt-12 z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight text-text mb-6 leading-[1.1]">
              Hi, I'm <br />
              <span className="text-accent relative inline-block">
                Shivalika.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-butter opacity-60"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 5 Q 50 10 100 2"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-xl md:text-2xl font-medium text-text-muted mb-8 max-w-md leading-relaxed">
              I make websites, break them, fix them, and occasionally make them
              look pretty.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="flex items-center gap-1 font-bold text-text hover:text-accent transition-colors underline decoration-2 underline-offset-4"
              >
                See what I'm building <span>↓</span>
              </a>
            </div>
          </motion.div>

          {/* Interactive Note overlapping text */}
          <DraggableObject
            initialRotate={-6}
            className="hidden md:block absolute -left-12 bottom-4"
          >
            <Sticker text="frontend / React" colorClass="bg-skyBlue" />
          </DraggableObject>
        </div>

        {/* Right: Visual Desk / Collage */}
        <div className="w-full md:w-[45%] h-[340px] md:h-[500px] relative mt-16 mb-12 md:mt-0 md:mb-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {/* The Main Photo Frame */}
            <div className="relative z-10 w-[240px] md:w-[280px] aspect-[5/4]">
              <Tape rotate={-3} className="-top-2 left-10" />
              <Tape rotate={5} className="-bottom-2 right-12" />

              <div className="w-full h-full bg-white p-3 pb-12 shadow-paper border-none rotate-2">
                <div className="w-full h-full  bg-bg-alt border-none overflow-hidden relative">
                  <img
                    src={shivalikaCutout}
                    alt="Shivalika"
                    className="w-full h-full object-contain object-bottom filter contrast-[1.05]  "
                  />
                  <div className="absolute inset-0 bg-olive mix-blend-color-burn opacity-[0.05] pointer-events-none"></div>
                </div>
                <div className="absolute bottom-3 left-0 w-full text-center">
                  <span className="font-sans font-medium text-text-muted text-xs rotate-[-2deg] inline-block">
                    me!
                  </span>
                </div>
              </div>
            </div>

            {/* Scattered Objects */}
            <DraggableObject
              initialRotate={0}
              className="absolute -top-6 left-10 md:-left-12 z-20"
            >
              <img src="/cat6.png" alt="cat" className="w-16 md:w-24 pointer-events-none" />
            </DraggableObject>

            <DraggableObject
              initialRotate={8}
              className="absolute right-0 md:-right-2 top-8 z-20 hidden md:block"
            >
              <Sticker
                text="probably overthinking this"
                colorClass="bg-dustyPink text-text"
              />
            </DraggableObject>

            <div className="absolute left-0 md:-left-10 top-1/4 z-0">
              <div className="w-24 h-24 bg-butter/30 rounded-full blur-xl"></div>
            </div>

            <DraggableObject
              initialRotate={-4}
              className="absolute left-10 md:left-auto md:right-10 -bottom-2 md:bottom-6 z-20"
            >
              <Note
                rotate={-4}
                className="w-36 md:w-40 text-xs font-mono border-none bg-olive/10"
              >
                <span className="text-accent">const</span> status ={" "}
                <span className="text-text-muted">'building'</span>;
              </Note>
            </DraggableObject>

            <DraggableObject
              initialRotate={15}
              className="absolute left-10 md:-left-4 bottom-20 md:bottom-24 z-30 w-12 h-12 bg-butter flex items-center justify-center text-xl shadow-sticker"
            >
              ✨
            </DraggableObject>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
