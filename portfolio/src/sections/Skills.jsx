import { motion as Motion } from "framer-motion";
import { 
  Globe, 
  Terminal, 
  Database, 
  Cloud, 
  Cpu, 
  Layers,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend",
    icon: <Globe className="w-8 h-8 3xl:w-12 3xl:h-12 text-white" />,
    iconBg: "from-blue-600 to-cyan-400",
    skills: ["React.js", "Redux Toolkit", "Tailwind CSS", "Framer Motion", "Vite", "Axios", "Next.js"],
  },
  {
    title: "Backend",
    icon: <Terminal className="w-8 h-8 3xl:w-12 3xl:h-12 text-white" />,
    iconBg: "from-purple-600 to-indigo-600",
    skills: ["Node.js", "Express.js", "Django", "RESTful APIs", "JWT Auth", "WebSockets", "Microservices"],
  },
  {
    title: "Databases",
    icon: <Database className="w-8 h-8 3xl:w-12 3xl:h-12 text-white" />,
    iconBg: "from-pink-600 to-rose-400",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Supabase"],
  },
  {
    title: "DevOps",
    icon: <Cloud className="w-8 h-8 3xl:w-12 3xl:h-12 text-white" />,
    iconBg: "from-cyan-500 to-blue-500",
    skills: ["Git & GitHub", "Docker", "AWS", "Vercel", "Netlify", "CI/CD Pipelines"],
  },
  {
    title: "Core Programming",
    icon: <Cpu className="w-8 h-8 3xl:w-12 3xl:h-12 text-white" />,
    iconBg: "from-emerald-500 to-teal-400",
    skills: ["JavaScript (ES6+)", "Python", "C++", "Java", "SQL", "Bash Scripting"],
  },
  {
    title: "Architecture",
    icon: <Layers className="w-8 h-8 3xl:w-12 3xl:h-12 text-white" />,
    iconBg: "from-orange-500 to-amber-400",
    skills: ["Agile/Scrum", "System Design", "UI/UX Optimization", "Unit Testing", "TDD"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-[var(--bg-secondary)] px-6 py-16 transition-colors duration-300 md:py-20">
      
      {/* Decorative Background Element */}
      <div className="pointer-events-none absolute right-0 top-0 -z-10 h-[600px] w-[600px] translate-x-1/4 -translate-y-1/2 rounded-full bg-indigo-300/15 opacity-50 blur-[120px] dark:bg-indigo-500/10" />

      <div className="mx-auto max-w-[1440px] 3xl:max-w-[2000px]">
        
        {/* SMART & MODERN HEADER */}
        <div className="relative mb-24 flex flex-col items-center text-center">
          {/* Glass Badge */}
         

          {/* Title with Kinetic Underline */}
          <div className="relative inline-block mb-6">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Technical <span className="text-gradient-brand">Stack</span><span className="text-indigo-600 dark:text-indigo-400">.</span>
            </h2>
            <Motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-400/20"
            />
          </div>

          <p className="text-lg md:text-xl font-medium leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            A versatile set of tools and languages tailored for building <span className="font-bold text-slate-900 dark:text-white">performant, user-centric</span> applications.
          </p>
        </div>

        {/* SKILLS BENTO GRID */}
        <Motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 3xl:gap-12"
        >
          {skillGroups.map((group) => (
            <Motion.div
              key={group.title}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="card-surface group relative flex h-full flex-col rounded-[2.5rem] p-8 3xl:p-16"
            >
              <div className="flex items-center gap-6 mb-8">
                <div className={`p-4 3xl:p-6 rounded-3xl bg-gradient-to-br ${group.iconBg} shadow-xl group-hover:rotate-6 transition-transform duration-500`}>
                  {group.icon}
                </div>
                <h3 className="text-2xl 3xl:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3 3xl:gap-5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="cursor-default rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-mono font-medium text-slate-600 transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-sm dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300 3xl:px-8 3xl:py-4 3xl:text-2xl"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-10 flex justify-end">
                 <div className="h-1 w-12 rounded-full bg-slate-200 transition-all duration-500 group-hover:w-20 group-hover:bg-indigo-500 dark:bg-slate-700" />
              </div>
            </Motion.div>
          ))}
        </Motion.div>
      </div>
    </section>
  );
}