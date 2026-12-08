
import { useState, useEffect } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Code2,
  Cpu,
  Download,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import SectionHeading from "./components/SectionHeading";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const aboutPillars = [
  {
    number: "01",
    title: "Full-Stack Development",
    description:
      "Building responsive interfaces, APIs, authentication, and database-driven applications.",
    icon: Code2,
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    description:
      "Exploring resume analysis, NLP, machine learning, and AI-powered applications.",
    icon: Cpu,
  },
];

const heroPanelTechnologies = [
  "Python",
  "JavaScript",
  "React",
  "SvelteKit",
  "FastAPI",
  "PostgreSQL",
];

const coreStack = [
  "Full-Stack Development",
  "AI & Machine Learning",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme switching still works without browser storage.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.href.slice(1));

    const updateOnScroll = () => {
      setScrolled(window.scrollY > 16);

      const marker = Math.min(window.innerHeight * 0.32, 220);
      let currentSection = "home";
      let closestDistance = Infinity;

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;

        const rect = section.getBoundingClientRect();

        if (rect.top <= marker && rect.bottom > marker) {
          const distance = Math.abs(rect.top);

          if (distance < closestDistance) {
            closestDistance = distance;
            currentSection = id;
          }
        }
      });

      const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (atPageBottom) {
        currentSection = "contact";
      }

      setActiveSection(currentSection);
    };

    updateOnScroll();

    window.addEventListener("scroll", updateOnScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateOnScroll);

    return () => {
      window.removeEventListener("scroll", updateOnScroll);
      window.removeEventListener("resize", updateOnScroll);
    };
  }, []);

  const themeButtonClass =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text-soft)] transition duration-200 hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-light)] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]";

  const secondaryButtonClass =
    "inline-flex items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-xs font-medium text-[var(--color-text-soft)] transition duration-200 hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-light)] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]";

  const iconTileClass =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--color-accent)]/25 bg-[var(--color-accent)]/[0.09] text-[var(--color-accent)]";

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">

        {/* Navigation */}
        <header
          className={`sticky top-0 z-50 border-b border-[var(--color-border)] transition-all duration-300 ${
            scrolled || menuOpen
              ? "bg-[var(--color-background)]/90 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl"
              : "bg-[var(--color-background)]/85 backdrop-blur-md"
          }`}
        >
          <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">

            <a
              href="#home"
              onClick={() => {
                closeMenu();
                setActiveSection("home");
              }}
              className="font-display text-xl font-bold tracking-tight text-[var(--color-text)] transition-opacity hover:opacity-80 sm:text-2xl"
              aria-label="GSJ, back to home"
            >
              GSJ<span className="text-[var(--color-accent)]">.</span>
            </a>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-light)] p-1 md:flex"
            >
              {navigation.map((item) => {
                const isActive =
                  activeSection === item.href.slice(1);

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() =>
                      setActiveSection(item.href.slice(1))
                    }
                    aria-current={isActive ? "location" : undefined}
                    className={`relative isolate rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 hover:bg-[var(--color-accent)]/[0.10] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
                      isActive
                        ? "text-[var(--color-text)]"
                        : "text-[var(--color-text-secondary)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.12]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                className={themeButtonClass}
              >
                {theme === "dark" ? (
                  <Sun size={17} />
                ) : (
                  <Moon size={17} />
                )}
              </button>

              <a
                href="#contact"
                onClick={() => {
                  closeMenu();
                  setActiveSection("contact");
                }}
                className={`hidden sm:inline-flex ${secondaryButtonClass}`}
              >
                Let's talk
                <ArrowUpRight size={14} />
              </a>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                aria-label={
                  menuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
                className={`${themeButtonClass} rounded-xl md:hidden`}
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                aria-label="Mobile navigation"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{
                  duration: 0.22,
                  ease: "easeOut",
                }}
                className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-background)] md:hidden"
              >
                <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
                  {navigation.map((item) => {
                    const isActive =
                      activeSection === item.href.slice(1);

                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => {
                          setActiveSection(item.href.slice(1));
                          closeMenu();
                        }}
                        aria-current={isActive ? "location" : undefined}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? "border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.09] text-[var(--color-accent)] hover:bg-[var(--color-accent)]/[0.14]"
                            : "border-transparent text-[var(--color-text-soft)] hover:border-[var(--color-accent)]/25 hover:bg-[var(--color-accent)]/[0.08] hover:text-[var(--color-accent)]"
                        }`}
                      >
                        <span>{item.label}</span>

                        {isActive && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    );
                  })}

                  <a
                    href="#contact"
                    onClick={() => {
                      setActiveSection("contact");
                      closeMenu();
                    }}
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.10] px-4 py-3 text-sm font-medium text-[var(--color-accent)] sm:hidden"
                  >
                    Let's talk
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main className="relative overflow-x-clip">

          {/* HERO */}
          <section
            id="home"
            className="relative flex min-h-[calc(100svh-5rem)] scroll-mt-24 items-center py-10 sm:py-16 lg:py-20"
          >
            {/* Hero Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="hero-grid absolute inset-0 opacity-90" />
              <div className="hero-dots absolute inset-0 opacity-50" />

              <div className="absolute -top-44 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full bg-[var(--color-accent)]/[0.09] blur-[140px]" />

              <div className="absolute right-[-10%] top-1/4 h-[360px] w-[420px] rounded-full bg-[var(--color-accent)]/[0.035] blur-[130px]" />

              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
            </div>

            <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">

                {/* Hero Left */}
                <div className="min-w-0 lg:col-span-7">

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      ease: "easeOut",
                    }}
                    className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.08] px-4 py-1.5 backdrop-blur-sm"
                  >
                    <span
                      className="h-2 w-2 rounded-full bg-[var(--color-accent)]"
                      aria-hidden="true"
                    />

                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)] sm:text-xs">
                      Gracia Sharon Jopson
                    </span>
                  </motion.div>

                  <motion.h1
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.08 }}
                    className="mt-6 text-[2.15rem] font-bold leading-[1.08] tracking-[-0.04em] text-[var(--color-text)] sm:mt-7 sm:text-5xl lg:text-[3.35rem] xl:text-[4rem]"
                  >
                    Software developer
                    <br />
                    building{" "}
                    <span className="text-[var(--color-accent)]">
                      intelligent
                    </span>
                    <br />
                    digital experiences.
                  </motion.h1>

                  <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.16 }}
                    className="mt-5 max-w-xl text-base leading-7 text-[var(--color-text-secondary)] sm:mt-6 sm:text-lg sm:leading-8"
                  >
                    I build full-stack applications and AI-powered tools using
                    modern web technologies, Python, and machine learning to
                    solve practical problems.
                  </motion.p>

                  {/* Hero Buttons */}
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: 0.24 }}
                    className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
                  >
                    <a
                      href="#projects"
                      onClick={() => setActiveSection("projects")}
                      className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--color-accent)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(230,95,80,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] sm:text-[15px]"
                    >
                      <span>Explore My Work</span>
                      <ArrowDownRight
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                      />
                    </a>

                    <a
                      href="/Gracia_Resume.pdf"
                      download="Gracia_Resume.pdf"
                      className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-7 py-3.5 text-sm font-medium text-[var(--color-text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-light)] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] sm:text-[15px]"
                    >
                      <Download size={16} />
                      <span>Download Resume</span>
                    </a>
                  </motion.div>

                  {/* Core Focus */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      delay: 0.36,
                      duration: 0.5,
                    }}
                    className="mt-9 flex flex-wrap items-center gap-2 border-t border-[var(--color-border)] pt-5 sm:mt-11 sm:gap-2.5 sm:pt-6"
                  >
                    <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                      Core Focus
                    </span>

                    {coreStack.map((focus) => (
                      <span
                        key={focus}
                        className="rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.08] px-3 py-1 font-mono text-xs text-[var(--color-accent)]"
                      >
                        {focus}
                      </span>
                    ))}
                  </motion.div>
                </div>

                {/* Profile Overview */}
                <motion.aside
                  aria-label="Developer overview"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.2,
                    ease: "easeOut",
                  }}
                  className="min-w-0 lg:col-span-5"
                >
                  <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.10)] backdrop-blur-xl sm:p-6 lg:p-6">

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
                        Profile Overview
                      </span>

                      <span className="rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.09] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)]">
                        MCA · 2025–2027
                      </span>
                    </div>

                    {/* Education */}
                    <div className="mt-4 flex items-start gap-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-light)] p-3.5">
                      <div className={iconTileClass}>
                        <GraduationCap size={17} strokeWidth={1.7} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--color-text)]">
                          Master of Computer Applications
                        </p>

                        <p className="mt-0.5 text-xs leading-5 text-[var(--color-text-secondary)]">
                          CHRIST (Deemed to be University), Delhi NCR
                        </p>
                      </div>
                    </div>

                    {/* Focus Areas */}
                    <div className="mt-3 space-y-2.5">

                      <div className="flex items-start gap-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-light)] p-3.5">
                        <div className={iconTileClass}>
                          <Code2 size={17} strokeWidth={1.7} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[var(--color-text)]">
                            Full-Stack Development
                          </p>

                          <p className="mt-0.5 text-xs leading-5 text-[var(--color-text-secondary)]">
                            Web interfaces, REST APIs, authentication, and SQL
                            databases.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-light)] p-3.5">
                        <div className={iconTileClass}>
                          <Cpu size={17} strokeWidth={1.7} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[var(--color-text)]">
                            AI &amp; Machine Learning
                          </p>

                          <p className="mt-0.5 text-xs leading-5 text-[var(--color-text-secondary)]">
                            Python, NLP, TF-IDF similarity, and LLM API
                            integrations.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Core Technologies */}
                    <div className="mt-4 border-t border-[var(--color-border)] pt-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                        Core Technologies
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {heroPanelTechnologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-light)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-soft)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.aside>
              </div>
            </div>
          </section>

          {/* MAIN CONTENT */}
          <div className="relative overflow-hidden bg-[var(--color-background)]">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,112,94,0.035),transparent_55%)]"
            />

            <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

              {/* ABOUT */}
              <section
                id="about"
                className="scroll-mt-24 py-12 sm:py-16"
              >
                <SectionHeading
                  number="01"
                  label="ABOUT"
                  title="Turning ideas into"
                  highlight="software that solves real problems."
                />

                <div className="mt-8 max-w-3xl">
                  <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                  >
                    <p className="text-[15px] leading-7 text-[var(--color-text-soft)] sm:text-base sm:leading-8">
                      I'm Gracia Sharon Jopson, an MCA student and software
                      developer interested in building practical applications.
                      I work across frontend and backend development using
                      Python, JavaScript, React, SvelteKit, FastAPI, and SQL
                      databases.
                    </p>

                    <div className="mt-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                      {aboutPillars.map((pillar) => {
                        const Icon = pillar.icon;

                        return (
                          <div
                            key={pillar.number}
                            className="flex items-start gap-4 py-5"
                          >
                            <div className={iconTileClass}>
                              <Icon size={17} strokeWidth={1.7} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-3">
                                <h3 className="text-sm font-semibold text-[var(--color-text)] sm:text-[15px]">
                                  {pillar.title}
                                </h3>

                                <span className="font-mono text-[11px] text-[var(--color-accent)]">
                                  {pillar.number}
                                </span>
                              </div>

                              <p className="mt-1 text-sm leading-6 text-[var(--color-text-secondary)]">
                                {pillar.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                </div>
              </section>

              {/* PROJECTS */}
              <Projects />

              {/* SKILLS */}
              <Skills />

              {/* EXPERIENCE */}
              <Experience />

              {/* EDUCATION */}
              <Education />

              {/* CONTACT */}
              <section
                id="contact"
                className="scroll-mt-24 pb-16 pt-12 sm:pb-20 sm:pt-16"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-10 lg:p-14"
                >
                  {/* Contact Background */}
                  <div
                    aria-hidden="true"
                    className="section-blueprint pointer-events-none absolute inset-0 opacity-50"
                  />

                  <div
                    aria-hidden="true"
                    className="section-noise pointer-events-none absolute inset-0 opacity-[0.03]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[var(--color-accent)]/[0.08] blur-[90px]"
                  />

                  <div className="relative">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                      06 <span className="px-1 text-[var(--color-text-muted)]">/</span> CONTACT
                    </p>

                    <div className="mt-4 grid gap-8 md:grid-cols-12 md:items-end">
                      <div className="min-w-0 md:col-span-7">
                        <h2 className="max-w-2xl text-3xl font-bold leading-[1.12] tracking-tight text-[var(--color-text)] sm:text-4xl lg:text-[2.75rem]">
                          Let's build something{" "}
                          <span className="text-[var(--color-accent)]">
                            meaningful.
                          </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--color-text-secondary)] sm:mt-5 sm:text-base">
                          Have a project idea, an opportunity, or just want to
                          connect? I'd be happy to hear from you.
                        </p>
                      </div>

                      <div className="flex min-w-0 flex-col gap-3.5 md:col-span-5 md:items-end">
                        <a
                          href="https://mail.google.com/mail/?view=cm&fs=1&to=graciasharon310%40gmail.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[var(--color-accent)] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] sm:w-fit sm:text-[15px]"
                        >
                          <Mail size={16} />
                          <span>Email me</span>
                          <ArrowUpRight
                            size={16}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </a>

                        <p className="text-xs text-[var(--color-text-muted)] sm:text-sm md:text-right">
                          Open to connecting about software development and
                          technology.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </section>
            </div>

            {/* FOOTER */}
            <div className="relative border-t border-[var(--color-border)] bg-[var(--color-surface-light)]">
              <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 py-8 text-xs text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:px-8 lg:px-10">
                <span>
                  © {new Date().getFullYear()} Gracia Sharon Jopson
                </span>

                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href="https://github.com/TechGracia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={13} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/gracia-sharon-jopson/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} />
                  </a>

                  <a
                    href="#home"
                    onClick={() => setActiveSection("home")}
                    className="inline-flex items-center gap-1 text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)]"
                  >
                    <span>Back to top</span>
                    <ArrowUp size={13} />
                  </a>
                </div>
              </footer>
            </div>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
