import { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Info, CheckCircle } from "lucide-react";

// Assuming assets are correctly mapped
import ecommerceImg from "../assets/ecomerce.png";
import jobportalImg from "../assets/jobportal.png";
import adminDashboardImg from "../assets/admindashboard.png";
import librarymanagementImg from "../assets/librarymanagement.png";
import elearningImg from "../assets/e-learning.png";
import recipeImg from "../assets/recipe-app.png";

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
    title: "TasteVilla Recipe Community",
    category: "Full Stack Web Application",
    description: "A modern recipe-sharing platform that helps users discover dishes, share recipes, save favorites, and interact with a growing cooking community.",
    features: ["Recipe creation, editing, deletion, and image uploads","Advanced recipe search and category filtering","Ratings, comments, saved recipes, and view tracking","Community profiles and user dashboards","Role-based authentication and admin management"],
    tech: ["Next.js","React","TypeScript","Tailwind CSS","Prisma","PostgreSQL","NextAuth.js","Zod","React Hook Form","Lucide React"],
    codeLink: "https://github.com/Awokeatanaw/recipe-app",
    liveLink: "",
    image: recipeImg,
    color: "from-green-600 to-emerald-600",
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
      <div className="relative group aspect-video overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900 dark:shadow-black/20">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-[2px]">
          <a href={project.liveLink} target="_blank" rel="noreferrer" aria-label={`Open live ${project.title}`} className="rounded-full bg-white p-4 text-slate-900 shadow-xl transition-transform hover:scale-110">
            <ExternalLink className="w-6 h-6" />
          </a>
          <a href={project.codeLink} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source code`} className="rounded-full bg-slate-900 p-4 text-white shadow-xl transition-transform hover:scale-110">
            <Github className="w-6 h-6" />
          </a>
        </div>
      </div>

      <div className="px-1">
        <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">{project.category}</p>
        <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-2xl">{project.title}</h3>
      </div>

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-6 py-3 font-bold text-slate-700 shadow-sm transition-all hover:border-indigo-300 hover:bg-indigo-50/70 hover:text-indigo-700 active:scale-95 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-400/10 dark:hover:text-indigo-200"
      >
        <Info className={`h-5 w-5 transition-transform duration-300 ${showDetails ? "rotate-180 text-indigo-600 dark:text-indigo-300" : ""}`} />
        {showDetails ? "Hide Project Details" : "View Project Details"}
      </button>

      <AnimatePresence>
        {showDetails && (
          <Motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="card-surface space-y-6 rounded-3xl p-8">
              <div className="flex flex-col gap-1">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-300">{project.category}</p>
                <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">{project.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 md:text-base">{project.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((f) => (
                  <div key={f} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" /> {f}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tech.map((t) => (
                  <span key={t} className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1 text-[10px] font-black uppercase text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="overflow-hidden bg-[var(--bg-primary)] px-6 py-16 transition-colors duration-300 md:py-20">
      <div className="max-w-[1440px] 3xl:max-w-[1800px] mx-auto">
        
        {/* SMART & MODERN HEADER */}
        <div className="relative mb-24 flex flex-col items-center text-center">
          {/* Floating Glass Badge */}
      

          {/* Title with Kinetic Underline */}
          <div className="relative inline-block mb-6">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Featured <span className="text-gradient-brand">Works</span><span className="text-indigo-600 dark:text-indigo-400">.</span>
            </h2>
            <Motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 rounded-full bg-gradient-to-r from-indigo-600/40 to-transparent"
            />
          </div>

          <p className="text-lg md:text-xl font-medium leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Exploring the intersection of <span className="font-bold text-slate-900 dark:text-white">clean design</span> and <span className="font-bold text-slate-900 dark:text-white">complex logic.</span>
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
          <Motion.a
            href="https://github.com/Awokeatanaw"
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -5 }}
            className="inline-flex items-center gap-3 rounded-2xl bg-slate-900 px-10 py-5 font-black text-white shadow-xl transition-all hover:bg-indigo-600 active:scale-95 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            <Github className="w-6 h-6" /> Visit My GitHub
          </Motion.a>
        </div>
      </div>
    </section>
  );
}