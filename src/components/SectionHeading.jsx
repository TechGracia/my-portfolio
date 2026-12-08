
import { motion } from "framer-motion";

export default function SectionHeading({
  number,
  label,
  title,
  highlight,
  description,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:mb-12 md:flex-row md:items-end md:gap-8"
    >
      <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)] sm:text-xs">
          {number}
          <span className="px-2 text-[var(--color-text-muted)]">/</span>
          {label}
        </p>

        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold leading-[1.15] tracking-tight text-[var(--color-text)] sm:text-4xl lg:text-[2.65rem]">
          {title}{" "}
          {highlight && (
            <span className="section-heading-highlight">
              {highlight}
            </span>
          )}
        </h2>
      </div>

      {description && (
        <p className="max-w-md text-sm leading-7 text-[var(--color-text-secondary)] sm:text-[15px]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
