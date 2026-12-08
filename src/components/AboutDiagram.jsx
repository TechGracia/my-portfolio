
import { motion } from "framer-motion";

const nodes = [
  {
    id: "01",
    domain: "FRONTEND",
    title: "User Interfaces",
    stack: "React · SvelteKit · Tailwind CSS",
  },
  {
    id: "02",
    domain: "BACKEND",
    title: "APIs & Authentication",
    stack: "FastAPI · REST APIs · JWT · OAuth",
  },
  {
    id: "03",
    domain: "DATABASES",
    title: "Data Persistence",
    stack: "PostgreSQL · SQLAlchemy · MySQL",
  },
  {
    id: "04",
    domain: "AI / ML",
    title: "Intelligent Features",
    stack: "Python · NLP · TF-IDF · LLM APIs",
  },
];

export default function AboutDiagram() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="rounded-2xl border border-white/[0.08] bg-[#0d0d13]/80 p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300/90">
          Technical Overview
        </span>
        <span className="font-mono text-[10px] text-zinc-500">
          MY STACK
        </span>
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {nodes.map((node) => (
          <div
            key={node.id}
            className="min-w-0 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition-colors duration-200 hover:border-violet-400/25"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-violet-300/80">
                {node.domain}
              </span>
              <span className="font-mono text-[10px] text-zinc-600">
                {node.id}
              </span>
            </div>

            <h3 className="mt-2.5 text-sm font-semibold text-zinc-100">
              {node.title}
            </h3>

            <p className="mt-1.5 text-[11px] leading-5 text-zinc-400">
              {node.stack}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
