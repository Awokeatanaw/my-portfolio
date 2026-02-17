import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#fdf4ff] text-gray-600 py-12 px-6">
      <div className="max-w-6xl mx-auto border-t border-gray-200 ">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* LEFT: COPYRIGHT */}
          <p className="text-sm md:text-base font-medium tracking-tight">
            © {currentYear} Awoke Atanaw. All rights reserved.
          </p>

          {/* RIGHT: CREDITS */}
          <div className="flex items-center gap-2 text-sm md:text-base font-medium">
            <span>Designed & Built with</span>
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500 animate-pulse" />
            <span className="text-gray-600">in Ethiopia</span>
          </div>
          
        </div>
      </div>
    </footer>
  );
}