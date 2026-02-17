import { motion } from "framer-motion";
import myphoto from "../assets/myphoto.jpg";
import { Sparkles, Zap, Shield, Rocket } from "lucide-react";

export default function About() {
  const highlights = [
    { icon: <Zap size={24} className="text-yellow-500" />, title: "Fast Performance", desc: "Optimized for speed" },
    { icon: <Shield size={24} className="text-emerald-500" />, title: "Secure by Design", desc: "Top-tier protection" },
    { icon: <Rocket size={24} className="text-blue-500" />, title: "Scalable Code", desc: "Built for growth" },
  ];

  return (
    <section id="about" className="relative w-full bg-[#fdf4ff] py-12 md:py-12 px-6 overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-100/40 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 -z-10" />

      <div className="max-w-6xl mx-auto">
        
        {/* SMART & MODERN HEADER */}
        <div className="relative mb-20 flex flex-col items-center text-center">
          <div className="relative inline-block mb-6">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">Me</span><span className="text-purple-600">.</span>
            </h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-2 left-0 h-1.5 bg-gradient-to-r from-purple-600 to-pink-500/20 rounded-full"
            />
          </div>

          <p className="text-lg md:text-xl text-gray-500 font-medium max-w-2xl mx-auto leading-relaxed">
            A developer who balances <span className="text-gray-900 font-bold">architectural rigor</span> with a passion for <span className="text-gray-900 font-bold">seamless user experiences.</span>
          </p>
        </div>

        {/* MIDDLE ROW: BIO & IMAGE */}
        <div className="flex flex-col md:flex-row gap-8 items-stretch mb-12">
          
          {/* Main Content Box */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-[2] bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-10 lg:p-14 flex flex-col justify-center relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-purple-100 transition-colors duration-700" />
            
            <div className="space-y-6 text-gray-500 text-lg md:text-xl leading-relaxed relative z-10">
              <p>
                I design and build modern, scalable web applications with a strong focus on <span className="text-gray-900 font-bold">clean user interfaces</span>, <span className="text-gray-900 font-bold">secure backend architecture</span>, and <span className="text-gray-900 font-bold">high-performance APIs</span>. My goal is to create digital solutions that are efficient, user-friendly, and production-ready.
              </p>
              <p>
                I specialize in full-stack development using the <span className="italic font-medium text-gray-700">MERN ecosystem</span> and complementary technologies such as <span className="italic font-medium text-gray-700">Django</span> and <span className="italic font-medium text-gray-700">PostgreSQL</span>. I enjoy transforming complex ideas into intuitive, real-world software products.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <span className="px-4 py-2 rounded-xl bg-purple-50 text-purple-700 text-sm font-black border border-purple-100 uppercase tracking-tighter">Full-Stack Developer</span>
                <span className="px-4 py-2 rounded-xl bg-pink-50 text-pink-700 text-sm font-black border border-pink-100 uppercase tracking-tighter">Solution Architect</span>
              </div>
            </div>
          </motion.div>

          {/* Profile Image Box */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 max-w-[320px] bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-3 self-center md:self-auto"
          >
            <div className="aspect-square w-full rounded-[2.1rem] overflow-hidden relative group">
              <img 
                src={myphoto} 
                alt="Awoke Atanaw" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </motion.div>
        </div>

        {/* BOTTOM ROW: FEATURE HIGHLIGHTS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/60 backdrop-blur-sm p-8 rounded-[2.2rem] border border-gray-100 flex items-center gap-5 hover:bg-white transition-all shadow-sm hover:shadow-md group"
            >
              <div className="p-4 bg-gray-50 rounded-2xl group-hover:bg-white group-hover:shadow-inner transition-all duration-500">
                {item.icon}
              </div>
              <div>
                <h4 className="font-black text-gray-900 tracking-tight">{item.title}</h4>
                <p className="text-sm text-gray-500 font-medium">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
