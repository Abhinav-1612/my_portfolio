import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import {
  FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaDownload, FaExternalLinkAlt, FaTrophy, FaCode, FaBrain,
  FaDatabase, FaServer, FaTools, FaChartLine,
} from "react-icons/fa";
import {
  SiPython, SiCplusplus, SiMysql, SiMongodb, SiPostgresql, SiPytorch,
  SiTensorflow, SiScikitlearn, SiFastapi, SiLangchain, SiHuggingface,
  SiDocker, SiGit, SiNvidia, SiLeetcode,
} from "react-icons/si";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

const ROLES = [
  "AI Engineer",
  "Data Scientist",
  "Machine Learning Engineer",
  "Deep Learning Enthusiast",
  "Agentic AI Developer",
  "Backend Developer",
];

function useTypewriter(words: string[], speed = 80, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const current = words[i % words.length];
    if (!del && text === current) {
      const t = setTimeout(() => setDel(true), pause);
      return () => clearTimeout(t);
    }
    if (del && text === "") {
      setDel(false);
      setI((v) => v + 1);
      return;
    }
    const t = setTimeout(() => {
      setText((prev) => (del ? prev.slice(0, -1) : current.slice(0, prev.length + 1)));
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);
  return text;
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.floor(p * to));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Section({ id, children, className = "" }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative scroll-mt-24 px-6 md:px-10 py-24 md:py-32 max-w-7xl mx-auto ${className}`}>
      {children}
    </section>
  );
}

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-14 max-w-2xl"
    >
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-neon-cyan">
        <span className="h-px w-8 bg-gradient-brand" />
        {eyebrow}
      </div>
      <h2 className="mt-4 text-4xl md:text-5xl font-semibold">
        {title.split(" ").map((w, i) =>
          i === title.split(" ").length - 1 ? (
            <span key={i} className="text-gradient"> {w}</span>
          ) : (
            <span key={i}>{i === 0 ? "" : " "}{w}</span>
          ),
        )}
      </h2>
      {sub && <p className="mt-4 text-muted-foreground leading-relaxed">{sub}</p>}
    </motion.div>
  );
}

function GlowCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`group relative rounded-2xl glass p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-glow ${className}`}>
      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: "linear-gradient(120deg, color-mix(in oklab, var(--color-neon-cyan) 12%, transparent), transparent 40%, color-mix(in oklab, var(--color-neon-purple) 12%, transparent))" }} />
      <div className="relative">{children}</div>
    </div>
  );
}

function Index() {
  const typed = useTypewriter(ROLES);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });
  const [active, setActive] = useState("home");
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Scroll progress */}
      <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-brand" />

      {/* Mouse glow */}
      <div
        className="pointer-events-none fixed z-0 h-[600px] w-[600px] rounded-full opacity-40 blur-3xl transition-transform duration-200"
        style={{
          left: mouse.x - 300,
          top: mouse.y - 300,
          background: "radial-gradient(circle, color-mix(in oklab, var(--color-neon-blue) 40%, transparent), transparent 60%)",
        }}
      />

      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-neon-purple/25 blur-[120px] floaty" />
        <div className="absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-neon-blue/25 blur-[120px] floaty" style={{ animationDelay: "-4s" }} />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-neon-cyan/20 blur-[120px] floaty" style={{ animationDelay: "-2s" }} />
      </div>

      <Nav active={active} />

      <main className="relative z-10">
        <Hero typed={typed} />
        <About />
        <Education />
        <Skills />
        <Services />
        <Projects />
        <Achievements />
        <Certifications />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-4 left-1/2 z-40 w-[min(1100px,calc(100%-2rem))] -translate-x-1/2">
      <div className="glass rounded-full px-4 md:px-6 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-display font-semibold">
          <span className="inline-block h-6 w-6 rounded-md bg-gradient-brand shadow-glow" />
          <span>Abhinav<span className="text-neon-cyan">.</span></span>
        </a>
        <nav className="hidden md:flex items-center gap-1 text-sm">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}
              className={`px-3 py-1.5 rounded-full transition-colors ${active === n.id ? "bg-white/10 text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-90">
          Hire Me
        </a>
        <button className="md:hidden text-foreground" onClick={() => setOpen((o) => !o)} aria-label="menu">
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
          </div>
        </button>
      </div>
      {open && (
        <div className="md:hidden mt-2 glass rounded-2xl p-3 flex flex-col text-sm">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-white/5">{n.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero({ typed }: { typed: string }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 md:px-10 pt-32 pb-20 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 items-center w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_var(--color-neon-cyan)]" />
            Available for internships & full-time
          </div>
          <h1 className="mt-6 text-5xl md:text-7xl font-semibold leading-[1.05]">
            Hi, I'm <span className="text-gradient">Abhinav Singh</span>
          </h1>
          <div className="mt-4 text-xl md:text-2xl font-display text-muted-foreground">
            I'm a <span className="text-foreground caret">{typed}</span>
          </div>
          <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
            Final-year B.Tech student at IIIT Nagpur passionate about AI, Machine Learning, Deep Learning,
            Agentic AI, Data Science, and Backend Development. I build intelligent systems that solve
            real-world problems with modern ML, LLMs, and scalable backend technologies and CI/CD pipelines
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://drive.google.com/file/d/1sPlmAwhF03B-LoQ3RmJUOSxEcghcft49/view?usp=sharing" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-90 transition">
              <FaDownload /> Download Resume
            </a>
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-medium hover:bg-white/10 transition">
              View Projects
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium hover:bg-white/5 transition">
              Contact Me
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4 text-muted-foreground">
            <a href="https://github.com/Abhinav-1612" target="_blank" rel="noreferrer" className="hover:text-foreground transition"><FaGithub size={20} /></a>
            <a href="https://www.linkedin.com/in/abhinav-singh-abhinav-singh/" target="_blank" rel="noreferrer" className="hover:text-foreground transition"><FaLinkedin size={20} /></a>
            <a href="mailto:abhinavishu0311@gmail.com" className="hover:text-foreground transition"><FaEnvelope size={20} /></a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto aspect-square w-[280px] md:w-[380px]">
          <div className="absolute inset-0 rounded-full bg-gradient-brand blur-2xl opacity-60 animate-pulse" />
          <div className="absolute inset-2 rounded-full bg-gradient-brand p-[2px]">
            <div className="h-full w-full rounded-full bg-card flex items-center justify-center overflow-hidden">
              <div className="text-8xl font-display font-bold text-gradient">AS</div>
            </div>
          </div>
          {/* Orbiting dots */}
          <div className="absolute inset-0 animate-[spin_16s_linear_infinite]">
            <span className="absolute left-1/2 -top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-neon-cyan shadow-[0_0_20px_var(--color-neon-cyan)]" />
          </div>
          <div className="absolute inset-0 animate-[spin_22s_linear_infinite_reverse]">
            <span className="absolute -left-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-neon-purple shadow-[0_0_20px_var(--color-neon-purple)]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const stats = [
    { label: "AI Projects", value: 5 },
    { label: "Hackathons Won", value: 2 },
    { label: "Certifications", value: 8 },
    { label: "Technologies", value: 25 },
    { label: "GitHub Commits", value: 208 },
  ];
  return (
    <Section id="about">
      <SectionTitle eyebrow="About Me" title="Building intelligent systems that matter"
        sub="Final-year B.Tech student at IIIT Nagpur (Data Science, expected 2027). I love designing agentic AI systems, cracking DSA problems, and shipping scalable FastAPI backends. My goal: become an AI Engineer working on cutting-edge products." />
      <div className="grid md:grid-cols-2 gap-8">
        <GlowCard>
          <h3 className="text-2xl font-semibold mb-3">Who I am</h3>
          <ul className="space-y-3 text-muted-foreground">
            {[
              "Final Year B.Tech at IIIT Nagpur — Data Science",
              "Passionate about AI, ML, Deep Learning & LLMs",
              "Builder of Agentic AI systems using LangGraph",
              "DSA problem solver — thinks in patterns",
              "Loves scalable backend architecture with FastAPI",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gradient-brand" /> {t}
              </li>
            ))}
          </ul>
        </GlowCard>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <GlowCard key={s.label} className="text-center">
              <div className="text-4xl font-display font-semibold text-gradient">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </GlowCard>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education">
      <SectionTitle eyebrow="Education" title="Academic Timeline" />
      <div className="relative pl-8 border-l border-white/10">
        <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-gradient-brand shadow-glow" />
        <GlowCard>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold">Indian Institute of Information Technology Nagpur</h3>
            <span className="text-sm text-neon-cyan">Expected 2027</span>
          </div>
          <p className="text-muted-foreground">Bachelor of Technology — CSE (Data Science)</p>
          <div className="mt-5 grid sm:grid-cols-2 gap-3 text-sm">
            {[
              "🥈 1st Runner-Up — IIM Indore Hackathon",
              "🥈 2nd Runner-Up — IIT Mandi Hackathon",
              "🎓 NVIDIA Deep Learning Certification",
              "🎓 Udemy complete data science ML/DL/NLP Certifications",
            ].map((t) => (
              <div key={t} className="rounded-lg bg-white/5 px-3 py-2">{t}</div>
            ))}
          </div>
        </GlowCard>
      </div>
    </Section>
  );
}

const SKILLS: { group: string; icon: React.ReactNode; items: { name: string; Icon?: React.ComponentType<{ className?: string }> }[] }[] = [
  { group: "Programming", icon: <FaCode />, items: [{ name: "Python", Icon: SiPython }, { name: "C++", Icon: SiCplusplus }, { name: "SQL", Icon: SiMysql }] },
  { group: "Artificial Intelligence", icon: <FaBrain />, items: [
    { name: "Machine Learning" }, { name: "Deep Learning" }, { name: "NLP" },
    { name: "Computer Vision" }, { name: "LLMs" }, { name: "RAG" }, { name: "Agentic AI" },
  ] },
  { group: "Frameworks & Libraries", icon: <FaTools />, items: [
    { name: "PyTorch", Icon: SiPytorch }, { name: "TensorFlow", Icon: SiTensorflow },
    { name: "Scikit-learn", Icon: SiScikitlearn }, { name: "FastAPI", Icon: SiFastapi },
    { name: "LangChain", Icon: SiLangchain }, { name: "LangGraph" }, { name: "Hugging Face", Icon: SiHuggingface },
  ] },
  { group: "Backend", icon: <FaServer />, items: [{ name: "FastAPI", Icon: SiFastapi }, { name: "REST APIs" }, { name: "JWT Auth" }] },
  { group: "Databases", icon: <FaDatabase />, items: [{ name: "MySQL", Icon: SiMysql }, { name: "MongoDB", Icon: SiMongodb }, { name: "PostgreSQL", Icon: SiPostgresql }] },
  { group: "DevOps", icon: <FaTools />, items: [{ name: "Git", Icon: SiGit }, { name: "Docker", Icon: SiDocker }, { name: "CI/CD" }] },
  { group: "Other", icon: <FaChartLine />, items: [{ name: "DSA" }, { name: "Data Analysis" }, { name: "Power BI" }] },
];

function Skills() {
  return (
    <Section id="skills">
      <SectionTitle eyebrow="Skills" title="My Technical Arsenal" sub="A curated stack across AI, backend, and MLOps." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILLS.map((s) => (
          <GlowCard key={s.group}>
            <div className="flex items-center gap-3">
              <div className="grid place-items-center h-10 w-10 rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
                {s.icon}
              </div>
              <h3 className="text-lg font-semibold">{s.group}</h3>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {s.items.map((it) => (
                <span key={it.name}
                  className="group/skill inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:border-neon-blue/40 hover:shadow-[0_0_15px_-3px_var(--color-neon-blue)] transition">
                  {it.Icon && <it.Icon className="h-3.5 w-3.5" />}
                  {it.name}
                </span>
              ))}
            </div>
          </GlowCard>
        ))}
      </div>
    </Section>
  );
}

const SERVICES = [
  { title: "RAG Chatbots", desc: "Document-aware conversational systems using Retrieval-Augmented Generation." },
  { title: "AI & Machine Learning Solutions", desc: "Predictive models, recommenders, classification and regression pipelines." },
  { title: "LLM & Agentic AI Systems", desc: "Autonomous agents with LangGraph, LangChain, tools, memory & workflows." },
  { title: "Data Science", desc: "Preprocessing, visualization, feature engineering, modeling, and analytics." },
  { title: "Backend Development", desc: "Scalable REST APIs with FastAPI, auth, databases, production architecture." },
  { title: "MLOps", desc: "Deployment, Dockerization, CI/CD, inference optimization, production ML." },
  { title: "AI Automation", desc: "Automations powered by LLMs, APIs, and intelligent workflows." },
];

function Services() {
  return (
    <Section id="services">
      <SectionTitle eyebrow="Services" title="What I can build for you" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((s, i) => (
          <GlowCard key={s.title}>
            <div className="text-sm font-mono text-neon-cyan">0{i + 1}</div>
            <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </GlowCard>
        ))}
      </div>
    </Section>
  );
}

const PROJECTS: { title: string; desc: string; features: string[]; stack: string[]; demo?: string; featured?: boolean; repo?: string }[] = [
  {
    title: "ClinicFlow — Clinic Appointment Scheduler",
    desc: "A full-stack clinic operations platform for front-desk teams and doctors. It supports secure role-based workflows for appointments, provider availability, visit notes, alerts, and operational reporting.",
    features: ["Role-based access control", "JWT authentication", "6-state appointment lifecycle", "Immutable audit trail", "Recurring slot generation"],
    stack: ["FastAPI", "React", "PostgreSQL", "SQLModel", "JWT"],
    repo: "https://github.com/Abhinav-1612/BUSY_clinic-scheduler",
    demo: "https://busy-clinic-scheduler.vercel.app/",
  },
  {
    title: "NexAI — Multi-Task AI Assistant",
    desc: "A multi-agent assistant orchestrated with LangGraph and FastAPI. A LLaMA-based router directs requests to specialist tools for web search, finance, weather, arXiv research, PDF question-answering, and agriculture data.",
    features: ["LangGraph agent routing", "PDF RAG with Pinecone", "Live web and finance tools", "Weather and arXiv search", "Agriculture price lookup"],
    stack: ["Python", "FastAPI", "React", "LangGraph", "Pinecone"],
    featured: true,
    repo: "https://github.com/Abhinav-1612/Mutlitask_chatbot",
    demo: "https://mutlitask-chatbot.vercel.app/",
  },
  {
    title: "PDF Research Paper Analyzer",
    desc: "An Agentic RAG platform for asking evidence-grounded questions over research papers and complex PDFs, combining document-aware ingestion, hybrid retrieval, reranking, and a self-correcting LangGraph workflow.",
    features: ["Parent-child document chunking", "OCR fallback for scanned PDFs", "Dense + BM25 hybrid search", "Reciprocal Rank Fusion", "Cross-encoder reranking"],
    stack: ["Python", "LangGraph", "FastAPI", "ChromaDB", "React"],
    repo: "https://github.com/Abhinav-1612/PDF-Researchpaper_analyser_GENAI_APP",
    demo: "https://pdf-researchpaperanalysergenaiapp.streamlit.app/",
  },
  {
    title: "NeuroAI — Alzheimer’s MRI Classification",
    desc: "A research-focused MRI classification platform using a dual-branch EfficientNet-B0 and Swin-Tiny architecture with cross-attention fusion. The project reports 99.84% test accuracy and includes Grad-CAM explainability; it is not a substitute for clinical diagnosis.",
    features: ["4-stage MRI classification", "EfficientNet-B0 + Swin-Tiny", "Cross-attention feature fusion", "Conditional W-GAN balancing", "Grad-CAM heatmaps"],
    stack: ["PyTorch", "Streamlit", "OpenCV", "Swin Transformer", "W-GAN"],
    repo: "https://github.com/Abhinav-1612/Alzheimer_disease_prediction_brain_MRI_scans_usingDL",
    demo: "https://alzheimerdiseasepredictionbrainmriscansusingdl-djoxn8a7varuvqh.streamlit.app/",
  },
  {
    title: "Resume Terminal — Autonomous AI Resume Tailor",
    desc: "A multi-agent career assistant that reads job descriptions from URLs or PDFs, retrieves and reranks relevant GitHub projects, tailors a LaTeX resume, and provides a live mock-interview terminal.",
    features: ["JD URL and PDF ingestion", "GitHub project retrieval with Qdrant", "Cross-encoder reranking", "LaTeX resume generation", "WebSocket mock interviews"],
    stack: ["Python", "FastAPI", "LangGraph", "Qdrant", "Gemini + Groq"],
    repo: "https://github.com/Abhinav-1612/AI-autonomous-resume-tailor-cum-interview-prep-guide",
    demo: "https://huggingface.co/spaces/abhinavsingh16/resume-terminal",
  },
];
function Projects() {
  return (
    <Section id="projects">
      <SectionTitle eyebrow="Projects" title="Featured Work" sub="A selection of end-to-end products across agentic AI, full-stack engineering, document intelligence, and medical imaging." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((p) => (
          <GlowCard key={p.title} className={`flex flex-col ${p.featured ? "lg:col-span-2 ring-1 ring-neon-cyan/30" : ""}`}>
            {p.featured && (
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-neon-cyan">
                <span className="h-2 w-2 rounded-full bg-neon-cyan" />
                Flagship project
              </div>
            )}
            <div className={`${p.featured ? "aspect-[2.7/1]" : "aspect-video"} rounded-xl bg-gradient-brand/20 border border-white/10 relative overflow-hidden`}>
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="absolute inset-0 grid place-items-center text-4xl font-display font-bold text-gradient opacity-90">
                {p.title.split(" ").map((w) => w[0]).slice(0, 3).join("")}
              </div>
            </div>
            <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.features.slice(0, 5).map((f) => (
                <span key={f} className="text-[11px] rounded-full bg-white/5 border border-white/10 px-2 py-0.5 text-muted-foreground">{f}</span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="text-[11px] rounded-full bg-neon-blue/10 border border-neon-blue/30 px-2 py-0.5 text-neon-cyan">{s}</span>
              ))}
            </div>
            <div className="mt-6 flex gap-2">
              <a href={p.repo ?? "https://github.com/Abhinav-1612"} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-sm hover:bg-white/10">
                <FaGithub /> {p.featured ? "View repository" : "GitHub"}
              </a>
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-3 py-1.5 text-sm text-primary-foreground shadow-glow">
                  <FaExternalLinkAlt className="h-3 w-3" /> Live Demo
                </a>
              )}
            </div>
          </GlowCard>
        ))}
      </div>
    </Section>
  );
}

function Achievements() {
  const items = [
    { title: "1st Runner-Up", event: "IIM Indore Hackathon", icon: FaTrophy, href: "https://drive.google.com/file/d/1UeGlH2vVFJmFIqf793mU5BtokPtxxBgy/view?usp=sharing" },
    { title: "2nd Runner-Up", event: "IIT Mandi Hackathon", icon: FaTrophy, href: "https://drive.google.com/file/d/1MGlBOTqoOkLGaLhMa2FTRoSNprJ8BynH/view?usp=sharing" },
    { title: "LeetCode Profile", event: "procoder_abhinav", icon: SiLeetcode, href: "https://leetcode.com/u/procoder_abhinav/" },
  ];
  return (
    <Section id="achievements">
      <SectionTitle eyebrow="Awards" title="Hackathons & Achievements" />
      <div className="grid md:grid-cols-2 gap-5">
        {items.map((a, i) => {
          const content = (
            <GlowCard className="flex items-center gap-5 h-full">
              <div className="grid place-items-center h-16 w-16 min-w-[64px] rounded-2xl bg-gradient-brand text-primary-foreground shadow-glow">
                <a.icon size={26} />
              </div>
              <div>
                <div className="text-lg font-semibold">{a.title}</div>
                <div className="text-sm text-muted-foreground">{a.event}</div>
              </div>
            </GlowCard>
          );
          
          if (a.href) {
            return (
              <a key={i} href={a.href} target="_blank" rel="noreferrer" className="block outline-none hover:opacity-90 transition">
                {content}
              </a>
            );
          }
          return <div key={i}>{content}</div>;
        })}
      </div>
    </Section>
  );
}

function Certifications() {
  const certs = [
    { name: "NVIDIA Deep Learning Certification", issuer: "NVIDIA", Icon: SiNvidia, date: "2024", href: "https://drive.google.com/file/d/1gvqUx6Om6U01ve5U4fc3NfsS0y2iCVug/view?usp=sharing" },
    { name: "AI / ML Data Science Specialization", issuer: "Udemy", date: "2024", href: "https://drive.google.com/file/d/1Wyz9A7T9BqXEzufaztM8si-Rnp_iGowU/view?usp=sharing" },
    { name: "Gen AI with LangChain & Hugging Face", issuer: "Udemy", date: "2024", href: "https://drive.google.com/file/d/14Ny5JKAJpNDuFo3nwOb0mIzHZ2iAA6YF/view?usp=sharing" },
  ];
  return (
    <Section id="certifications">
      <SectionTitle eyebrow="Certifications" title="Verified Learning" />
      <div className="grid md:grid-cols-2 gap-5">
        {certs.map((c) => (
          <GlowCard key={c.name}>
            <div className="flex items-center gap-4">
              <div className="grid place-items-center h-14 w-14 rounded-xl bg-white/5 border border-white/10">
                {c.Icon ? <c.Icon className="h-7 w-7 text-neon-cyan" /> : <FaBrain className="h-7 w-7 text-neon-cyan" />}
              </div>
              <div className="flex-1">
                <div className="font-semibold">{c.name}</div>
                <div className="text-sm text-muted-foreground">{c.issuer} · {c.date}</div>
              </div>
              {c.href && (
                <a href={c.href} target="_blank" rel="noreferrer" className="text-sm rounded-full glass px-3 py-1.5 hover:bg-white/10 shrink-0">
                  Credential
                </a>
              )}
            </div>
          </GlowCard>
        ))}
      </div>
    </Section>
  );
}

function Journey() {
  const path = ["Programming", "Machine Learning", "Deep Learning", "NLP", "Computer Vision", "LLMs", "RAG", "Agentic AI", "Backend", "MLOps"];
  return (
    <Section id="journey">
      <SectionTitle eyebrow="Roadmap" title="My Technical Journey" />
      <div className="flex flex-wrap items-center gap-3">
        {path.map((p, i) => (
          <div key={p} className="flex items-center gap-3">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-full glass px-4 py-2 text-sm font-medium hover:shadow-glow transition"
            >
              {p}
            </motion.div>
            {i < path.length - 1 && <span className="text-neon-cyan">→</span>}
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  return (
    <Section id="contact">
      <SectionTitle eyebrow="Contact" title="Let's build something intelligent"
        sub="Have an idea, an internship, or a role in mind? Send me a message." />
      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-6">
        <GlowCard>
          <form
            ref={formRef}
            onSubmit={async (e) => {
              e.preventDefault();
              if (!formRef.current) return;
              setStatus("sending");
              try {
                await emailjs.sendForm(
                  "service_u41mkqi",
                  "template_gair1tg",
                  formRef.current,
                  { publicKey: "i_1RmReUqTn390Axt" },
                );
                setStatus("sent");
                toast.success("Message sent — I'll get back to you soon!");
                formRef.current.reset();
                setTimeout(() => setStatus("idle"), 3000);
              } catch (err) {
                console.error("EmailJS error:", err);
                setStatus("idle");
                toast.error("Failed to send. Please try again or email me directly.");
              }
            }}
            className="space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Name" name="from_name" />
              <Input label="Email" name="from_email" type="email" />
            </div>
            <Input label="Subject" name="subject" />
            <input type="hidden" name="reply_to" value="" />
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Message</label>
              <textarea rows={5} required name="message"
                className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-neon-blue/60 focus:shadow-[0_0_20px_-5px_var(--color-neon-blue)] transition" />
            </div>
            <button type="submit" disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow hover:opacity-90 transition disabled:opacity-60">
              {status === "sending" ? "Sending…" : status === "sent" ? "Message sent ✓" : "Send Message →"}
            </button>
          </form>
        </GlowCard>
        <div className="grid gap-4">
          {[
            { Icon: FaEnvelope, label: "Email", value: "abhinavishu0311@gmail.com", href: "mailto:abhinavishu0311@gmail.com" },
            { Icon: FaPhone, label: "Phone", value: "+91 94542 64176", href: "tel:+919454264176" },
            { Icon: FaLinkedin, label: "LinkedIn", value: "abhinav-singh-abhinav-singh", href: "https://www.linkedin.com/in/abhinav-singh-abhinav-singh/" },
            { Icon: FaGithub, label: "GitHub", value: "Abhinav-1612", href: "https://github.com/Abhinav-1612" },
            { Icon: FaMapMarkerAlt, label: "Location", value: "Nagpur, India" },
          ].map((c) => (
            <a key={c.label} href={c.href ?? "#"} target={c.href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              className="glass rounded-2xl p-4 flex items-center gap-4 hover:shadow-glow transition group">
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
                <c.Icon />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</div>
                <div className="text-sm font-medium">{c.value}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Input({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input id={name} name={name} type={type} required
        className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-neon-blue/60 focus:shadow-[0_0_20px_-5px_var(--color-neon-blue)] transition" />
    </div>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 mt-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Abhinav Singh. All rights reserved.</div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/Abhinav-1612" target="_blank" rel="noreferrer" className="hover:text-foreground"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/abhinav-singh-abhinav-singh/" target="_blank" rel="noreferrer" className="hover:text-foreground"><FaLinkedin /></a>
          <a href="mailto:abhinavishu0311@gmail.com" className="hover:text-foreground"><FaEnvelope /></a>
        </div>
        <div>Built  <span className="text-gradient font-medium"></span> by Abhinav Singh</div>
      </div>
    </footer>
  );
}
