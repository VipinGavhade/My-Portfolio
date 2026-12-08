import './index.css';
import { useState } from 'react';
import TrufImage from './assets/Turf.png';
import NotwolImage from './assets/Notwol.png';


import {
  FaJava,
  FaReact,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt
} from "react-icons/fa";

import {
  SiSpringboot,
  SiSpring,
  SiSpringsecurity,
  SiOpenapiinitiative,
  SiJavascript,
  SiTailwindcss,
  SiMysql,
  SiMongodb,
  SiHibernate,
  SiGithub,
  SiDocker,
  SiApachemaven
} from "react-icons/si";

const SKILLS = [
  [FaJava, "Java", "#F89820"],
  [SiSpringboot, "Spring Boot", "#6DB33F"],
  [SiSpring, "Spring", "#6DB33F"],
  [SiSpringboot, "Spring JPA", "#6DB33F"],
  [SiSpringsecurity, "Spring Security", "#6DB33F"],
  [SiOpenapiinitiative, "RESTful API", "#6BA539"],

  [FaHtml5, "HTML", "#E34F26"],
  [FaCss3Alt, "CSS", "#1572B6"],
  [SiJavascript, "JavaScript", "#F7DF1E"],
  [FaReact, "React", "#61DAFB"],
  [SiTailwindcss, "Tailwind CSS", "#06B6D4"],

  [SiMysql, "MySQL", "#4479A1"],
  [SiMongodb, "MongoDB", "#47A248"],
  [SiHibernate, "Hibernate ORM", "#59666C"],

  [FaGitAlt, "Git", "#F05032"],
  [SiGithub, "GitHub", "#FFFFFF"],
  [SiDocker, "Docker", "#2496ED"],
  [SiApachemaven, "Maven", "#C71A36"],
];

const PROJECTS = [
  {
    title: 'TurfBooking',
    description: 'A focused financial dashboard that turns complex spending data into clear, useful decisions.',
    image: TrufImage,
    tags: ['Java', 'Spring Boot', 'React'],
    tone: 'from-zinc-900/90 via-black/80 to-zinc-950/90',
    liveUrl: 'https://huthut.vercel.app',
    githubUrl: 'https://github.com/vipingavhade/huthut'
  },
  {
    title: 'Noctowl',
    description: 'A scheduling platform designed to help growing clinics keep every appointment moving.',
    image: NotwolImage,
    tags: ['React', 'PostgreSQL', 'REST APIs'],
    tone: 'from-neutral-900/90 via-black/80 to-black',
    liveUrl: 'https://uptime-monitor-frontend-rho.vercel.app',
    githubUrl: 'https://github.com/vipingavhade/uptime-monitor-frontend'
  },
  {
    title: 'Java-Log',
    description: 'A calm workspace for distributed teams to share context, progress, and momentum.',
    tags: ['Spring Boot', 'React', 'Git'],
    tone: 'from-stone-900/90 via-black/80 to-zinc-950/90'
  },
  {
    title: 'OrderFlow',
    description: 'A reliable operations console for tracking orders, inventory, and fulfillment in one place.',
    tags: ['Java', 'Hibernate', 'PostgreSQL'],
    tone: 'from-zinc-800/90 via-black/80 to-neutral-950/90'
  },
  {
    title: 'InsightHub',
    description: 'A reporting workspace that gives teams a faster way to understand performance and trends.',
    tags: ['Spring Boot', 'REST APIs', 'React'],
    tone: 'from-neutral-800/90 via-black/80 to-black'
  },
  {
    title: 'AuthBridge',
    description: 'A secure identity service with clean role-based access for modern business applications.',
    tags: ['Java', 'Spring Boot', 'JWT'],
    tone: 'from-stone-800/90 via-black/80 to-zinc-950/90'
  },
];

function Transition() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-12 items-center justify-center overflow-hidden opacity-70 before:absolute before:h-px before:w-3/4 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent"
    >
      <span className="absolute h-3 w-3 rotate-45 rounded-full border border-white/40 bg-white/10 shadow-[0_0_22px_rgba(255,255,255,.3)] motion-safe:animate-pulse" />
      <i className="absolute h-6 w-6 rotate-45 rounded-full border border-white/10" />
      <b className="absolute h-1 w-1 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,.85)] motion-safe:animate-ping" />
    </div>
  );
}

function DownloadResumeButton({
  href = '/Vipin_Gavhade_Resume.pdf',
  fileName = 'Vipin_Gavhade_Resume.pdf'
}) {
  const [state, setState] = useState('idle');

  const handleClick = () => {
    if (state !== 'idle') return;

    setState('loading');
    const link = document.createElement('a');
    link.href = href;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setState('success');
      setTimeout(() => {
        setState('idle');
      }, 2000);
    }, 900);
  };

  const label =
    state === 'idle'
      ? 'Download Resume'
      : state === 'loading'
        ? 'Downloading…'
        : 'Downloaded';

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={state === 'loading'}
      aria-label={label}
      className="group relative inline-flex h-12 items-center justify-between gap-6 rounded-full border border-white/40 bg-gradient-to-b from-white to-slate-200 px-6 text-xs font-semibold text-black shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_10px_30px_rgba(255,255,255,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_12px_35px_rgba(255,255,255,0.25)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-80"
    >
      <span className="relative grid overflow-hidden">
        <span
          className="col-start-1 row-start-1 transition-transform duration-300 ease-out"
          style={{
            transform: state === 'idle' ? 'translateY(0)' : 'translateY(-120%)',
            opacity: state === 'idle' ? 1 : 0
          }}
        >
          Download Resume
        </span>

        <span
          className="col-start-1 row-start-1 transition-transform duration-300 ease-out"
          style={{
            transform: state === 'loading' ? 'translateY(0)' : 'translateY(120%)',
            opacity: state === 'loading' ? 1 : 0
          }}
        >
          Downloading…
        </span>

        <span
          className="col-start-1 row-start-1 transition-transform duration-300 ease-out"
          style={{
            transform: state === 'success' ? 'translateY(0)' : 'translateY(120%)',
            opacity: state === 'success' ? 1 : 0
          }}
        >
          Downloaded
        </span>
      </span>

      <span
        className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-black/10 text-xs text-black transition-transform duration-300 group-hover:scale-110"
      >
        {state === 'idle' && (
          <span className="transition-transform duration-300 group-hover:translate-y-0.5">
            ↓
          </span>
        )}

        {state === 'loading' && (
          <span className="h-3 w-3 animate-spin rounded-full border-2 border-black/20 border-t-black" />
        )}

        {state === 'success' && (
          <span className="font-bold text-emerald-600">
            ✓
          </span>
        )}
      </span>
    </button>
  );
}

function ProjectCard({ project }) {
  // Normalize both `project.images` and `project.image` so either works
  const imageList = project.images 
    ? project.images 
    : project.image 
      ? [project.image] 
      : [];

  return (
    <article className="group relative overflow-hidden rounded-[26px] border border-white/15 bg-black/40 p-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-3xl transition duration-500 hover:-translate-y-2 hover:border-white/35 hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.3),0_30px_60px_rgba(255,255,255,0.06)]">
      <div className="overflow-hidden rounded-[20px]">
        
        {/* CARD IMAGE CONTAINER */}
        <div className="relative h-[190px] w-full bg-zinc-900 sm:h-[210px]">
          {imageList.length > 0 ? (
            <div className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto scroll-smooth">
              {imageList.map((imgSrc, idx) => (
                <img
                  key={idx}
                  src={imgSrc}
                  alt={`${project.title} preview ${idx + 1}`}
                  className="h-full w-full shrink-0 snap-center object-cover object-top"
                  onError={(e) => {
                    console.error('Image failed to load:', imgSrc);
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="grid h-full place-items-center text-xs text-zinc-500">
              No Preview Image
            </div>
          )}

          {/* Liquid Glass Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

          {/* App Badge */}
          <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[9px] text-white/70 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
            <span className="font-mono">{project.title.toLowerCase()}.app</span>
          </div>
        </div>

        {/* CARD CONTENT */}
        <div className="p-5 sm:p-6">
          <h3 className="text-lg font-medium tracking-tight text-white">
            {project.title}
          </h3>

          <p className="mt-2 text-xs leading-6 text-slate-400">
            {project.description}
          </p>

          <div className="mt-5 flex items-end justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[9px] font-medium text-slate-300 backdrop-blur-md"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-2 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/[0.08] text-xs text-slate-300 transition duration-300 hover:scale-105 hover:border-white/50 hover:bg-white/20 hover:text-white"
                >

                ↗
              </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/[0.08] text-xs text-slate-300 transition duration-300 hover:scale-105 hover:border-white/50 hover:bg-white/20 hover:text-white"
              >
                ⌘
              </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [sent, setSent] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  return (
    <main
      id="top"
      className="relative min-h-screen overflow-hidden bg-[#070709] px-4 font-sans text-slate-100 sm:px-8 lg:px-14 selection:bg-white/20 selection:text-white"
    >
      {/* BACKGROUND LIQUID AMBIENT LIGHTS */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-slate-400/10 blur-[130px]" />
        <div className="absolute right-0 top-1/3 h-[600px] w-[600px] rounded-full bg-zinc-500/10 blur-[150px]" />
        <div className="absolute -bottom-20 left-1/3 h-[500px] w-[500px] rounded-full bg-neutral-400/10 blur-[140px]" />
      </div>

      <div className="relative z-10">
        {/* NAVBAR */}
        <nav
          aria-label="Main navigation"
          className="mx-auto mt-4 flex h-[54px] max-w-[1128px] items-center justify-between rounded-full border border-white/20 bg-black/40 px-3.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-3xl sm:mt-6 sm:h-[60px] sm:px-5"
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 text-xs font-semibold text-white"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full border border-white/30 bg-white/10 text-[9px] shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]">
              VG
            </span>
            Vipin
          </a>

          <div className="hidden gap-1 text-xs text-slate-300 md:flex">
            <a
              href="#skills"
              className="rounded-full px-3.5 py-1.5 transition hover:bg-white/15 hover:text-white"
            >
              Skills
            </a>
            <a
              href="#work"
              className="rounded-full px-3.5 py-1.5 transition hover:bg-white/15 hover:text-white"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="rounded-full px-3.5 py-1.5 transition hover:bg-white/15 hover:text-white"
            >
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[9px] text-slate-200 backdrop-blur-md transition hover:border-white/40 hover:bg-white/15 sm:px-3.5 sm:text-[10px]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
            Available for work
          </a>
        </nav>

        {/* HERO SECTION */}
        <section className="relative mx-auto flex min-h-[620px] max-w-[1128px] flex-col justify-center py-16 sm:py-24">
          {/* LIQUID GLASS CARD CONTAINER */}
          <div className="relative rounded-[36px] border border-white/20 bg-gradient-to-b from-white/[0.08] via-black/40 to-black/60 p-8 shadow-[inset_0_1px_2px_rgba(255,255,255,0.3),0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-3xl sm:p-14">
            
            {/* Ambient Inner Glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-white/[0.06] blur-3xl" />

            {/* Subtitle Badge */}
            <div className="relative flex items-center gap-2">
              <span className="h-2 w-2 rounded-full border border-white/40 bg-white/80 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                Full-Stack Developer
              </p>
            </div>

            {/* Headline */}
            <h1 className="relative mt-6 max-w-4xl text-[clamp(40px,6.8vw,82px)] font-semibold leading-[1.05] tracking-tight text-white">
              Hi, I&apos;m <span className="text-white">Vipin</span>.
              <br />
              <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Java Full-Stack Developer
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-[520px] text-base leading-relaxed text-slate-300">
              I build production-ready backend systems with Spring Boot and clean, interactive web applications with React. Focused on performance, reliable APIs, and maintainable architecture.
            </p>

            {/* REDESIGNED LIQUID BUTTON GROUP */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <DownloadResumeButton
                href="/resume.pdf"
                fileName="resume.pdf"
              />

              <a
                href="#work"
                className="group inline-flex h-12 items-center justify-between gap-5 rounded-full border border-white/25 bg-white/[0.08] px-6 text-xs font-semibold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-2xl transition duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20 active:translate-y-0"
              >
                <span>View Projects</span>
                <span className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                  ↘
                </span>
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-6 right-6 hidden items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400 sm:flex">
            <span className="h-8 w-px bg-white/20" />
            Scroll down
          </div>
        </section>

        <Transition />

        {/* SKILLS */}
        <section
          id="skills"
          className="mx-auto max-w-[1128px] py-16 sm:py-20"
        >
          <div className="max-w-[540px]">
            <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-slate-400">
              Tech stack
            </p>

            <h2 className="mt-5 text-[clamp(40px,5vw,64px)] font-medium leading-tight tracking-[-.07em]">
            Systems for enterprise
              <br />
              <span className="text-slate-400">
                software products.
              </span>
            </h2>

            <p className="mt-6 max-w-[410px] text-sm leading-7 text-slate-400">
            Specialized in building end-to-end web applications with robust Java Spring Boot backends and interactive React frontends.
            </p>
          </div>

          {/* SKILL CARDS WITH LIQUID GLASS FINISH */}
          <div className="mt-11 flex max-w-3xl flex-wrap gap-3">
            {SKILLS.map(([Icon, name, color]) => (
              <div
                key={name}
                className="flex items-center gap-3 rounded-full border border-white/15 bg-black/40 px-4 py-2.5 text-xs text-slate-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10"
              >
                <b className="grid h-6 w-6 place-items-center rounded-full bg-white/10 shadow-inner">
                  <Icon
                    size={16}
                    color={color}
                  />
                </b>
                <span className="font-medium">{name}</span>
              </div>
            ))}
          </div>
        </section>

        <Transition />

        {/* PROJECTS */}
        <section
          id="work"
          className="mx-auto max-w-[1128px] py-16 sm:py-20"
        >
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-slate-400">
                      Selected work
              </p>

              <h2 className="mt-5 text-[clamp(40px,5vw,64px)] font-medium tracking-[-.07em]">
                Featured{' '}
                <span className="text-slate-400">
                 work.
                </span>
              </h2>
            </div>

            <a
              href="#contact"
              className="text-xs text-slate-400 transition hover:text-white"
            >
              Have a project in mind?
              <span className="ml-2 text-white">
                Let&apos;s talk ↗
              </span>
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS
              .slice(0, showAllProjects ? PROJECTS.length : 3)
              .map((project) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                />
              ))}
          </div>

          <button
            type="button"
            onClick={() => setShowAllProjects(!showAllProjects)}
            aria-expanded={showAllProjects}
            className="mx-auto mt-10 flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-6 py-3 text-xs font-semibold text-slate-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 hover:text-white"
          >
            {showAllProjects ? 'Show fewer projects' : 'More projects'}
            <span>
              {showAllProjects ? '↑' : '↓'}
            </span>
          </button>
        </section>

        <Transition />

        {/* CONTACT SECTION WITH LIQUID GLASS FORM */}
        <section
          id="contact"
          className="mx-auto grid max-w-[1128px] gap-12 py-16 pb-24 lg:grid-cols-2 lg:gap-24"
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-slate-400">
              Get in touch
            </p>

            <h2 className="mt-5 text-[clamp(40px,5vw,64px)] font-medium tracking-[-.07em]">
              Let&apos;s{' '}
              <span className="text-slate-400">
                connect.
              </span>
            </h2>

            <p className="mt-6 max-w-[410px] text-sm leading-7 text-slate-400">
              Have a project idea, job opportunity, or technical discussion in mind? Drop me a message.
            </p>

            <div className="mt-10 flex flex-col gap-4 text-xs text-slate-300">
              <a
                href="mailto:vipingavhade1@gmail.com"
                className="transition hover:text-white"
              >
                @ &nbsp; vipingavhade1@gmail.com ↗
              </a>
              <a
                href="https://linkedin.com/in/vipingavhade222"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                in &nbsp; LinkedIn ↗
              </a>
              <a
                href="https://github.com/vipingavhade"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                ⌘ &nbsp; GitHub ↗
              </a>
            </div>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
            className="flex flex-col gap-6 rounded-[30px] border border-white/20 bg-black/40 p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_25px_60px_rgba(0,0,0,0.6)] backdrop-blur-3xl sm:p-8"
          >
            <label htmlFor="name" className="flex flex-col gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Your name
              <input
                id="name"
                required
                name="name"
                placeholder=""
                className="rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none backdrop-blur-md transition placeholder:text-slate-600 focus:border-white/50 focus:ring-2 focus:ring-white/10"
              />
            </label>

            <label htmlFor="email" className="flex flex-col gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Email address
              <input
                id="email"
                required
                type="email"
                name="email"
                placeholder="demo@company.com"
                className="rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none backdrop-blur-md transition placeholder:text-slate-600 focus:border-white/50 focus:ring-2 focus:ring-white/10"
              />
            </label>

            <label htmlFor="message" className="flex flex-col gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Tell me a little about it
              <textarea
                id="message"
                required
                name="message"
                rows={4}
                placeholder="I'd like to build..."
                className="resize-y rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none backdrop-blur-md transition placeholder:text-slate-600 focus:border-white/50 focus:ring-2 focus:ring-white/10"
              />
            </label>
{/* 
            <button
              type="submit"
              className="flex w-fit items-center gap-7 rounded-full bg-white px-6 py-3.5 text-xs font-semibold text-black shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_10px_25px_rgba(255,255,255,0.2)] transition duration-300 hover:-translate-y-0.5 hover:bg-slate-200"
            >
              {sent ? 'Message noted' : 'Send message'}
              <span>↗</span>
            </button> */}
            <button
  type="submit"
  className="group relative flex w-fit items-center gap-4 overflow-hidden rounded-full border border-white/20 bg-white/10 px-7 py-3.5 text-xs font-medium text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20 hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_15px_35px_rgba(255,255,255,0.15)]"
>
  {/* Specular Edge Highlight */}
  <span className="pointer-events-none absolute -inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-opacity duration-500 group-hover:via-white" />

  {/* Button Text */}
  <span className="tracking-wide font-bold">
    {sent ? 'Message noted' : 'Send message'}
  </span>

  {/* Icon Indicator */}
  <span className="grid h-6 w-6 place-items-center rounded-full border border-white/20 bg-white/10 text-white/90 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-white/50 group-hover:bg-white/30 group-hover:text-white">
    {sent ? '✓' : '↗'}
  </span>
</button>
          </form>
        </section>

        {/* FOOTER */}
        <footer className="mx-auto flex max-w-[1128px] flex-wrap justify-between gap-4 border-t border-white/10 py-6 text-[10px] text-slate-500">
          <span>© Vipin</span>
          <span></span>
          <a
            href="#top"
            className="transition hover:text-white"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </main>
  );
}