import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 dark:bg-[#090d16] text-slate-600 dark:text-slate-400 py-12 px-6 border-t border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* LEFT: COPYRIGHT */}
          <p className="text-sm md:text-base font-medium tracking-tight text-slate-600 dark:text-slate-400">
            © {currentYear} Awoke Atanaw. All rights reserved.
          </p>

          {/* RIGHT: CREDITS */}
          <div className="flex items-center gap-2 text-sm md:text-base font-medium">
            <span>Designed & Built with</span>
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
            <span className="text-slate-700 dark:text-slate-300 font-semibold">in Ethiopia</span>
          </div>
          
        </div>
      </div>
    </footer>
  );
}