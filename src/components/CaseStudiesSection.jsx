import { Link } from "react-router-dom";
import { projects } from "../data/portfolioData";
import { ArrowRight, FileText } from "lucide-react";
import { DraggableObject, Sticker, Tape } from "./Interactive";

export default function CaseStudiesSection() {
  const mmduProject = projects.find(
    (p) => p.id === "mmdu-incentive-management",
  );

  return (
    <div className="py-20 md:py-32 bg-bg border-y border-border/50">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-border/30 rounded-full text-xs font-mono font-medium text-text-muted mb-6">
            <span className="w-2 h-2 rounded-full bg-olive animate-pulse"></span>
            Deep Dives
          </div>
        </div>

        {/* Featured Case Study Card */}
        <Link
          to="/case-studies/mmdu"
          className="group block relative w-full border border-border bg-white shadow-paper hover:shadow-lg transition-all duration-500 overflow-hidden"
        >
          {/* Subtle hover gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-olive/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="flex flex-col lg:flex-row">
            {/* Left Content */}
            <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-between relative z-10">
              <div>
                <div className="flex items-center gap-2 mb-4 text-olive">
                  <FileText size={18} />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest">
                    Featured Case Study
                  </span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-olive transition-colors">
                  {mmduProject.title}
                </h3>

                <p className="text-text-muted mb-8 leading-relaxed">
                  A role-based workflow system designed to digitize the
                  submission, review, verification and processing of university
                  incentive claims and research-related submissions.
                </p>

                <ul className="space-y-3 mb-12">
                  {[
                    "University incentive management platform",
                    "Role-based workflow for Faculty, HOD, Principal, Director, Accounts & Admin",
                    "Claim and publication submission workflows",
                    "Department-level review and approval processes",
                  ].map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-text"
                    >
                      <span className="text-olive font-bold mt-0.5">?</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="inline-flex items-center gap-2 px-6 py-4 bg-text text-white font-semibold rounded-full group-hover:bg-olive transition-colors self-start">
                Read Case Study{" "}
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </div>
            </div>

            {/* Right Image/Visual */}
            <div className="w-full lg:w-1/2 bg-bg-alt border-l border-border/50 relative min-h-[300px] lg:min-h-full flex items-center justify-center p-8 overflow-hidden">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 2px 2px, black 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              ></div>

              <div className="relative w-full max-w-md aspect-[4/3] bg-white p-2 shadow-paper border border-border group-hover:scale-[1.02] transition-transform duration-700 ease-out z-10">
                <div className="w-full h-full bg-border/20 border border-border/50 relative overflow-hidden">
                  {mmduProject.image && (
                    <img
                      src={mmduProject.image}
                      alt={mmduProject.title}
                      className="w-full h-full object-cover absolute inset-0 z-10"
                    />
                  )}
                </div>
              </div>

              <Tape rotate={-12} className="top-12 right-12 z-20" />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
