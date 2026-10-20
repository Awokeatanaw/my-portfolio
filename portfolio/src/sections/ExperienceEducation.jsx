import { motion } from "framer-motion";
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
    <section id="experience" className="relative py-20 md:py-32 px-6 bg-[#fdf4ff] overflow-hidden">
      
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-purple-100/50 to-transparent rounded-full blur-[120px] -z-10" />

      <div className="mx-auto max-w-[1440px] 3xl:max-w-[2000px]">
        
        {/* SMART & MODERN SECTION HEADER */}
        <div className="relative mb-24 flex flex-col items-center text-center">
          {/* Modern Floating Badge */}
          

          {/* Title with Kinetic Underline */}
          <div className="relative inline-block mb-6">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900">
              Career <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Timeline</span><span className="text-purple-600">.</span>
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 bg-gradient-to-r from-purple-600 to-pink-500/20 rounded-full"
            />
          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* EXPERIENCE COLUMN */}
          <div className="lg:col-span-7 space-y-12">
            <div className="flex items-center gap-4 mb-12">
              <div className="p-4 rounded-2xl bg-gray-900 shadow-xl">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">Experience</h3>
            </div>

            <div className="relative border-l-2 border-gray-200 ml-6 pl-10 space-y-16">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute -left-[51px] top-2 w-5 h-5 rounded-full border-4 border-white bg-purple-600 shadow-sm transition-transform group-hover:scale-125" />
                  
                  <div className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="flex flex-wrap justify-between items-start mb-6 gap-4">
                      <div>
                        <h4 className="text-2xl font-black text-gray-900 mb-1">{exp.title}</h4>
                        <p className="text-lg font-bold text-purple-600">{exp.subtitle}</p>
                      </div>
                      <div className="flex flex-col items-start md:items-end gap-2 text-sm font-bold text-gray-400">
                        <span className="flex items-center gap-2"><Calendar size={16} /> {exp.period}</span>
                        <span className="flex items-center gap-2"><MapPin size={16} /> {exp.location}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-500 mb-8 leading-relaxed">{exp.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {exp.achievements.map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* EDUCATION COLUMN */}
          <div className="lg:col-span-5 space-y-12">
            <div className="flex items-center gap-4 mb-12">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 shadow-xl">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">Education</h3>
            </div>

            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-[2.5rem] p-8 md:p-10 border border-transparent hover:border-purple-200 hover:bg-white transition-all duration-500 group"
                >
                  <span className="inline-block px-4 py-1 rounded-full bg-white text-purple-600 text-[10px] font-black mb-4 shadow-sm uppercase tracking-widest">
                    {edu.period}
                  </span>
                  <h4 className="text-2xl font-black text-gray-900 mb-2 leading-tight">
                    {edu.degree}
                  </h4>
                  <p className="text-lg font-bold text-gray-400 mb-6 group-hover:text-purple-500 transition-colors">
                    {edu.school}
                  </p>
                  <p className="text-gray-500 leading-relaxed">
                    {edu.description}
                  </p>
                </motion.div>
              ))}
              
              {/* Growth Callout */}
              <div className="p-10 rounded-[2.5rem] bg-gray-900 text-white relative overflow-hidden group shadow-2xl">
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500 opacity-20 blur-3xl group-hover:scale-150 transition-transform duration-700" />
                <h5 className="text-xl font-black mb-2 relative z-10 flex items-center gap-2">
                  <Sparkles className="text-purple-400" size={20} /> Continuous Growth
                </h5>
                <p className="text-gray-400 text-sm md:text-base relative z-10">Currently exploring advanced Distributed Systems and AI-integrated web solutions.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}