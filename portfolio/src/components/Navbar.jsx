import { Menu, X, Code2 } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass =
    "relative text-sm 3xl:text-2xl font-bold tracking-tight text-gray-600 transition-all duration-300 hover:text-purple-600 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-purple-600 after:to-pink-600 after:transition-all hover:after:w-full";

  const handleLinkClick = () => setOpen(false);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled 
          ? "bg-[#fdf4ff]/80 backdrop-blur-xl py-4 3xl:py-8 shadow-lg shadow-gray-100/50 border-b border-gray-100" 
          : "bg-transparent py-6 3xl:py-12"
      }`}
    >
      <div className="relative max-w-[1440px] 3xl:max-w-[2000px] mx-auto px-6 md:px-12 3xl:px-24 flex items-center justify-between">
        
        {/* LOGO */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="p-2 3xl:p-4 bg-gray-900 rounded-xl group-hover:bg-purple-600 transition-colors duration-300 shadow-xl">
            <Code2 className="text-white w-6 h-6 3xl:w-10 3xl:h-10" />
          </div>
          <span className="text-2xl 3xl:text-5xl font-black tracking-tighter text-gray-900">
            Awoke<span className="text-purple-600">.</span>
          </span>
        </a>

        {/* DESKTOP NAV — CENTERED */}
        <nav className="hidden lg:flex items-center gap-10 3xl:gap-20 absolute left-1/2 -translate-x-1/2">
          {[ "About", "Skills", "Projects", "Experience"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "")}`}
              className={linkClass}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Hire Me CTA */}
        <a
          href="#contact"
          className="hidden lg:inline-block px-8 py-3 3xl:px-12 3xl:py-6 bg-gray-900 text-white text-sm 3xl:text-2xl font-bold rounded-xl hover:bg-purple-600 hover:scale-105 transition-all shadow-lg active:scale-95"
        >
          Let's Talk
        </a>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-gray-900 focus:outline-none"
        >
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[72px] lg:hidden bg-[#fdf4ff] z-[90] h-screen"
          >
            <div className="px-8 py-12 flex flex-col gap-8">
              {[ "About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "")}`}
                  className="text-xl font-black text-gray-900 hover:text-purple-600 transition-colors tracking-tighter"
                  onClick={handleLinkClick}
                >
                  {item}
                </a>
              ))}
              
              <div className="mt-10 pt-10 border-t border-gray-100">
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-4">Let's build something</p>
                <div className="h-2 w-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
