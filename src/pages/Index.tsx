import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Mail, Phone, MapPin, Briefcase, GraduationCap,
  Code2, Languages, Star, ChevronDown, Cpu, Palette
} from "lucide-react";
import profilePhoto from "@/assets/tawfeeq.jpg";

/* ─── Fade-in-up wrapper ─── */
const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

/* ─── Section heading ─── */
const SectionHeading = ({ icon, title }: { icon: React.ReactNode; title: string }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="w-9 h-9 rounded-xl glass-accent flex items-center justify-center shrink-0">
      <span style={{ color: "hsl(var(--accent))" }}>{icon}</span>
    </div>
    <h2
      className="text-xl font-bold tracking-tight"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      {title}
    </h2>
    <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, hsla(38,45%,59%,0.4), transparent)" }} />
  </div>
);

/* ─── Skill pill ─── */
const Pill = ({ label }: { label: string }) => (
  <span className="px-3 py-1 rounded-full text-xs font-medium glass"
    style={{ color: "hsl(var(--foreground))" }}>
    {label}
  </span>
);

/* ─── Language dots ─── */
const LangDots = ({ filled }: { filled: number }) => (
  <div className="flex gap-1.5">
    {[1, 2, 3, 4, 5].map((d) => (
      <span
        key={d}
        className="w-2 h-2 rounded-full transition-all duration-300"
        style={{
          background: d <= filled
            ? "hsl(var(--accent))"
            : "hsla(210, 40%, 100%, 0.12)",
          boxShadow: d <= filled ? "0 0 6px hsl(var(--accent))" : "none",
        }}
      />
    ))}
  </div>
);

/* ─── Experience card ─── */
const ExpCard = ({
  title, date, points, delay,
}: {
  title: string; date: string; points: string[]; delay: number;
}) => (
  <Reveal delay={delay}>
    <div className="relative pl-8">
      {/* dot */}
      <span
        className="absolute left-0 top-1.5 w-3 h-3 rounded-full border-2 z-10"
        style={{
          borderColor: "hsl(var(--accent))",
          background: "hsl(var(--background))",
          boxShadow: "0 0 10px hsl(var(--accent))",
        }}
      />
      {/* vertical line */}
      <div className="absolute left-[5px] top-5 bottom-0 w-px timeline-line" />

      <div className="glass rounded-2xl p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h3 className="font-semibold text-base">{title}</h3>
          <span
            className="text-xs px-2 py-0.5 rounded-full glass-accent font-medium"
            style={{ color: "hsl(var(--accent))" }}
          >
            {date}
          </span>
        </div>
        <ul className="space-y-1.5">
          {points.map((p, i) => (
            <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
              <span className="mt-[7px] w-1 h-1 rounded-full shrink-0" style={{ background: "hsl(var(--accent))" }} />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Reveal>
);

/* ══════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════ */
export default function Index() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div className="relative min-h-screen bg-background">

      {/* ── Background orbs ── */}
      <div className="orb w-[600px] h-[600px] top-[-100px] left-[-200px]"
        style={{ background: "hsl(38 45% 59%)" }} />
      <div className="orb w-[500px] h-[500px] top-[40%] right-[-150px]"
        style={{ background: "hsl(25 33% 30%)" }} />
      <div className="orb w-[400px] h-[400px] bottom-[10%] left-[10%]"
        style={{ background: "hsl(38 45% 59%)" }} />

      {/* ══════ HERO ══════ */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-4xl w-full mx-auto"
        >
          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-8"
          >
            <span
              className="glass-accent px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{ color: "hsl(var(--accent))" }}
            >
              ✦ Available for Work
            </span>
          </motion.div>

          {/* Photo + Name row */}
          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="shrink-0"
            >
              <div
                className="relative w-52 h-52 md:w-64 md:h-64 rounded-3xl overflow-hidden"
                style={{
                  boxShadow: "0 0 0 1px hsla(38,45%,59%,0.3), 0 30px 80px hsla(38,45%,59%,0.2)",
                }}
              >
                <img
                  src={profilePhoto}
                  alt="Tawfeeq Al Qawasmi"
                  className="w-full h-full object-cover "
                />
                {/* glass sheen */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(135deg, hsla(210,40%,100%,0.08) 0%, transparent 60%)",
                  }}
                />
              </div>
            </motion.div>

            {/* Name & title */}
            <div className="text-center md:text-left">
              <motion.h1
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl md:text-7xl font-black leading-[1.05] mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Tawfeeq
                <br />
                <span style={{
                  background: "linear-gradient(135deg, hsl(38,45%,59%), hsl(25,33%,30%))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>
                  Al Qawasmi
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="text-lg font-light mb-6"
                style={{ color: "hsl(var(--muted-foreground))" }}
              >
                Graphic Designer & Software Engineering Student
              </motion.p>

              {/* Contact chips */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="flex flex-wrap justify-center md:justify-start gap-2"
              >
                {[
                  { icon: <MapPin size={12} />, label: "Amman, Jordan" },
                  { icon: <Phone size={12} />, label: "0775419031" },
                  { icon: <Mail size={12} />, label: "tawfeeq4work@gmail.com" },
                ].map(({ icon, label }) => (
                  <span
                    key={label}
                    className="glass flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs"
                    style={{ color: "hsl(var(--muted-foreground))" }}
                  >
                    <span style={{ color: "hsl(var(--accent))" }}>{icon}</span>
                    {label}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={22} style={{ color: "hsl(var(--muted-foreground))" }} />
        </motion.div>
      </section>

      {/* ══════ CONTENT ══════ */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-24 space-y-24">

        {/* ── Objective ── */}
        <Reveal>
          <SectionHeading icon={<Star size={16} />} title="Career Objective" />
          <div className="glass-strong rounded-3xl p-8">
            <p className="text-base leading-relaxed" style={{ color: "hsl(var(--muted-foreground))" }}>
              A{" "}
              <span className="font-semibold" style={{ color: "hsl(var(--foreground))" }}>Graphic Designer</span>{" "}
              and{" "}
              <span className="font-semibold" style={{ color: "hsl(var(--foreground))" }}>Software Engineering student</span>{" "}
              at PSUT with{" "}
              <span className="font-semibold" style={{ color: "hsl(var(--accent))" }}>5 years of freelance experience</span>{" "}
              and solid programming expertise in JavaScript, C, and Python. Specializing in{" "}
              <span className="font-semibold" style={{ color: "hsl(var(--accent))" }}>Vibe Engineering</span>,
              delivering high-quality and scalable solutions. Seeking a creative team to contribute design, development, and technical support capabilities.
            </p>
          </div>
        </Reveal>

        {/* ── Skills ── */}
        <Reveal>
          <SectionHeading icon={<Code2 size={16} />} title="Skills" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: <Palette size={15} />,
                label: "Design",
                skills: ["Adobe Photoshop", "Illustrator", "After Effects"],
              },
              {
                icon: <Code2 size={15} />,
                label: "Programming",
                skills: ["JavaScript", "C", "Python"],
              },
              {
                icon: <Cpu size={15} />,
                label: "Artificial Intelligence",
                skills: ["AI-driven solutions", "Practical experience"],
              },
              {
                icon: <Star size={15} />,
                label: "Technical & Soft",
                skills: ["PC Troubleshooting", "HTML / CSS", "Communication", "Teamwork"],
              },
            ].map(({ icon, label, skills }, i) => (
              <Reveal key={label} delay={i * 0.08}>
                <div className="glass rounded-2xl p-5 h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ color: "hsl(var(--accent))" }}>{icon}</span>
                    <span className="text-sm font-semibold">{label}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s) => <Pill key={s} label={s} />)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ── Experience ── */}
        <div>
          <Reveal>
            <SectionHeading icon={<Briefcase size={16} />} title="Work Experience" />
          </Reveal>
          <div className="space-y-6">
            <ExpCard
              delay={0}
              title="Technical Support & Maintenance"
              date="04/2020 – Present"
              points={[
                "Installed operating systems and maintained laptops and PCs.",
                "Optimized settings for games and software performance.",
                "Resolved software/hardware issues for end-users.",
              ]}
            />
            <ExpCard
              delay={0.1}
              title="Freelance Graphic Designer"
              date="02/2019 – Present"
              points={[
                "Designed logos and brand identities for online stores and social media.",
                "Proficient with Photoshop, Illustrator, and After Effects.",
                "Created user interfaces, promotional posters, and motion graphics.",
                "Delivered high-quality projects on time.",
              ]}
            />
            <ExpCard
              delay={0.2}
              title="Freelance Contributor — Vibe Engineering"
              date="Ongoing"
              points={[
                "Active contribution to large-scale projects specializing in Vibe Engineering.",
                "Delivering scalable solutions across diverse tech stacks.",
              ]}
            />
          </div>
        </div>

        {/* ── Education ── */}
        <Reveal>
          <SectionHeading icon={<GraduationCap size={16} />} title="Education" />
          <div className="space-y-4">
            {[
              { degree: "Software Engineering Student", school: "Princess Sumaya University for Technology (PSUT)" },
              { degree: "High School Graduate", school: "Loulout Tareq Schools — Amman" },
            ].map(({ degree, school }, i) => (
              <Reveal key={school} delay={i * 0.1}>
                <div className="glass rounded-2xl p-5 flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl glass-accent flex items-center justify-center shrink-0"
                  >
                    <GraduationCap size={18} style={{ color: "hsl(var(--accent))" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{degree}</p>
                    <p className="text-xs mt-0.5" style={{ color: "hsl(var(--muted-foreground))" }}>{school}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* ── Languages ── */}
        <Reveal>
          <SectionHeading icon={<Languages size={16} />} title="Languages" />
          <div className="glass-strong rounded-3xl p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { lang: "Arabic", level: "Excellent", dots: 5 },
              { lang: "English", level: "Very Good", dots: 4 },
            ].map(({ lang, level, dots }) => (
              <div key={lang} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">{lang}</p>
                  <p className="text-xs mt-0.5" style={{ color: "hsl(var(--muted-foreground))" }}>{level}</p>
                </div>
                <LangDots filled={dots} />
              </div>
            ))}
          </div>
        </Reveal>

        {/* ── Notes ── */}
        <Reveal>
          <SectionHeading icon={<Star size={16} />} title="Notes" />
          <div className="glass rounded-2xl p-6">
            <ul className="space-y-3">
              {[
                "Open to any job title based on team needs.",
                "Immediately available for work.",
                "Portfolio available upon request.",
              ].map((note) => (
                <li key={note} className="flex items-center gap-3 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: "hsl(var(--accent))", boxShadow: "0 0 6px hsl(var(--accent))" }}
                  />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

      </div>

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-border py-8 text-center text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
        <p>Tawfeeq Al Qawasmi · tawfeeq4work@gmail.com · 0775419031 · Amman, Jordan</p>
      </footer>
    </div>
  );
}
