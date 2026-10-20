import { Menu, X, Code2, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";

function getInitialTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => setTheme((current) => current === "dark" ? "light" : "dark");
  const handleLinkClick = () => setOpen(false);
  const navLinks = ["About", "Skills", "Projects", "Experience", "Contact"];
  const linkClass =
    "relative text-sm font-semibold tracking-tight text-slate-600 transition-colors duration-300 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-300 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-indigo-500 after:to-cyan-400 after:transition-all hover:after:w-full";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/70 bg-white/80 py-3 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/75"
          : "border-transparent bg-transparent py-5"
      }`}
    >
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12">
        <a href="#home" className="group flex items-center gap-3" onClick={handleLinkClick}>
          <div className="rounded-xl bg-slate-900 p-2 shadow-lg shadow-indigo-950/15 transition-colors duration-300 group-hover:bg-indigo-600 dark:bg-indigo-500 dark:group-hover:bg-indigo-400">
            <Code2 className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Awoke<span className="text-indigo-600 dark:text-indigo-400">.</span>
          </span>
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "")}`}
              className={linkClass}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="rounded-xl border border-slate-200 bg-white/70 p-3 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="#contact"
            className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-950/10 transition hover:bg-indigo-600 active:scale-95 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            Let's Talk
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="rounded-xl border border-slate-200 bg-white/70 p-2.5 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="rounded-xl p-2 text-slate-800 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10"
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <Motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="absolute inset-x-0 top-full border-b border-slate-200 bg-white/95 px-8 py-8 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/95 lg:hidden"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "")}`}
                  className="text-lg font-bold tracking-tight text-slate-800 transition-colors hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-300"
                  onClick={handleLinkClick}
                >
                  {item}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 rounded-xl bg-slate-900 px-6 py-3 text-center font-bold text-white transition hover:bg-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                onClick={handleLinkClick}
              >
                Let's Talk
              </a>
            </nav>
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
