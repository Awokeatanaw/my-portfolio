import { motion as Motion } from "framer-motion";
import { ArrowRight, Database, Code2, Globe, Cpu } from "lucide-react";

const CubeFace = ({ children, transformClass, accentClass }) => (
  <div className={`absolute flex h-28 w-28 flex-col items-center justify-center rounded-[1.5rem] border bg-white/90 shadow-cube backdrop-blur-md transition-all duration-500 dark:bg-slate-900/90 ${transformClass} ${accentClass}`}>
    {children}
  </div>
);

export default function Hero() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="home" className="bg-grid-pattern relative flex min-h-screen w-full items-center overflow-hidden bg-[var(--bg-primary)] px-6 pb-12 pt-28 transition-colors duration-300 lg:px-16">
      <div className="pointer-events-none absolute -right-24 top-12 h-[28rem] w-[28rem] rounded-full bg-indigo-400/15 blur-[120px] dark:bg-indigo-500/15" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-[26rem] w-[26rem] rounded-full bg-cyan-400/10 blur-[130px] dark:bg-cyan-400/10" />

      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-16 lg:grid-cols-[0.38fr_0.62fr] lg:gap-12">
        <div className="order-2 flex justify-center [perspective:1200px] lg:order-1 lg:justify-start">
          <div className="relative h-28 w-28 cursor-pointer [transform-style:preserve-3d] animate-spin-slow hover:[animation-play-state:paused] md:h-40 md:w-40">
            <CubeFace accentClass="border-emerald-400/70" transformClass="[transform:rotateY(0deg)_translateZ(70px)] md:[transform:rotateY(0deg)_translateZ(100px)]">
              <Database className="mb-1 h-5 w-5 text-emerald-500 md:h-7 md:w-7" />
              <span className="text-[10px] font-black text-slate-900 dark:text-white md:text-xs">MongoDB</span>
            </CubeFace>
            <CubeFace accentClass="border-sky-400/70" transformClass="[transform:rotateY(180deg)_translateZ(70px)] md:[transform:rotateY(180deg)_translateZ(110px)]">
              <Globe className="mb-1 h-5 w-5 text-sky-500 md:h-7 md:w-7" />
              <span className="text-[10px] font-black text-slate-900 dark:text-white md:text-xs">React</span>
            </CubeFace>
            <CubeFace accentClass="border-violet-400/70" transformClass="[transform:rotateY(90deg)_translateZ(70px)] md:[transform:rotateY(90deg)_translateZ(100px)]">
              <Code2 className="mb-1 h-5 w-5 text-violet-500 md:h-7 md:w-7" />
              <span className="text-[10px] font-black text-slate-900 dark:text-white md:text-xs">Express.js</span>
            </CubeFace>
            <CubeFace accentClass="border-emerald-500/70" transformClass="[transform:rotateY(-90deg)_translateZ(70px)] md:[transform:rotateY(-90deg)_translateZ(100px)]">
              <Cpu className="mb-1 h-5 w-5 text-emerald-600 md:h-7 md:w-7" />
              <span className="text-[10px] font-black text-slate-900 dark:text-white md:text-xs">Node.js</span>
            </CubeFace>
            <div className="absolute flex h-28 w-28 flex-col items-center justify-center rounded-[1.5rem] border border-indigo-300/70 bg-white/90 shadow-cube backdrop-blur-md dark:border-indigo-400/40 dark:bg-slate-900/90 [transform:rotateX(90deg)_translateZ(70px)] md:h-40 md:w-40 md:[transform:rotateX(90deg)_translateZ(100px)]">
              <span className="text-xs font-black tracking-widest text-slate-950 dark:text-white md:text-lg">MERN</span>
              <span className="mt-1 text-[10px] font-bold tracking-[0.3em] text-slate-600 dark:text-slate-300 md:text-sm">STACK</span>
            </div>
            <div className="absolute h-28 w-28 rounded-[1.5rem] border border-slate-200/70 bg-slate-100/90 dark:border-white/10 dark:bg-slate-800/90 [transform:rotateX(-90deg)_translateZ(70px)] md:h-40 md:w-40 md:[transform:rotateX(-90deg)_translateZ(100px)]" />
          </div>
        </div>

        <Motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="order-1 text-center lg:order-2 lg:text-left"
        >
          <Motion.div variants={fadeUp} className="mb-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-indigo-700 shadow-sm dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-200 md:text-xs">
              Hi, I'm Awoke Atanaw
            </span>
          </Motion.div>

          <Motion.h1
            variants={fadeUp}
            className="mb-7 text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-950 dark:text-white md:text-6xl"
          >
            Full-Stack MERN  <br />
            <span className="text-gradient-brand">Web Developer.</span>
          </Motion.h1>

          <Motion.p
            variants={fadeUp}
            className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-xl lg:mx-0"
          >
            I build modern, scalable web applications using the MERN stack. Focused on clean UI <span className="font-bold text-slate-900 underline decoration-indigo-300 dark:text-white dark:decoration-indigo-400">secure backend architecture</span> and high-performance APIs.
          </Motion.p>

          <Motion.div variants={fadeUp} className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#projects"
              className="group flex items-center gap-3 rounded-2xl bg-slate-900 px-9 py-4 text-base font-bold text-white shadow-lg shadow-indigo-950/10 transition-all hover:-translate-y-0.5 hover:bg-indigo-600 active:scale-95 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              Explore My Work <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="rounded-2xl border border-slate-200 bg-white/70 px-9 py-4 text-base font-bold text-slate-700 transition-all hover:border-indigo-300 hover:text-indigo-600 active:scale-95 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
            >
              Let's Talk
            </a>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}
