import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Info, CheckCircle, Sparkles } from "lucide-react";

// Assuming assets are correctly mapped
import ecommerceImg from "../assets/ecomerce.png";
import jobportalImg from "../assets/jobportal.png";
import adminDashboardImg from "../assets/admindashboard.png";
import librarymanagementImg from "../assets/librarymanagement.png";
import elearningImg from "../assets/e-learning.png";

const projects = [
  {
    title: "Job Portal System",
    category: "Full Stack Web Application",
    description: "A modern job portal that connects job seekers and employers. Built to simplify hiring and job searching with secure authentication and a clean user experience.",
    features: ["Role-based authentication (Job Seeker & Employer)", "Job posting and application system", "Saved jobs and application tracking", "Company profile management"],
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Supabase"],
    codeLink: "https://github.com/Awokeatanaw/job-portal",
    liveLink: "https://awoke-job-portal.vercel.app",
    image: jobportalImg,
    color: "from-blue-600 to-indigo-600",
  },
  {
    title: "Job Portal Admin Dashboard",
    category: "Admin Panel & Analytics",
    description: "A dedicated admin system for monitoring and managing a job portal platform. Provides real-time insights into users, jobs, companies, and applications.",
    features: ["User & job management", "System analytics with charts", "Company and application tracking", "Secure admin authentication"],
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Recharts", "Supabase"],
    codeLink: "https://github.com/Awokeatanaw/portal-admin-master",
    liveLink: "https://portal-admin-master.vercel.app/",
    image: adminDashboardImg,
    color: "from-purple-600 to-pink-600",
  },
  {
    title: "E-Commerce Platform",
    category: "Full Stack Web Application",
    description: "A secure and scalable e-commerce system that allows users to shop online with Stripe and Chapa payments, while admins manage products and orders efficiently.",
    features: ["Product browsing & cart system", "Stripe and Chapa payment integration", "Order tracking & status updates", "Admin product and order management"],
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Stripe", "Chapa"],
    codeLink: "https://github.com/Awokeatanaw/ecommerce-app",
    liveLink: "https://ecommerce-demo.vercel",
    image: ecommerceImg,
    color: "from-orange-500 to-rose-600",
  },
  {
    title: "Library Management System",
    category: "Full Stack Web Application",
    description: "A role-based library management platform that enables users to borrow books, librarians to manage transactions, and admins to control the system efficiently.",
    features: ["Role-based access (User, Librarian, Admin)", "Book borrowing & tracking system", "Secure authentication with JWT", "Admin and librarian management tools"],
    tech: ["React", "Tailwind CSS", "Django", "Django REST Framework", "SQLite", "JWT"],
    codeLink: "https://github.com/Awokeatanaw/library-management-system",
    liveLink: "https://library-management-demo.vercel",
    image: librarymanagementImg,
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "E-Learning Platform",
    category: "Full Stack Web Application",
    description: "A full-stack e-learning platform where students can enroll in courses, watch video lectures, take quizzes, track learning progress, and earn certificates. Educators can create and manage courses, chapters, and lessons.",
    features: [
      "Student and educator role-based access",
      "Course creation and management",
      "Video lectures and course chapters",
      "Interactive quizzes and question banks",
      "Student progress tracking",
      "Course ratings and reviews",
      "Certificates of completion",
      "Authentication with Clerk",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Clerk"],
    codeLink: "https://github.com/Awokeatanaw/E-learning.git",
    liveLink: "https://e-learning-demo.vercel.app",
    image: elearningImg,
    color: "from-indigo-500 to-purple-600",
  },
];

function ProjectCard({ project }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative group overflow-hidden rounded-[2.5rem] bg-white border border-gray-100 shadow-xl aspect-video">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-[2px]">
          <a href={project.liveLink} target="_blank" rel="noreferrer" className="p-4 bg-white rounded-full text-gray-900 hover:scale-110 transition-transform shadow-xl">
            <ExternalLink className="w-6 h-6" />
          </a>
          <a href={project.codeLink} target="_blank" rel="noreferrer" className="p-4 bg-gray-900 rounded-full text-white hover:scale-110 transition-transform shadow-xl">
            <Github className="w-6 h-6" />
          </a>
        </div>
      </div>

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="flex items-center justify-center gap-2 py-3 px-6 bg-white border border-gray-200 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-all shadow-sm active:scale-95"
      >
        <Info className={`w-5 h-5 transition-transform duration-300 ${showDetails ? "rotate-180 text-purple-600" : ""}`} />
        {showDetails ? "Hide Project Details" : "View Project Details"}
      </button>

      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-inner space-y-6">
              <div className="flex flex-col gap-1">
                <p className="text-xs font-black text-purple-600 uppercase tracking-[0.2em]">{project.category}</p>
                <h3 className="text-2xl font-black text-gray-900 tracking-tight">{project.title}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">{project.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((f) => (
                  <div key={f} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" /> {f}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 bg-purple-50 rounded-lg text-[10px] font-black text-purple-600 uppercase border border-purple-100">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-12 bg-[#fdf4ff] px-6 overflow-hidden">
      <div className="max-w-[1440px] 3xl:max-w-[1800px] mx-auto">
        
        {/* SMART & MODERN HEADER */}
        <div className="relative mb-24 flex flex-col items-center text-center">
          {/* Floating Glass Badge */}
      

          {/* Title with Kinetic Underline */}
          <div className="relative inline-block mb-6">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Works</span><span className="text-purple-600">.</span>
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 bg-gradient-to-r from-purple-600/40 to-transparent rounded-full"
            />
          </div>

          <p className="text-lg md:text-xl text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            Exploring the intersection of <span className="text-gray-900 font-bold">clean design</span> and <span className="text-gray-900 font-bold">complex logic.</span>
          </p>
        </div>

        {/* PROJECTS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-20">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>

        {/* GITHUB CTA */}
        <div className="mt-12 text-center">
          <motion.a
            href="https://github.com/Awokeatanaw"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -5 }}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gray-900 text-white font-black hover:bg-purple-600 transition-all shadow-xl active:scale-95"
          >
            <Github className="w-6 h-6" /> Visit My GitHub
          </motion.a>
        </div>
      </div>
    </section>
  );
}