import { motion as Motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, Sparkles } from "lucide-react";

const experiences = [
  {
    title: "Full Stack Web Developer",
    subtitle: " Academic Projects",
    period: "2022 – Present",
    location: "Remote / Wollo",
    description: "Designed and implemented full-stack web applications with a focus on security, scalability, and maintainable code.",
    achievements: [
      "Built complete E-commerce & Job Portal ecosystems",
      "Implemented Stripe & Chapa API payment gateways",
      "Optimized Database queries for PostgreSQL & MongoDB",
      "Deployed applications using GitHub and Vercel workflows"
    ],
  },
  {
    title: "Full Stack Developer Intern",
  subtitle: "E-Learning Platform Project",
  period: "2023",
  location: "On-site",
  description:
    "Contributed to the development of a full-stack e-learning platform that enables students to access online courses and video lectures while allowing educators to create and manage learning content.",
  achievements: [
    "Developed responsive user interfaces using React and Tailwind CSS",
    "Built backend APIs using Node.js and Express.js",
    "Integrated MongoDB for course and user data management",
    "Implemented authentication and role-based access using Clerk",
    "Worked on course chapters, video lectures, and learning content",
    "Contributed to quizzes and student learning progress features"
  ],
  },
];

const education = [
  {
    degree: "B.Sc. in Software Engineering",
    school: "Wollo University",
    period: "2021 – Present",
    description: "Focused on core software engineering principles, algorithms, data structures, and database systems.",
  },
  {
    degree: "Full Stack Web Development",
    school: "Independent Study",
    period: "2022 – Present",
    description: "Mastery of MERN stack, Django REST Framework, and Cloud deployment strategies.",
  },
];

export default function ExperienceEducation() {
  return (
    <section id="experience" className="relative overflow-hidden bg-[var(--bg-secondary)] px-6 py-16 transition-colors duration-300 md:py-24">
      
      {/* Background Decorative Element */}
      <div className="absolute right-0 top-0 -z-10 h-1/3 w-1/3 rounded-full bg-gradient-to-bl from-indigo-300/20 to-transparent blur-[120px] dark:from-indigo-500/10" />

      <div className="mx-auto max-w-[1440px] 3xl:max-w-[2000px]">
        
        {/* SMART & MODERN SECTION HEADER */}
        <div className="relative mb-24 flex flex-col items-center text-center">
          {/* Modern Floating Badge */}
          

          {/* Title with Kinetic Underline */}
          <div className="relative inline-block mb-6">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Career <span className="text-gradient-brand">Timeline</span><span className="text-indigo-600 dark:text-indigo-400">.</span>
            </h2>
            <Motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-400/20"
            />
          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* EXPERIENCE COLUMN */}
          <div className="lg:col-span-7 space-y-12">
            <div className="flex items-center gap-4 mb-12">
              <div className="rounded-2xl bg-slate-900 p-4 shadow-xl dark:bg-indigo-500">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white md:text-4xl">Experience</h3>
            </div>

            <div className="relative ml-6 space-y-16 border-l-2 border-indigo-200 pl-10 dark:border-indigo-400/25">
              {experiences.map((exp, index) => (
                <Motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute -left-[51px] top-2 h-5 w-5 rounded-full border-4 border-[var(--bg-secondary)] bg-indigo-600 shadow-sm transition-transform group-hover:scale-125 dark:bg-indigo-400" />
                  
                  <div className="card-surface rounded-[2rem] p-8 md:p-10">
                    <div className="flex flex-wrap justify-between items-start mb-6 gap-4">
                      <div>
                        <h4 className="mb-1 text-2xl font-black text-slate-900 dark:text-white">{exp.title}</h4>
                        <p className="text-lg font-bold text-indigo-600 dark:text-indigo-300">{exp.subtitle}</p>
                      </div>
                      <div className="flex flex-col items-start gap-2 text-sm font-bold text-slate-500 dark:text-slate-400 md:items-end">
                        <span className="flex items-center gap-2"><Calendar size={16} /> {exp.period}</span>
                        <span className="flex items-center gap-2"><MapPin size={16} /> {exp.location}</span>
                      </div>
                    </div>
                    
                    <p className="mb-8 leading-relaxed text-slate-600 dark:text-slate-300">{exp.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {exp.achievements.map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Motion.div>
              ))}
            </div>
          </div>

          {/* EDUCATION COLUMN */}
          <div className="lg:col-span-5 space-y-12">
            <div className="flex items-center gap-4 mb-12">
              <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-500 p-4 shadow-xl">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white md:text-4xl">Education</h3>
            </div>

            <div className="space-y-8">
              {education.map((edu, index) => (
                <Motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="card-surface rounded-[2rem] p-8 md:p-10 group"
                >
                  <span className="mb-4 inline-block rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1 text-[10px] font-black uppercase tracking-widest text-indigo-700 shadow-sm dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-200">
                    {edu.period}
                  </span>
                  <h4 className="mb-2 text-2xl font-black leading-tight text-slate-900 dark:text-white">
                    {edu.degree}
                  </h4>
                  <p className="mb-6 text-lg font-bold text-slate-500 transition-colors group-hover:text-indigo-600 dark:text-slate-400 dark:group-hover:text-indigo-300">
                    {edu.school}
                  </p>
                  <p className="leading-relaxed text-slate-600 dark:text-slate-300">
                    {edu.description}
                  </p>
                </Motion.div>
              ))}
              
              {/* Growth Callout */}
              <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-10 text-white shadow-2xl dark:bg-indigo-950/80">
                <div className="absolute -bottom-10 -right-10 h-40 w-40 bg-cyan-400 opacity-20 blur-3xl transition-transform duration-700 group-hover:scale-150" />
                <h5 className="text-xl font-black mb-2 relative z-10 flex items-center gap-2">
                  <Sparkles className="text-cyan-300" size={20} /> Continuous Growth
                </h5>
                <p className="relative z-10 text-sm text-slate-300 md:text-base">Currently exploring advanced Distributed Systems and AI-integrated web solutions.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}