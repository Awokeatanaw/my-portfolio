import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Database, Code2, Globe, Cpu } from "lucide-react";

const CubeFace = ({ children, transformClass, borderClass }) => (
  <div className={`absolute w-28 h-28 md:w-40 md:h-40 rounded-[1.5rem] flex flex-col items-center justify-center bg-white shadow-cube border-[3px] transition-all duration-500 ${transformClass} ${borderClass}`}>
    {children}
  </div>
);
export default function Hero() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="home" className="relative min-h-screen w-full flex items-center bg-[#fdf4ff] overflow-hidden px-6 lg:px-16 mb-4">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-gradient-to-l from-purple-50/50 to-transparent -z-10" />
      
      <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[0.3fr_0.7fr] gap-6 lg:gap-10 items-center">
        
        {/* LEFT SIDE (30% WIDTH) - CUBE WITH HOVER PAUSE */}
        <div className="flex justify-center lg:justify-start perspective-[1200px] order-2 lg:order-1 lg:pr-4">
          {/* ADDED: hover:[animation-play-state:paused] and cursor-pointer */}
          <div className="relative w-28 h-28 md:w-40 md:h-40 [transform-style:preserve-3d] animate-spin-slow hover:[animation-play-state:paused] cursor-pointer">
            
            {/* Front: MongoDB */}
            <CubeFace 
              borderClass="border-green-400" 
              transformClass="[transform:rotateY(0deg)_translateZ(70px)] md:[transform:rotateY(0deg)_translateZ(100px)]"
            >
              <Database className="text-green-500 mb-1 w-5 h-5 md:w-7 md:h-7" />
              <span className="text-gray-900 font-black text-[10px] md:text-xs">MongoDB</span>
            </CubeFace>

            {/* Back: React */}
            <CubeFace 
              borderClass="border-blue-400" 
              transformClass="[transform:rotateY(180deg)_translateZ(70px)] md:[transform:rotateY(180deg)_translateZ(110px)]"
            >
              <Globe className="text-blue-500 mb-1 w-5 h-5 md:w-7 md:h-7" />
              <span className="text-gray-900 font-black text-[10px] md:text-xs">React</span>
            </CubeFace>

            {/* Right: Express */}
            <CubeFace 
              borderClass="border-purple-400" 
              transformClass="[transform:rotateY(90deg)_translateZ(70px)] md:[transform:rotateY(90deg)_translateZ(100px)]"
            >
              <Code2 className="text-purple-500 mb-1 w-5 h-5 md:w-7 md:h-7" />
              <span className="text-gray-900 font-black text-[10px] md:text-xs">Express.js</span>
            </CubeFace>

            {/* Left: Node */}
            <CubeFace 
              borderClass="border-emerald-500" 
              transformClass="[transform:rotateY(-90deg)_translateZ(70px)] md:[transform:rotateY(-90deg)_translateZ(100px)]"
            >
              <Cpu className="text-emerald-600 mb-1 w-5 h-5 md:w-7 md:h-7" />
              <span className="text-gray-900 font-black text-[10px] md:text-xs">Node.js</span>
            </CubeFace>

            {/* TOP FACE: MERN STACK */}
            <div className="absolute w-28 h-28 md:w-40 md:h-40 rounded-[1.5rem] bg-white flex flex-col items-center justify-center border-[3px] border-purple-200 shadow-cube [transform:rotateX(90deg)_translateZ(70px)] md:[transform:rotateX(90deg)_translateZ(100px)]">
              <span className="text-black font-black text-xs md:text-lg tracking-widest leading-none">MERN</span>
              <span className="text-black font-bold text-[10px] md:text-sm tracking-[0.3em] mt-1 opacity-70">STACK</span>
            </div>

            {/* Bottom Face */}
            <div className="absolute w-28 h-28 md:w-40 md:h-40 rounded-[1.5rem] bg-gray-50 [transform:rotateX(-90deg)_translateZ(70px)] md:[transform:rotateX(-90deg)_translateZ(100px)]" />
          </div>
        </div>

        {/* RIGHT SIDE (70% WIDTH) - CONTENT */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="text-center lg:text-left order-1 lg:order-2"
        >
          {/* ... Rest of your content stays the same ... */}
          <motion.div variants={fadeUp} className="mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 text-purple-600 font-bold tracking-widest uppercase text-[10px] md:text-xs border border-purple-100 shadow-sm">
               Hi, I'm Awoke Atanaw
            </span>
          </motion.div>

          <motion.h1 
            variants={fadeUp}
            className="text-3xl md:text-5xl 2xl:text-6xl font-black text-gray-900 leading-[1.05] tracking-tighter mb-8"
          >
            Full-Stack MERN  <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400">
              Web Developer.
            </span>
          </motion.h1>

          <motion.p 
            variants={fadeUp}
            className="text-gray-500 text-base md:text-xl max-w-2xl mx-auto lg:mx-0 mb-12 leading-relaxed"
          >
            I build modern, scalable web applications using the MERN stack. Focused on clean UI <span className="text-gray-900 font-bold underline decoration-purple-300">secure backend architecture</span> and high-performance APIs.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
            <a
              href="#projects"
              className="group flex items-center gap-3 px-10 py-4 bg-gray-900 text-white rounded-2xl font-bold text-base hover:bg-purple-600 transition-all shadow-xl active:scale-95"
            >
              Explore My Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-10 py-4 bg-white border-2 border-gray-100 rounded-2xl font-bold text-base text-gray-600 hover:border-purple-600 hover:text-purple-600 transition-all active:scale-95"
            >
              Let's Talk
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}