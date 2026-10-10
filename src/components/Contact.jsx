import { motion } from "framer-motion";
import { DraggableObject, Tape } from "./Interactive";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-32 bg-bg relative overflow-hidden"
    >
      {/* Decorative background tape */}
      <Tape rotate={-10} className="top-10 right-20 w-24 opacity-50" />
      <Tape rotate={45} className="bottom-20 left-10 w-16 opacity-50" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <div className="mb-16">
          <h2 className="text-sm font-mono text-text-muted mb-4 uppercase tracking-widest">
            07 // Next Steps
          </h2>

          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6"
          >
            Have a slightly messy idea?
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto"
          >
            Send it over. It doesn't need to be a perfect brief. We can figure
            out what it needs.
          </motion.p>
        </div>

        {/* Primary Email interaction as a physical paper strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring" }}
          className="relative mb-20 w-full max-w-2xl"
        >
          <a
            href="mailto:shivalika271@gmail.com"
            className="block w-full bg-butter py-8 md:py-12 px-6 shadow-paper border border-border group hover:-translate-y-1 transition-transform"
          >
            <span className="block font-mono text-sm uppercase tracking-wider mb-2 opacity-60">
              Primary Contact
            </span>
            <span className="text-2xl md:text-4xl font-bold break-all group-hover:text-accent transition-colors">
              shivalika271@gmail.com{" "}
              <span className="inline-block transform group-hover:translate-x-2 transition-transform">
                →
              </span>
            </span>
          </a>
          <DraggableObject
            initialRotate={12}
            className="absolute -bottom-6 left-10 md:left-auto md:-right-4 z-20"
          >
            <div className="bg-white px-3 py-1 text-xs font-bold border border-border shadow-sticker">
              say hi!
            </div>
          </DraggableObject>
          <DraggableObject
            initialRotate={0}
            className="absolute -top-16 left-6 md:-left-8 z-20"
          >
            <img
              src="/cat5.png"
              alt="cat"
              className="w-20 md:w-28 pointer-events-none"
            />
          </DraggableObject>
        </motion.div>

        {/* Simple text links for socials */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-24">

          <a
            href="/Shivalika_Mehra_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-bold hover:text-accent transition-colors flex items-center gap-1"
          >
            Resume{" "}
            <span className="font-mono text-sm font-normal text-text-muted">
              ↗
            </span>
          </a>
          <a
            href="https://github.com/being-shivalika"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-bold hover:text-accent transition-colors flex items-center gap-1"
          >
            GitHub{" "}
            <span className="font-mono text-sm font-normal text-text-muted">
              ↗
            </span>
          </a>
          <a
            href="https://www.linkedin.com/in/shivalika-mehra/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-bold hover:text-accent transition-colors flex items-center gap-1"
          >
            LinkedIn{" "}
            <span className="font-mono text-sm font-normal text-text-muted">
              ↗
            </span>
          </a>
        </div>

        {/* Footer */}
        <footer className="w-full border-t border-border pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-text-muted">
          <p>© {new Date().getFullYear()} Shivalika Mehra.</p>
          <div>
            <a
              href="#hero"
              className="hover:text-text transition-colors underline decoration-border underline-offset-4"
            >
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
