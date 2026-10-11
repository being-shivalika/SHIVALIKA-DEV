import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, GitBranch, Layout, Server, Database, Shield } from "lucide-react";
import { projects } from "../data/portfolioData";
import { Tape } from "../components/Interactive";

export default function CaseStudyMMDU() {
  const project = projects.find(p => p.id === "sketch");

  return (
    <main className="bg-bg text-text min-h-screen pt-24 pb-32">
      
      {/* Header */}
      <header className="max-w-4xl mx-auto px-6 mb-16">
        <Link to="/#case-studies" className="inline-flex items-center gap-2 text-text-muted hover:text-text font-medium mb-12 transition-colors">
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-border/30 text-xs font-mono font-medium rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          {project.title}
        </h1>
        <p className="text-xl md:text-2xl text-text-muted max-w-3xl leading-relaxed mb-8">
          An editorial website concept exploring expressive typography, asymmetric compositions, and photography-led storytelling to create a distinctive digital experience for a restaurant.
        </p>

        {project?.live && (
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-text text-white font-semibold rounded-full hover:bg-olive transition-colors shadow-sm"
            >
              Visit Live Website <ExternalLink size={16} />
            </a>
          </div>
        )}
      </header>

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto px-6 mb-24">
        <div className="w-full aspect-[21/9] bg-white p-2 md:p-4 shadow-paper border border-border relative">
          <div className="w-full h-full bg-bg-alt border border-border/50 relative overflow-hidden">
             {project.image && (
               <a
                 href={project.live}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="block w-full h-full group"
                 title="Open live website"
               >
                 <img
                   src={project.image}
                   alt={project.title}
                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                 />
               </a>
             )}
          </div>
          <Tape rotate={-3} className="top-4 left-1/4" />
          <Tape rotate={2} className="bottom-4 right-1/4" />
        </div>
      </div>

      {/* Content */}
      <article className="max-w-3xl mx-auto px-6 space-y-24">
        
        {/* Context & Problem */}
        <section>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-olive/10 text-olive rounded-full text-xs font-mono font-bold mb-6 uppercase tracking-wider">
            Overview
          </div>
          <h2 className="text-3xl font-bold mb-6">The Concept</h2>
          <div className="prose prose-lg text-text-muted">
            <p className="mb-6">{project.caseStudy.context}</p>
            <p className="p-6 bg-border/20 border-l-4 border-olive italic">
              "{project.caseStudy.problem}"
            </p>
          </div>
        </section>

        {/* Roles & Workflow */}
        <section>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-skyBlue/20 text-skyBlue rounded-full text-xs font-mono font-bold mb-6 uppercase tracking-wider">
            Design
          </div>
          <h2 className="text-3xl font-bold mb-6">Key Implementations</h2>
          <p className="text-lg text-text-muted mb-8 leading-relaxed">
            The project translates an existing restaurant identity into a digital experience with a focus on visual storytelling and responsive presentation.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              { role: "Homepage", desc: "The restaurant homepage" },
              { role: "Photography", desc: "Photography-led sections" },
              { role: "Gallery", desc: "Curated gallery" },
              { role: "Information", desc: "Relevant restaurant information" }
            ].map((r, i) => (
              <div key={i} className="p-6 bg-white border border-border shadow-sm">
                <h4 className="font-bold text-lg mb-2">{r.role}</h4>
                <p className="text-sm text-text-muted">{r.desc}</p>
              </div>
            ))}
          </div>
          <p className="font-mono text-sm text-text bg-bg-alt p-4 border border-border/50">
            Flow: {project.caseStudy.workflow}
          </p>
        </section>

        {/* The Solution */}
        <section>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-butter/40 text-text rounded-full text-xs font-mono font-bold mb-6 uppercase tracking-wider">
            Execution
          </div>
          <h2 className="text-3xl font-bold mb-6">The Solution</h2>
          <div className="prose prose-lg text-text-muted mb-12">
            <p>{project.caseStudy.approach}</p>
            <p>{project.caseStudy.system}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="p-6 bg-bg-alt border border-border">
                <Layout className="mb-4 text-olive" size={24} />
                <h3 className="font-bold mb-2">Typography</h3>
                <p className="text-sm text-text-muted">Expressive serif typography</p>
             </div>
             <div className="p-6 bg-bg-alt border border-border">
                <Server className="mb-4 text-skyBlue" size={24} />
                <h3 className="font-bold mb-2">Layout</h3>
                <p className="text-sm text-text-muted">Restrained editorial layout and asymmetric image compositions.</p>
             </div>
             <div className="p-6 bg-bg-alt border border-border">
                <Shield className="mb-4 text-butter" size={24} />
                <h3 className="font-bold mb-2">Visuals</h3>
                <p className="text-sm text-text-muted">Warm neutral surfaces prioritizing photography.</p>
             </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="border-t border-border pt-16">
          <h2 className="text-3xl font-bold mb-6">Outcomes & Learnings</h2>
          <div className="prose prose-lg text-text-muted mb-8">
            <p>{project.caseStudy.learned}</p>
            <p>{project.caseStudy.currentStatus}</p>
          </div>

          {project?.live && (
            <div className="mt-8">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-text text-white font-semibold rounded-full hover:bg-olive transition-colors shadow-sm"
              >
                Visit Live Website <ExternalLink size={16} />
              </a>
            </div>
          )}
        </section>

      </article>

    </main>
  );
}
