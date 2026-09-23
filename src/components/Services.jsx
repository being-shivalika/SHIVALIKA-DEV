import { motion } from "framer-motion";
import { DraggableObject, Sticker, Photo } from "./Interactive";

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 md:py-32 bg-bg overflow-hidden relative border-t border-border/50"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="mb-20">
          <h2 className="text-sm font-mono text-text-muted mb-2 uppercase tracking-widest">
            01 // What I do
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight text-text">
            Turning messy ideas into <br /> things people can actually click.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative">
          {/* Websites - Dominant Block */}
          <div className="md:col-span-7 flex flex-col md:flex-row gap-8 items-start relative z-10">
            <div className="flex-1">
              <h4 className="text-3xl font-bold mb-4 flex items-center gap-3">
                Websites
                <span className="w-2 h-2 rounded-full bg-olive"></span>
              </h4>
              <p className="text-text-muted leading-relaxed text-lg mb-6">
                Responsive websites and landing pages designed for humans. I
                focus on clean typography, logical structure, and interfaces
                that don't overwhelm the user.
              </p>
              <div className="text-sm font-mono text-accent">
                Design / Development / Launch
              </div>
            </div>

            {/* Visual Object */}
            <DraggableObject
              initialRotate={-2}
              className="relative w-48 h-40 bg-white rounded-none shadow-paper border border-border p-2 mt-4 md:mt-0 flex-shrink-0"
            >
              <div className="w-full h-3 border-b border-border/50 flex items-center gap-1 pb-1 mb-2">
                <div className="w-2 h-2 rounded-full bg-accent/50"></div>
                <div className="w-2 h-2 rounded-full bg-butter"></div>
                <div className="w-2 h-2 rounded-full bg-olive"></div>
              </div>
              <div className=" h-4 bg-border/30 rounded-none mb-2 w-3/4"></div>
              <div className="w-full h-16 bg-border/20 rounded-none mb-2"></div>
              <div className=" h-4 bg-border/20 rounded-none w-1/2"></div>
            </DraggableObject>
          </div>

          {/* Web Apps - Secondary Block */}
          <div className="md:col-span-5 relative z-10 md:pl-10 md:border-l border-border/50">
            <DraggableObject
              initialRotate={0}
              className="absolute -top-16 right-0 md:right-10 z-20"
            >
              <img
                src="/cat4.0.png"
                alt="cat"
                className="w-16 md:w-24 pointer-events-none"
              />
            </DraggableObject>
            <h4 className="text-2xl font-bold mb-4 flex items-center gap-2">
              Web Apps
              <span className="w-2 h-2 rounded-full bg-skyBlue"></span>
            </h4>
            <p className="text-text-muted leading-relaxed mb-8">
              React applications with APIs, dashboards, forms, authentication
              and real workflows.
            </p>

            {/* Visual Object */}
            <div className="relative w-full max-w-[240px] bg-bg-alt border border-border p-3 flex flex-col gap-2">
              <div className="flex gap-2">
                <div className="w-8 h-8 bg-border/50 flex-shrink-0"></div>
                <div className="flex-1 space-y-1">
                  <div className="w-full h-3 bg-border/50"></div>
                  <div className="w-2/3 h-3 bg-border/30"></div>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-8 h-8 bg-border/30 flex-shrink-0"></div>
                <div className="flex-1 space-y-1">
                  <div className="w-5/6 h-3 bg-border/40"></div>
                  <div className="w-1/2 h-3 bg-border/20"></div>
                </div>
              </div>
            </div>

            <DraggableObject initialRotate={8} className="absolute bottom-10 left-10 md:left-auto md:-right-10 z-20">
               <Sticker text="complex state" colorClass="bg-butter" />
            </DraggableObject>
          </div>

          {/* Frontend - Wide Horizontal Block */}
          <div className="md:col-span-12 mt-12 md:mt-16 bg-[#1A1A1A] text-white p-8 md:p-12 relative flex flex-col md:flex-row items-center gap-12 overflow-hidden shadow-paper border-none">
            {/* Subtle background element inside */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

            <div className="flex-1 relative z-10">
              <h4 className="text-2xl font-bold mb-4 flex items-center gap-2">
                Frontend Implementation
                <span className="w-2 h-2 rounded-full bg-dustyPink"></span>
              </h4>
              <p className="text-white/70 leading-relaxed max-w-2xl text-lg">
                Turning designs or rough requirements into clean, responsive
                interfaces. I focus on writing maintainable React code and
                semantic HTML.
              </p>
            </div>

            {/* Visual Object */}
            <DraggableObject
              initialRotate={-4}
              className="relative w-full md:w-64 bg-[#2A2A2A] shadow-lg p-4 text-xs font-mono text-white/80 border border-white/10 z-10 flex-shrink-0"
            >
              <div className="flex gap-2 mb-2">
                <div className="text-accent">export</div>
                <div className="text-dustyPink">default</div>
                <div className="text-butter">function</div>
              </div>
              <div className="pl-4 text-olive">{"return ("}</div>
              <div className="pl-8 text-skyBlue">{"<UI />"}</div>
              <div className="pl-4 text-olive">{");"}</div>
            </DraggableObject>
          </div>
        </div>
      </div>
    </section>
  );
}
