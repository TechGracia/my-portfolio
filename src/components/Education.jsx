
import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";

const education = [
  {
    years: "2022 – 2025",
    status: "Completed",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "St. John's College",
    location: "Agra",
    duration: "September 2022 – May 2025",
    detail: "CGPA: 7.51",
  },
  {
    years: "2025 – 2027",
    status: "In Progress",
    degree: "Master of Computer Applications (MCA)",
    institution: "CHRIST (Deemed to be University)",
    location: "Delhi NCR",
    duration: "July 2025 – May 2027",
    detail: "Expected graduation: May 2027",
  },
];

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-12 sm:py-16">
      <SectionHeading
        number="05"
        label="EDUCATION"
        title="My academic"
        highlight="journey."
        description="The academic foundation supporting my software engineering and AI work."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {education.map((item, index) => (
          <motion.article
            key={item.degree}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className="flex min-w-0 flex-col rounded-2xl border border-[var(--color-accent)]/35 bg-[var(--color-surface)] p-5 shadow-[0_8px_24px_rgba(230,95,80,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/60 hover:shadow-[0_12px_32px_rgba(230,95,80,0.12)] sm:p-6"
          >
            {/* Duration and status */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-sm tracking-wide text-[var(--color-accent)]">
                {item.years}
              </span>

              <span
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                  item.status === "In Progress"
                    ? "border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.09] text-[var(--color-accent)]"
                    : "border-[var(--color-border)] bg-[var(--color-surface-light)] text-[var(--color-text-secondary)]"
                }`}
              >
                {item.status}
              </span>
            </div>

            {/* Degree and institution */}
            <div className="mt-6 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-accent)]/25 bg-[var(--color-accent)]/[0.09] text-[var(--color-accent)]">
                <GraduationCap size={19} strokeWidth={1.7} />
              </div>

              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-[var(--color-text)] sm:text-xl">
                  {item.degree}
                </h3>

                <p className="mt-2 text-sm font-medium leading-6 text-[var(--color-accent)]">
                  {item.institution}
                </p>
              </div>
            </div>

            {/* Location and academic details */}
            <div className="mt-auto border-t border-[var(--color-border)] pt-5">
              <div className="flex items-start gap-2 text-xs leading-6 text-[var(--color-text-secondary)] sm:text-[13px]">
                <MapPin
                  size={14}
                  className="mt-1 shrink-0 text-[var(--color-text-muted)]"
                />

                <span>
                  {item.location}
                  <span className="px-2 text-[var(--color-text-muted)]">
                    ·
                  </span>
                  {item.duration}
                </span>
              </div>

              <p className="mt-3 font-mono text-xs font-medium text-[var(--color-text)]">
                {item.detail}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
