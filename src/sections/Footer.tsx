import { Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-white/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="text-2xl font-bold text-white hover:text-[#d0ff59] transition-colors"
            >
              VR
            </a>
            <span className="text-[#808080]">|</span>
            <p className="text-[#808080] text-sm">
              {currentYear} Varun Reddy. All rights reserved.
            </p>
          </div>

          {/* Made with love */}
          <p className="text-[#808080] text-sm flex items-center gap-2">
            Crafted with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using React & Tailwind
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#808080] hover:text-[#d0ff59] transition-colors group"
          >
            <span className="text-sm">Back to top</span>
            <div className="w-8 h-8 rounded-full bg-[#111] flex items-center justify-center group-hover:bg-[#d0ff59]/10 transition-colors">
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>

        {/* Quick Links */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-6">
          {['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-[#808080] hover:text-[#d0ff59] text-sm transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
