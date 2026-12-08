
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Globe,
  Server,
  Wrench,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const categories = [
  {
    number: "01",
    title: "Programming Languages",
    description: "Languages for problem-solving and application development.",
    icon: Code2,
    skills: ["Python", "JavaScript", "Java", "C", "C++", "SQL", "PHP"],
  },
  {
    number: "02",
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Globe,
    skills: ["React", "Svelte", "SvelteKit", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "Backend Development",
    description: "Developing APIs, authentication, and server-side logic.",
    icon: Server,
    skills: [
      "FastAPI",
      "REST APIs",
      "SQLAlchemy",
      "JWT Authentication",
      "Google OAuth",
    ],
  },
  {
    number: "04",
    title: "Databases",
    description: "Working with relational and document-based data storage.",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "SQLite", "MongoDB"],
  },
  {
    number: "05",
    title: "AI, Machine Learning & Data",
    description:
      "Building data-driven applications and exploring machine learning.",
    icon: BrainCircuit,
    skills: [
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "NLP",
      "TF-IDF",
      "Cosine Similarity",
      "Prompt Engineering",
      "LLM APIs",
    ],
  },
  {
    number: "06",
    title: "Tools & Platforms",
    description: "Tools for development, version control, and containers.",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Docker",
      "Docker Compose",
      "Vite",
      "AWS (EC2, S3, IAM)",
    ],
  },
];

const appliedSkills = new Set([
  "Python",
  "JavaScript",
  "React",
  "SvelteKit",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "FastAPI",
  "SQLAlchemy",
  "JWT Authentication",
  "PostgreSQL",
  "MySQL",
  "Pandas",
  "Scikit-learn",
  "Streamlit",
  "TF-IDF",
  "Cosine Similarity",
  "NLP",
  "LLM APIs",
  "Docker",
  "PHP",
]);

function SkillTag({ skill }) {
  const isApplied = appliedSkills.has(skill);

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
        isApplied
          ? "border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.09] text-[var(--color-accent)]"
          : "border-[var(--color-border)] bg-[var(--color-surface-light)] text-[var(--color-text-soft)]"
      }`}
    >
      {skill}
    </span>
  );
}

function SkillCard({ category, index }) {
  const Icon = category.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
      className="min-w-0 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40 hover:shadow-[0_12px_32px_rgba(230,95,80,0.07)] sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-accent)]/25 bg-[var(--color-accent)]/[0.09] text-[var(--color-accent)]">
          <Icon size={19} strokeWidth={1.7} />
        </div>

        <span className="font-mono text-[11px] tracking-wider text-[var(--color-text-muted)]">
          {category.number}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-[var(--color-text)]">
        {category.title}
      </h3>

      <p className="mt-1.5 min-h-10 text-sm leading-6 text-[var(--color-text-secondary)]">
        {category.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--color-border)] pt-4">
        {category.skills.map((skill) => (
          <SkillTag key={skill} skill={skill} />
        ))}
      </div>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-12 sm:py-16">
      <SectionHeading
        number="03"
        label="SKILLS"
        title="Tools I use to"
        highlight="build things."
        description="The technologies and tools behind my projects, coursework, and hands-on development."
      />

      <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <SkillCard
            key={category.number}
            category={category}
            index={index}
          />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mt-7 text-sm text-[var(--color-text-secondary)]"
      >
        <span className="font-medium text-[var(--color-text)]">
          Always learning, always building.
        </span>{" "}
        Exploring better ways to engineer useful software.
      </motion.p>
    </section>
  );
}
