export const projects = [
  {
    id: "optimandi",
    title: "OptiMandi",
    description: "AI-powered agricultural market intelligence system",
    tags: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Gemini API",
    ],
    role: "Full-stack AI application",
    overview:
      "OptiMandi is a full-stack decision-support platform designed to turn unstructured agricultural mandi data into structured, actionable insights for market and procurement decisions. The system allows users to upload raw mandi data, processes the information, uses Google Gemini for AI-powered analysis, and presents the resulting market insights, demand-supply gaps and recommended actions through a dashboard.",
    features: [
      "User authentication",
      "Upload mandi data",
      "Parse and structure data",
      "AI analysis",
      "Demand-supply gap detection",
    ],
    live: "https://opti-mandi.vercel.app/",
    code: "https://github.com/being-shivalika/OptiMandi",
    image: "/optimandi.png",
  },
  {
    id: "mmdu-incentive-management",
    title: "MMDU Incentive Management System",
    description:
      "Real-world university incentive and research claim management system",
    tags: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    role: "Real-world workflow management system",
    overview:
      "A role-based university workflow system designed to digitize the submission, review, verification and processing of faculty and student incentive claims and research-related submissions. The system replaces fragmented manual workflows with a structured digital process where submissions move through the appropriate institutional review stages.",
    features: [
      "Role-based access",
      "Claim and publication submission",
      "Department review",
      "Finance processing",
    ],
    live: "#",
    code: "#",
    image: "/MMDU.png",
    caseStudy: {
      context:
        "What the existing university process looked like and why digitization was needed.",
      problem:
        "The operational problems caused by fragmented/manual submission and review workflows.",
      approach:
        "How the workflow was translated into a role-based application.",
      system: "Roles, permissions, dashboards and workflow states.",
      workflow:
        "Submission → Review → Verification → Approval → Finance → Completion",
      technicalImplementation: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Role-based routing",
        "Backend/API integration",
      ],
      learned:
        "Focus on translating real requirements into software, handling role-based workflows.",
      currentStatus: "The project is actively being refined.",
    },
    images: {
      heroImage: "/mmdu-hero.png",
    },
  },
  {
    id: "nasa-space-explorer",
    title: "NASA Space Explorer",
    description:
      "Interactive application to explore NASA's image and video library.",
    tags: ["React", "NASA APIs", "Tailwind CSS"],
    role: "Frontend Developer",
    overview:
      "A responsive web application built to interface with NASA's public APIs, allowing users to search, view, and save astronomical imagery and data.",
    live: "https://nasa-space-explorer-task1.vercel.app/",
    code: "https://github.com/being-shivalika/NASA-space-explorer-Task1",
    image: "/nasa.png",
  },
  {
    id: "skillsphere",
    title: "SkillSphere",
    description: "MERN freelance marketplace with full hiring workflow.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    role: "Full-stack MERN marketplace",
    overview:
      "SkillSphere is a full-stack freelance marketplace designed around the complete hiring workflow between clients and freelancers.",
    live: "https://skill-sphere-gules.vercel.app/",
    code: "https://github.com/being-shivalika/Nayoda",
    image: "/skillsphere.png",
  },
  {
    id: "creators-hub",
    title: "Creator's Hub",
    description: "Creator-focused application for organizing digital content.",
    tags: ["React", "Dashboard", "UI/UX"],
    role: "Frontend Developer",
    overview:
      "A creator-focused web application for organizing digital content and creator workflows, built with React and focused on structured dashboard interfaces, reusable components, responsive layouts, and practical content-management interactions. Shows ability to build practical product interfaces beyond landing pages and conventional dashboards.",
    live: "https://creators-hub-liart-seven.vercel.app/",
    code: "https://github.com/being-shivalika/Creators-hub",
    image: "/creatorshub.png",
  },
  {
    id: "brutalism",
    title: "Brutalism",
    description:
      "Experimental frontend project exploring brutalist web design.",
    tags: ["React", "CSS", "UI/UX"],
    role: "Frontend Developer",
    overview:
      "An experimental frontend project exploring brutalist web design through unconventional layouts, typography, asymmetry, spacing, visual hierarchy, and interaction. Shows frontend creativity and willingness to deliberately move away from conventional UI patterns while maintaining a usable interface.",
    live: "https://final-temp.vercel.app/",
    code: "https://github.com/being-shivalika/Brutalizm-p1",
    image: "/brutalizm.png",
  },
  {
    id: "municipal-dashboard",
    title: "Municipal Corporation Dashboard",
    description: "Dashboard application for municipal and administrative info.",
    tags: ["React", "Data Visualization", "Admin"],
    role: "Frontend Developer",
    overview:
      "A dashboard-oriented web application concept focused on presenting municipal and administrative information through structured navigation, data-heavy interfaces, reusable components, and clear information hierarchy. Shows ability to design interfaces for information-heavy operational systems rather than only consumer-facing websites.",
    live: "#",
    code: "https://github.com/being-shivalika",
    image: "/muncipal-dashboard.png",
  },
];

export const skills = {
  frontend: ["React", "JavaScript", "HTML", "CSS", "Tailwind"],
  backend: ["Node.js", "Express", "MongoDB"],
  tools: ["Git", "GitHub", "Vite", "Figma"],
};

export const contacts = [
  {
    label: "Email",
    value: "hello@shivalikamehra.dev",
    href: "mailto:hello@shivalikamehra.dev",
  },
  {
    label: "GitHub",
    value: "github.com/shivalikamehra",
    href: "https://github.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/shivalikamehra",
    href: "https://linkedin.com",
  },
  { label: "Resume", value: "Download PDF", href: "#" },
];
