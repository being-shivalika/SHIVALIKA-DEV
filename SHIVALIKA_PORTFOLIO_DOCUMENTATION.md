# Shivalika's Developer Portfolio
## Full Implementation & Architecture Documentation

---

## 1. Project Overview

This project is a React-based personal developer portfolio designed to feel like a **"creative digital workspace / scrapbook"**. It intentionally avoids standard SaaS, startup, or Awwwards agency aesthetics, opting instead for a highly personal, slightly imperfect, physical-desk vibe.

**Core Principles:**
- **Asymmetrical & Imperfect:** Layouts are deliberately slightly rotated or misaligned using Framer Motion to mimic physical objects tossed on a desk.
- **Content-Driven:** Emphasizes readable typography and clear project descriptions over heavy parallax or 3D visual noise.
- **Interactive, Not Overwhelming:** Employs targeted drag physics (`framer-motion`) on specific small objects (stickers, notes, tape) to create moments of delight.
- **Componentized Extensibility:** Uses a centralized data array (`portfolioData.js`) to drive the dynamic generation of UI cards.

---

## 2. Tech Stack & Tools

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS
- **Animation & Physics:** Framer Motion (`framer-motion`)
- **Icons:** Lucide React (`lucide-react`)
- **Typography:** Google Fonts (`Plus Jakarta Sans` for primary editorial text, `DM Mono` for technical labels)

---

## 3. Design System & Theming

The portfolio uses a restrained, warm, and slightly desaturated "Pinterest-like" palette configured directly in `tailwind.config.js`.

### Color Palette
- **Canvas/Background:** `bg` (`#FCFBF7` - warm white)
- **Primary Text:** `text` (`#191919` - charcoal)
- **Objects & Stickers:**
  - `butter`: `#F4D96B` (yellow sticky notes, sparkles)
  - `olive`: `#A8B878` (technical frames, code notes)
  - `skyBlue`: `#A9D8E8` (labels, fragments)
  - `dustyPink`: `#E8B7C4` (annotations, highlights)
  - `accent`: `#D94A4A` (restrained coral/red for critical links and brutalist elements)

### Custom Shadows
Physical depth is achieved via specific Tailwind shadow extensions:
- `shadow-subtle`: Very light hovering depth
- `shadow-sticker`: Sharp, tight shadow for small decals
- `shadow-paper`: Broad, soft shadow for large photograph representations and project cards

---

## 4. File Structure

```text
src/
├── components/
│   ├── Interactive.jsx   # Shared Framer Motion physics components (DraggableObject, Sticker, Note, Tape)
│   ├── Navbar.jsx        # Navigation system
│   ├── Hero.jsx          # Asymmetrical introduction layout
│   ├── Services.jsx      # Asymmetrical bento/editorial layout for "What I Build"
│   ├── Projects.jsx      # Hybrid layout: Case studies + Horizontal Pinned Scroll
│   ├── About.jsx         # Notebook-style personal introduction
│   ├── Skills.jsx        # Interactive floating skill cluster
│   └── Contact.jsx       # Physical paper-strip email CTA
├── data/
│   └── portfolioData.js  # Centralized project, skill, and contact data
├── App.jsx               # Main application orchestration
├── index.css             # Tailwind imports and base styles
└── main.jsx              # React DOM mounting
```

---

## 5. Core Implementations

### 5.1. The Interactive Scrapbook System (`Interactive.jsx`)
To maintain the "physical desk" feeling, a suite of reusable decorative components was built using `framer-motion`'s `drag` physics. 
- **`<DraggableObject />`**: A wrapper that accepts `initialRotate` and uses `dragConstraints={{ left: -20, right: 20, top: -20, bottom: 20 }}` to allow users to slightly nudge items.
- **`<Tape />`**: A simple CSS-styled semi-transparent block used to pin down photos and project cards.
- **`<Sticker />` & `<Note />`**: Micro-UI components styled as physical office supplies.

### 5.2. Asymmetrical "What I Build" Bento (`Services.jsx`)
Instead of a standard 3-card grid, the layout uses unequal column spans (`col-span-7`, `col-span-5`, and full-width horizontal) to establish a natural editorial rhythm.

### 5.3. The Hybrid Projects Engine (`Projects.jsx`)
The selected work section combines two advanced layout paradigms:
1. **Bespoke Case Studies:** The first two projects (`OptiMandi` and `MMDU Incentive Management`) map to hardcoded, highly specific visual layouts (a dark structural frame and an angled olive block).
2. **Horizontal Pinned Scroll:** Remaining projects populate a deck. Using `useScroll` and `useTransform`, a `400vh` sticky section maps vertical scrolling into a horizontal `x` translation. The math dynamically calculates the container width based on the number of items (`vw`), ensuring the carousel slides exactly to the end across both mobile and desktop constraints.

### 5.4. Data Management (`portfolioData.js`)
Project records act as a database. Adding a new object to the `projects` array automatically renders it into the UI. The third object onwards automatically flows into the horizontal pinned scroll deck.

```javascript
// Example Data Structure
{
  id: "optimandi",
  title: "OptiMandi",
  description: "AI-powered agricultural market intelligence system",
  tags: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Google Gemini API"],
  role: "Full-stack AI application",
  overview: "...",
  features: ["...", "..."],
  live: "https://opti-mandi.vercel.app/",
  code: "https://github.com/being-shivalika/OptiMandi",
  image: "/placeholders/optimandi.png" // Hooked to UI
}
```

---

## 6. Deployment & Future Expansion

- **Deployment:** The project builds into standard static assets via `npm run build` and can be deployed to Vercel, Netlify, or GitHub Pages.
- **Adding Case Study Pages:** The `portfolioData.js` file already contains detailed internal fields for `MMDU Incentive Management System` (e.g., `caseStudy.problem`, `caseStudy.workflow`). This lays the architectural foundation for a future dedicated `/case-study/:id` React Router implementation without requiring a data rewrite.
