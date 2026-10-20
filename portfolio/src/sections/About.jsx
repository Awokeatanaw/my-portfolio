import { motion as Motion } from "framer-motion";
import myphoto from "../assets/myphoto.jpg";
import { Zap, Shield, Rocket } from "lucide-react";

export default function About() {
  const highlights = [
    { icon: <Zap size={24} className="text-yellow-500" />, title: "Fast Performance", desc: "Optimized for speed" },
    { icon: <Shield size={24} className="text-emerald-500" />, title: "Secure by Design", desc: "Top-tier protection" },
    { icon: <Rocket size={24} className="text-blue-500" />, title: "Scalable Code", desc: "Built for growth" },
  ];

  return (
    <section id="about" className="relative w-full overflow-hidden bg-[var(--bg-primary)] px-6 py-16 transition-colors duration-300 md:py-20">
      
      {/* Background Decor */}
      <div className="absolute left-0 top-0 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-300/15 blur-[120px] dark:bg-indigo-500/10" />

      <div className="max-w-6xl mx-auto">
        
        {/* SMART & MODERN HEADER */}
        <div className="relative mb-20 flex flex-col items-center text-center">
          <div className="relative inline-block mb-6">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              About <span className="text-gradient-brand">Me</span><span className="text-indigo-600 dark:text-indigo-400">.</span>
            </h2>
            <Motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-400/20"
            />
          </div>

          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
            A developer who balances <span className="text-slate-900 dark:text-white font-bold">architectural rigor</span> with a passion for <span className="text-slate-900 dark:text-white font-bold">seamless user experiences.</span>
          </p>
        </div>

        {/* MIDDLE ROW: BIO & IMAGE */}
        <div className="flex flex-col md:flex-row gap-8 items-stretch mb-12">
          
          {/* Main Content Box */}
          <Motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-surface relative flex-[2] flex flex-col justify-center overflow-hidden rounded-[2.5rem] p-10 lg:p-14 group"
          >
            <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-indigo-200/50 blur-3xl transition-colors duration-700 group-hover:bg-indigo-300/60 dark:bg-indigo-500/15 dark:group-hover:bg-indigo-400/25" />
            
            <div className="relative z-10 space-y-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300 md:text-xl">
              <p>
                I design and build modern, scalable web applications with a strong focus on <span className="font-bold text-slate-900 dark:text-white">clean user interfaces</span>, <span className="font-bold text-slate-900 dark:text-white">secure backend architecture</span>, and <span className="font-bold text-slate-900 dark:text-white">high-performance APIs</span>. My goal is to create digital solutions that are efficient, user-friendly, and production-ready.
              </p>
              <p>
                I specialize in full-stack development using the <span className="italic font-medium text-slate-800 dark:text-slate-100">MERN ecosystem</span> and complementary technologies such as <span className="italic font-medium text-slate-800 dark:text-slate-100">Django</span> and <span className="italic font-medium text-slate-800 dark:text-slate-100">PostgreSQL</span>. I enjoy transforming complex ideas into intuitive, real-world software products.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <span className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-black uppercase tracking-tighter text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-200">Full-Stack Developer</span>
                <span className="rounded-xl border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-black uppercase tracking-tighter text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-200">Solution Architect</span>
              </div>
            </div>
          </Motion.div>

          {/* Profile Image Box */}
          <Motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-surface flex-1 max-w-[320px] self-center rounded-[2.5rem] p-3 md:self-auto"
          >
            <div className="aspect-square w-full rounded-[2.1rem] overflow-hidden relative group">
              <img 
                src={myphoto} 
                alt="Awoke Atanaw" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </Motion.div>
        </div>

        {/* BOTTOM ROW: FEATURE HIGHLIGHTS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <Motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="card-surface flex items-center gap-5 rounded-[2.2rem] p-8 group"
            >
              <div className="rounded-2xl bg-slate-100 p-4 transition-all duration-500 group-hover:bg-white group-hover:shadow-inner dark:bg-slate-800 dark:group-hover:bg-slate-700">
                {item.icon}
              </div>
              <div>
                <h4 className="font-black tracking-tight text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.desc}</p>
              </div>
            </Motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
