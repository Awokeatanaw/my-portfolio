import { motion } from "framer-motion";
import { 
  Globe, 
  Terminal, 
  Database, 
  Cloud, 
  Cpu, 
  Layers,
  Sparkles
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
    <section id="skills" className="relative bg-[#fdf4ff] py-12 md:py-12 px-6 overflow-hidden">
      
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-purple-50 rounded-full blur-[120px] pointer-events-none opacity-50 -z-10" />

      <div className="mx-auto max-w-[1440px] 3xl:max-w-[2000px]">
        
        {/* SMART & MODERN HEADER */}
        <div className="relative mb-24 flex flex-col items-center text-center">
          {/* Glass Badge */}
         

          {/* Title with Kinetic Underline */}
          <div className="relative inline-block mb-6">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900">
              Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400">Stack</span><span className="text-purple-600">.</span>
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 bg-gradient-to-r from-purple-600 to-orange-400/20 rounded-full"
            />
          </div>

          <p className="text-lg md:text-xl text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            A versatile set of tools and languages tailored for building <span className="text-gray-900 font-bold">performant, user-centric</span> applications.
          </p>
        </div>

        {/* SKILLS BENTO GRID */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 3xl:gap-12"
        >
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col h-full bg-white/60 backdrop-blur-sm rounded-[2.5rem] border border-gray-100 p-8 3xl:p-16 hover:bg-white transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)]"
            >
              <div className="flex items-center gap-6 mb-8">
                <div className={`p-4 3xl:p-6 rounded-3xl bg-gradient-to-br ${group.iconBg} shadow-xl group-hover:rotate-6 transition-transform duration-500`}>
                  {group.icon}
                </div>
                <h3 className="text-2xl 3xl:text-5xl font-black text-gray-900 tracking-tight">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3 3xl:gap-5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-5 py-2.5 3xl:px-8 3xl:py-4 rounded-2xl text-sm 3xl:text-2xl font-bold bg-white border border-gray-100 text-gray-600 hover:text-purple-600 hover:border-purple-200 hover:shadow-sm transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-10 flex justify-end">
                 <div className="w-12 h-1 bg-gray-200 rounded-full group-hover:w-20 group-hover:bg-purple-500 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}