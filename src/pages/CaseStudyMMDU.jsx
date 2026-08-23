import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, GitBranch, Layout, Server, Database, Shield } from "lucide-react";
import { projects } from "../data/portfolioData";
import { Tape } from "../components/Interactive";

export default function CaseStudyMMDU() {
  const project = projects.find(p => p.id === "mmdu-incentive-management");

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
        <p className="text-xl md:text-2xl text-text-muted max-w-3xl leading-relaxed">
          Simplifying complex multi-role institutional workflows through a unified, role-based incentive management platform.
        </p>
      </header>

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto px-6 mb-24">
        <div className="w-full aspect-[21/9] bg-white p-2 md:p-4 shadow-paper border border-border relative">
          <div className="w-full h-full bg-bg-alt border border-border/50 relative overflow-hidden">
             {project.image && (
               <img src={project.image} alt="System Dashboard" className="w-full h-full object-cover" />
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
            Context
          </div>
          <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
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
            Architecture
          </div>
          <h2 className="text-3xl font-bold mb-6">Role-Based Workflows</h2>
          <p className="text-lg text-text-muted mb-8 leading-relaxed">
            A key requirement was ensuring that different institutional levels had precise visibility and authority over specific stages of a claim.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {[
              { role: "Faculty", desc: "Submit claims, track status, view guidelines." },
              { role: "HOD / Principal", desc: "Department-level review and initial approval." },
              { role: "Director / RPC", desc: "Institutional review and research validation." },
              { role: "Accounts", desc: "Financial processing and final disbursement." }
            ].map((r, i) => (
              <div key={i} className="p-6 bg-white border border-border shadow-sm">
                <h4 className="font-bold text-lg mb-2">{r.role}</h4>
                <p className="text-sm text-text-muted">{r.desc}</p>
              </div>
            ))}
          </div>
          <p className="font-mono text-sm text-text bg-bg-alt p-4 border border-border/50">
            Workflow: {project.caseStudy.workflow}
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
                <h3 className="font-bold mb-2">Frontend</h3>
                <p className="text-sm text-text-muted">Built with React and Tailwind CSS for a clean, highly responsive dashboard interface.</p>
             </div>
             <div className="p-6 bg-bg-alt border border-border">
                <Server className="mb-4 text-skyBlue" size={24} />
                <h3 className="font-bold mb-2">Backend</h3>
                <p className="text-sm text-text-muted">Node.js and Express powering secure, role-based REST APIs.</p>
             </div>
             <div className="p-6 bg-bg-alt border border-border">
                <Shield className="mb-4 text-butter" size={24} />
                <h3 className="font-bold mb-2">Security</h3>
                <p className="text-sm text-text-muted">Strict JWT authentication and role-based route protection.</p>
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
        </section>

      </article>

    </main>
  );
}
