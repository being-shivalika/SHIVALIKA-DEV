import { motion } from 'framer-motion';

export function DraggableObject({ children, className, style, initialRotate = 0, initialX = 0, initialY = 0 }) {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
      dragElastic={0.2}
      whileDrag={{ scale: 1.05, cursor: "grabbing" }}
      whileHover={{ scale: 1.02 }}
      initial={{ rotate: initialRotate, x: initialX, y: initialY }}
      className={`absolute cursor-grab ${className}`}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function Sticker({ text, colorClass = "bg-butter", rotate = -3 }) {
  return (
    <DraggableObject initialRotate={rotate} className={`px-4 py-2 text-sm font-bold shadow-sticker rounded-sm ${colorClass} text-text border border-text/5`}>
      {text}
    </DraggableObject>
  );
}

export function Note({ children, rotate = 2, className = "" }) {
  return (
    <DraggableObject initialRotate={rotate} className={`p-4 bg-white shadow-paper rounded-sm border border-border w-48 ${className}`}>
      {children}
    </DraggableObject>
  );
}

export function Photo({ src, alt, rotate = 0, className = "" }) {
  return (
    <DraggableObject initialRotate={rotate} className={`bg-white p-2 shadow-paper border border-border ${className}`}>
      <div className="overflow-hidden border border-border/50 bg-bg-alt">
        <img src={src} alt={alt} className="w-full h-full object-cover pointer-events-none" />
      </div>
    </DraggableObject>
  );
}

export function Tape({ rotate = 0, className = "" }) {
  return (
    <div 
      className={`absolute w-12 h-4 bg-white/40 backdrop-blur-md shadow-sm border border-white/50 z-20 ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    />
  );
}
