import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DraggableObject, Tape, Sticker, Photo } from "./Interactive";

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState(null);

  const skillData = [
    {
      name: "React",
      desc: "Used to build component-based interfaces and interactive applications.",
      color: "bg-skyBlue",
      rotate: -2,
      x: -20,
      y: 10,
    },
    {
      name: "JavaScript",
      desc: "The core language I use to write logic and handle application state.",
      color: "bg-butter",
      rotate: 3,
      x: 10,
      y: -15,
    },
    {
      name: "HTML & CSS",
      desc: "For structuring content and crafting semantic, accessible layouts.",
      color: "bg-white",
      rotate: -4,
      x: -10,
      y: 30,
    },
    {
      name: "Tailwind",
      desc: "My go-to utility framework for rapidly styling responsive designs.",
      color: "bg-olive",
      rotate: 2,
      x: 30,
      y: 20,
    },
    {
      name: "Node.js",
      desc: "Used for building APIs and writing server-side JavaScript.",
      color: "bg-dustyPink",
      rotate: -3,
      x: -30,
      y: -20,
    },
    {
      name: "Express",
      desc: "The minimalist framework I use to handle backend routing.",
      color: "bg-white",
      rotate: 5,
      x: 20,
      y: 40,
    },
    {
      name: "MongoDB",
      desc: "Used for storing application data in my full-stack projects.",
      color: "bg-dustyPink",
      rotate: -1,
      x: 40,
      y: -10,
    },
    {
      name: "Git & GitHub",
      desc: "For version control, collaboration, and managing deployments.",
      color: "bg-butter",
      rotate: 4,
      x: -40,
      y: 5,
    },
    {
      name: "Vite",
      desc: "My preferred build tool for fast, modern frontend development.",
      color: "bg-white",
      rotate: -5,
      x: 15,
      y: -30,
    },
  ];

  const learning = [
    "Backend architecture",
    "Authentication workflows",
    "Database design patterns",
    "Production deployment practices",
    "Framer Motion & UI interaction",
  ];

  return (
    <section
      id="skills"
      className="py-20 md:py-32 bg-bg-alt border-t border-border overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-16">
        {/* Skills Interactive Cluster */}
        <div className="md:col-span-8 relative">
          <h2 className="text-sm font-mono text-text-muted mb-2 uppercase tracking-widest">
            05 // Technologies
          </h2>
          <h3 className="text-3xl font-extrabold tracking-tight mb-8">
            What I build with.
          </h3>

          <p className="text-text-muted mb-12 max-w-md">
            Click on a label to see how I actually use it. You can drag them
            around too.
          </p>

          <div className="relative w-full h-[400px] border border-dashed border-border/50 bg-bg rounded-sm flex items-center justify-center p-8">
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            ></div>

            {/* The Cluster */}
            <div className="relative w-full max-w-md h-full flex flex-wrap items-center justify-center gap-4 z-10">
              {skillData.map((skill) => (
                <motion.div
                  key={skill.name}
                  drag
                  dragConstraints={{
                    left: -100,
                    right: 100,
                    top: -100,
                    bottom: 100,
                  }}
                  whileDrag={{ scale: 1.1, cursor: "grabbing" }}
                  whileHover={{ scale: 1.05 }}
                  initial={{ rotate: skill.rotate, x: skill.x, y: skill.y }}
                  onClick={() => setActiveSkill(skill)}
                  className={`cursor-grab px-5 py-3 rounded-sm shadow-sticker border border-border/50 font-bold text-sm ${skill.color} ${activeSkill?.name === skill.name ? "ring-2 ring-accent ring-offset-2" : ""}`}
                >
                  {skill.name}
                </motion.div>
              ))}
            </div>

            {/* Description popup area */}
            <AnimatePresence>
              {activeSkill && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-6 left-6 right-6 md:left-1/2 md:-translate-x-1/2 md:w-80 bg-white p-4 shadow-paper border border-border text-center z-20 pointer-events-none"
                >
                  <span className="block font-bold text-sm mb-1">
                    {activeSkill.name}
                  </span>
                  <span className="text-xs text-text-muted">
                    {activeSkill.desc}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Currently Learning */}
        <div className="md:col-span-4 flex flex-col justify-center relative">
          <DraggableObject
            initialRotate={0}
            className="absolute -top-16 right-0 md:right-4 z-20"
          >
            <img
              src="/cat3.0.png"
              alt="cat"
              className="w-20 md:w-28 pointer-events-none"
            />
          </DraggableObject>
          <Tape rotate={-3} className="-top-3 left-10 z-30" />
          <div className="bg-white p-8 shadow-paper border border-border">
            <h2 className="text-sm font-mono text-accent mb-6 uppercase tracking-widest font-bold">
              06 // Currently Learning
            </h2>
            <ul className="space-y-4">
              {learning.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-hand text-xl text-text-muted leading-none mt-1">
                    →
                  </span>
                  <span className="text-text font-medium text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <DraggableObject
            initialRotate={8}
            className="absolute -bottom-6 -right-4 hidden md:block"
          >
            <Sticker
              text="always updating"
              colorClass="bg-dustyPink text-white"
            />
          </DraggableObject>
        </div>
      </div>
    </section>
  );
}
