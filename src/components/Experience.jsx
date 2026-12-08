
import { motion } from "framer-motion";
import { BriefcaseBusiness, CalendarDays } from "lucide-react";
import SectionHeading from "./SectionHeading";

const highlights = [
  "Developed and enhanced web application features using Svelte across TaskFlow, Speed Test, and a Notes Progressive Web App.",
  "Implemented Google OAuth for user sign-in.",
  "Built and tested Speed Test functionality and worked on application testing, debugging, and bug fixes.",
  "Created Dockerfile and Docker Compose configurations to containerize application components and maintain a consistent development environment.",
];

const experienceTags = [
  "Svelte",
  "Google OAuth",
  "Docker",
  "Docker Compose",
  "Testing & Debugging",
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-12 sm:py-16">
      <SectionHeading
        number="04"
        label="EXPERIENCE"
        title="Where I've"
        highlight="worked."
        description="Professional experience applying web development, authentication, debugging, and containerization."
      />

      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="grid gap-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-all duration-300 hover:border-[var(--color-accent)]/40 hover:shadow-[0_12px_32px_rgba(230,95,80,0.06)] sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-8"
      >
        <div className="min-w-0 lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.09] px-3 py-1 font-mono text-xs text-[var(--color-accent)]">
            <CalendarDays size={13} />
            May 2026 – September 2026
          </div>

          <div className="mt-5 flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-accent)]/25 bg-[var(--color-accent)]/[0.09] text-[var(--color-accent)]">
              <BriefcaseBusiness size={19} strokeWidth={1.7} />
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold tracking-tight text-[var(--color-text)] sm:text-2xl">
                Web Developer Intern
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--color-accent)] sm:text-base">
                Softek Solutions
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {experienceTags.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-light)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-soft)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7 lg:border-l lg:border-[var(--color-border)] lg:pl-9">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Key Contributions
          </p>

          <ol className="mt-3 divide-y divide-[var(--color-border)]">
            {highlights.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-3 py-3.5 text-sm leading-7 text-[var(--color-text-secondary)] sm:text-[15px]"
              >
                <span className="mt-1 font-mono text-[11px] text-[var(--color-accent)]">
                  0{index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </motion.article>
    </section>
  );
}
