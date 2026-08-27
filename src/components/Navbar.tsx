import React, { useState } from 'react';
import { Phone, ArrowRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleConsultation = () => {
    setIsMobileMenuOpen(false);
    onOpenConsultation();
  };

  return (
    <header className="sticky top-0 z-50 bg-[#121E2B] text-[#F7F3EA] border-b border-white/10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Layout */}
        <div className="h-16 sm:h-18 flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#top"
            id="brand-logo-link"
            className="flex items-center gap-2 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59A3F] rounded py-1"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-[#C59A3F] text-[#121E2B] font-mono font-bold text-xs sm:text-sm flex items-center justify-center -rotate-2 group-hover:rotate-0 transition-transform shadow-sm">
              SSC
            </div>
            <span className="font-serif font-semibold text-base sm:text-lg lg:text-xl text-[#F7F3EA] tracking-tight group-hover:text-white transition-colors">
              <span className="hidden sm:inline">Stay Sell Claim</span>
              <span className="sm:hidden">SSC</span>
            </span>
          </a>

          {/* Desktop Action Area */}
          <div className="hidden sm:flex items-center gap-4 lg:gap-6">
            <a
              href="tel:0000000000"
              id="nav-phone-link"
              className="flex items-center gap-2 text-xs lg:text-sm font-mono text-[#F7F3EA]/90 hover:text-white transition-colors py-2 px-2.5 rounded hover:bg-white/5"
            >
              <Phone className="w-4 h-4 lg:w-4 lg:h-4 text-[#C59A3F]" />
              <span className="hidden lg:inline">(404) 590-2664</span>
              <span className="lg:hidden">Call</span>
            </a>

            <button
              onClick={onOpenConsultation}
              id="nav-consultation-btn"
              className="inline-flex items-center gap-2 bg-[#C59A3F] hover:bg-[#A67C29] text-[#121E2B] font-semibold text-xs lg:text-sm px-4 lg:px-5 py-2.5 rounded shadow-sm hover:shadow transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>Free Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 hidden lg:inline" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="sm:hidden flex items-center justify-center w-10 h-10 rounded hover:bg-white/10 transition-colors"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-[#C59A3F]" />
            ) : (
              <Menu className="w-5 h-5 text-[#F7F3EA]" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden pb-4 border-t border-white/10">
            <div className="flex flex-col gap-3 pt-4">
              <a
                href="tel:0000000000"
                className="flex items-center gap-2 text-sm font-mono text-[#F7F3EA]/90 hover:text-white transition-colors py-2 px-3 rounded hover:bg-white/5"
              >
                <Phone className="w-4 h-4 text-[#C59A3F]" />
                <span>(404) 590-2664</span>
              </a>
              <button
                onClick={handleConsultation}
                className="flex items-center justify-center gap-2 w-full bg-[#C59A3F] hover:bg-[#A67C29] text-[#121E2B] font-semibold text-sm px-4 py-2.5 rounded shadow-sm hover:shadow transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
