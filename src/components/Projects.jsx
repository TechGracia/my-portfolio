
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  NotebookPen,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    number: "01",
    title: "InterviewIQ",
    category: "GENERATIVE AI · FULL STACK",
    description:
      "A career preparation platform combining resume analysis, personalized interview questions, answer evaluation, interview readiness, and job matching in one application.",
    technologies: [
      "React",
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "JWT",
      "Gemini API",
    ],
    icon: BrainCircuit,
    image: "/projects/interviewiq.svg",
    imageAlt: "AI interview analysis and readiness scoring interface",
    githubUrl:
      "https://github.com/TechGracia/AI-Powered-Interview-Preparation-Platform",
  },
  {
    number: "02",
    title: "AI Resume Analyzer",
    category: "MACHINE LEARNING",
    description:
      "Analyzes resumes against job descriptions using TF-IDF similarity, skill extraction, and match scoring to highlight relevant skills and areas for improvement.",
    technologies: [
      "Python",
      "Streamlit",
      "Scikit-learn",
      "Pandas",
      "TF-IDF",
      "Cosine Similarity",
    ],
    icon: Code2,
    image: "/projects/resume-analyzer.svg",
    imageAlt: "Resume parsing and similarity scoring visualization",
    githubUrl:
      "https://github.com/TechGracia/Smart-ATS-Resume-Analyzer",
  },
  {
    number: "03",
    title: "Notes PWA",
    category: "WEB APPLICATION",
    description:
      "A note-taking application with user authentication, persistent storage, and Progressive Web App functionality for a convenient note-taking experience.",
    technologies: [
      "SvelteKit",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "JWT",
      "Docker",
    ],
    icon: NotebookPen,
    image: "/projects/notes-pwa.svg",
    imageAlt: "Digital notes and offline synchronization interface",
    githubUrl: "https://github.com/TechGracia/Notes-Pwa",
  },
  {
    number: "04",
    title: "Placement Management System",
    category: "FULL STACK · PLACEMENT TECH",
    description:
      "A placement management application designed to organize student profiles, placement opportunities, eligibility requirements, and recruitment activities.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    icon: BriefcaseBusiness,
    image: "/projects/placement-system.svg",
    imageAlt: "Student placement and recruitment tracking interface",
    githubUrl: "https://github.com/TechGracia/Placement-Portal",
  },
];

function ProjectCard({ project, index }) {
  const Icon = project.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#E65F50]/50 hover:shadow-[0_14px_40px_rgba(230,95,80,0.09)] sm:p-5 dark:hover:border-[#FF705E]/40 dark:hover:shadow-[0_14px_40px_rgba(255,112,94,0.08)]"
    >
      {/* Project image */}
      <div className="relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-light)] p-2">
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#101113]">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
          />

          <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FF705E]/30 bg-[#101113]/90 text-[#FF8979] backdrop-blur-md">
              <Icon size={17} strokeWidth={1.7} />
            </span>

            <span className="rounded-full border border-white/15 bg-[#101113]/90 px-2.5 py-1 font-mono text-[10px] text-[#F5F3EF] backdrop-blur-md">
              {project.number}
            </span>
          </div>
        </div>
      </div>

      {/* Project information */}
      <div className="flex flex-1 flex-col px-1 pt-5">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
          {project.category}
        </p>

        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--color-text)] transition-colors group-hover:text-[var(--color-accent)]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {project.description}
        </p>

        {/* Technology tags */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5 border-t border-[var(--color-border)] pt-4">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-light)] px-2.5 py-1 font-mono text-[10px] text-[var(--color-text-soft)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <span
                  className="h-1 w-1 rounded-full bg-[var(--color-accent)]"
                  aria-hidden="true"
                />
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* GitHub button */}
        <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-4">
          <span className="text-sm font-medium text-[var(--color-text-soft)] transition-colors group-hover:text-[var(--color-accent)]">
            View source on GitHub
          </span>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-[#101113] shadow-lg shadow-[#FF705E]/10 transition-all duration-300 hover:scale-110 hover:rotate-45 hover:bg-[var(--color-accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
          >
            <ArrowUpRight size={21} strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-12 sm:py-16">
      <SectionHeading
        number="02"
        label="PROJECTS"
        title="Ideas turned into"
        highlight="real projects."
        description="What I have actually built across full-stack development, machine learning, and practical software engineering."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
          />
        ))}
      </div>

      <p className="mt-8 font-mono text-[11px] tracking-wide text-[var(--color-text-muted)]">
        Technologies highlighted above connect directly to the core ecosystem below.
      </p>
    </section>
  );
}
