import { Note, DraggableObject, Sticker } from "./Interactive";

export default function About() {
  const processSteps = [
    {
      num: "01",
      title: "Understand",
      desc: "Understand what the website or application actually needs to accomplish.",
    },
    {
      num: "02",
      title: "Build",
      desc: "Build the interface and functionality using the appropriate React/backend architecture.",
    },
    {
      num: "03",
      title: "Test",
      desc: "Test responsive behavior, fix edge cases and polish the interaction details.",
    },
    {
      num: "04",
      title: "Refine",
      desc: "Deploy the project and provide a clean, maintainable codebase.",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 md:py-32 bg-bg border-t border-border relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-32 relative z-10">
        {/* ABOUT ME - Notebook style */}
        <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-start relative">
          <DraggableObject
            initialRotate={0}
            className="absolute -top-12 right-10 md:right-16 z-20"
          >
            <img
              src="/cat2.0.png"
              alt="cat"
              className="w-24 md:w-32 pointer-events-none"
            />
          </DraggableObject>
          <div className="w-full md:w-5/12 relative">
            <div className="relative w-full max-w-[300px] mx-auto md:mx-0">
              {/* Notebook paper background */}
              <div className="w-full aspect-[3/4] bg-[#FFFdf8] shadow-paper border border-border/80 rounded-sm relative p-4 flex flex-col">
                {/* Notebook binding holes */}
                <div className="absolute left-3 top-0 bottom-0 w-4 flex flex-col justify-evenly">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="w-3 h-3 rounded-full bg-bg shadow-inner border border-border/40"
                    ></div>
                  ))}
                </div>

                <div className="ml-8 mt-4 relative flex-1 border border-border/40 bg-bg overflow-hidden">
                  <img
                    src="cat.png"
                    alt="Shivalika Mehra"
                    className="w-full h-full object-cover filter contrast-[1.02]"
                  />
                </div>
                <div className="ml-8 mt-3 text-center">
                  <span className="font-hand text-xl text-text-muted rotate-[-3deg] inline-block">
                    that's me
                  </span>
                </div>
              </div>

              <DraggableObject
                initialRotate={12}
                className="absolute -bottom-6 -right-6 z-20 hidden md:block"
              >
                <Sticker text="early-career dev" colorClass="bg-butter" />
              </DraggableObject>
            </div>
          </div>

          <div className="w-full md:w-7/12 flex flex-col gap-6 pt-4">
            <h2 className="text-sm font-mono text-text-muted uppercase tracking-widest mb-2">
              03 // About Me
            </h2>
            <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-8">
              I'm a CSE student who likes turning messy ideas into things people
              can actually click.
            </h3>

            <div className="space-y-6 text-text text-lg leading-relaxed font-medium">
              <p>
                What started as curiosity about websites grew into a drive to
                build them properly. Right now, my focus is almost entirely on{" "}
                <span className="underline decoration-dustyPink decoration-4">
                  React and modern frontend
                </span>{" "}
                architecture, though I'm spending more time exploring backend
                systems to understand the full picture.
              </p>
              <p>
                I really enjoy the craft of building practical software. I don't
                pretend to be a senior architect, but I care a lot about
                building interfaces that feel intuitive, load fast, and are easy
                to maintain.
              </p>
              <p>
                I'm currently improving through real projects—figuring out
                better state management, testing out new libraries, and learning
                how to make the web feel a little more human.
              </p>
            </div>
          </div>
        </div>

        {/* HOW I WORK */}
        <div className="relative">
          <div className="mb-16 md:text-center flex flex-col items-start md:items-center">
            <h2 className="text-sm font-mono text-text-muted uppercase tracking-widest mb-2">
              04 // How I Work
            </h2>
            <h3 className="text-3xl font-extrabold tracking-tight">
              The process is pretty simple.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={step.num} className="relative group">
                <div className="bg-white p-6 rounded-sm shadow-paper border border-border h-full relative z-10 transition-transform duration-300 group-hover:-translate-y-2">
                  <div className="text-xs font-mono font-bold text-accent mb-4">
                    {step.num}
                  </div>
                  <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                {/* Hand-drawn style connector (visible on desktop) */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-border/50 z-0"></div>
                )}
              </div>
            ))}
          </div>

          <DraggableObject
            initialRotate={-5}
            className="absolute -bottom-16 right-10 md:right-32 z-20"
          >
            <Note
              rotate={-5}
              className="w-32 p-3 text-center bg-skyBlue/20 border-skyBlue"
            >
              <span className="font-hand text-lg text-text">
                Keep it simple
              </span>
            </Note>
          </DraggableObject>
        </div>
      </div>
    </section>
  );
}
