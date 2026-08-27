import React from 'react';
import { ShieldCheck, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0D1620] text-slate-400 py-8 sm:py-10 md:py-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Legal Disclaimer & Copyright */}
        <div className="pt-4 sm:pt-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 sm:gap-4 text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
          <div className="max-w-3xl">
            <p className="mb-1.5 sm:mb-2 text-slate-400">
              <span className="font-semibold text-slate-300">Disclaimer:</span> This page is for general information only and does not constitute legal or financial advice. Every property and county process is different — a free consultation will confirm what applies to your situation. No attorney-client relationship is formed until a separate written agreement is signed.
            </p>
            <p className="text-slate-500 text-xs">
              © {new Date().getFullYear()} Stay Sell Claim. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono flex-shrink-0 text-slate-400 whitespace-nowrap">
            <ShieldCheck className="w-4 h-4 text-[#C59A3F] flex-shrink-0" />
            <span>Verified Relief Platform</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
