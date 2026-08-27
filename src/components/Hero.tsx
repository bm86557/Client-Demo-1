import React from 'react';
import { ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { PathTabs } from './PathTabs';

interface HeroProps {
  onOpenConsultation: () => void;
  activePath: string;
  onSelectPath: (path: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, activePath, onSelectPath }) => {
  return (
    <header className="relative bg-[#121E2B] text-[#F7F3EA] overflow-visible" id="top">
      {/* Background Graphic & Subtle Atmospheric Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-90 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(100deg, rgba(14, 23, 34, 0.94) 0%, rgba(14, 23, 34, 0.82) 40%, rgba(14, 23, 34, 0.50) 75%, rgba(14, 23, 34, 0.35) 100%),
            url('/web4.webp')
          `,
          backgroundPosition: 'center 35%'
        }}
        role="img"
        aria-label="A house key being handed over as cash is exchanged in front of a home, representing the choice between staying, selling, or reclaiming funds"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-12 sm:pt-16 md:pt-20 pb-24 sm:pb-28 md:pb-32 lg:pb-36">
          <div className="max-w-3xl">
            {/* Official Notice Stamp */}
            <div className="inline-block px-3 sm:px-4 py-1.5 bg-[#C59A3F] text-[#121E2B] text-xs font-mono font-bold tracking-widest uppercase rounded shadow-md mb-4 sm:mb-6 transform -rotate-1 hover:rotate-0 transition-transform">
              Notice regarding your property
            </div>

            {/* Hero Heading with Fraunces serif */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-[#F7F3EA] tracking-tight leading-tight mb-4 sm:mb-6 text-balance">
              Behind on Taxes? Lost a Property?<br className="hidden sm:inline" />
              We Help Homeowners{' '}
              <span className="text-[#4ADE80] font-normal underline decoration-[#4ADE80]/30 decoration-2 underline-offset-4">Stay</span>,{' '}
              <span className="text-[#FBBF24] font-normal underline decoration-[#FBBF24]/30 decoration-2 underline-offset-4">Sell</span>, or{' '}
              <span className="text-[#FB7185] font-normal underline decoration-[#FB7185]/30 decoration-2 underline-offset-4">Reclaim</span>{' '}
              — at <span className="text-[#FBBF24] font-bold">$0 Out of Pocket</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-[#F7F3EA]/85 leading-relaxed max-w-2xl mb-6 sm:mb-8 font-normal text-balance">
              Whether you&apos;re fighting to keep your property, ready to move on, or trying to claim money left behind — we&apos;re on your side. Our team handles everything, including legal support. You don&apos;t pay a dime upfront.
            </p>

            {/* Action Row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <button
                onClick={onOpenConsultation}
                id="hero-primary-cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-6 lg:px-7 py-3 sm:py-3.5 lg:py-4 bg-[#C59A3F] hover:bg-[#A67C29] active:bg-[#9A7022] text-[#121E2B] font-bold text-sm sm:text-base rounded shadow-md hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer group"
              >
                <span className="text-balance">Get Help Now — Free Consultation</span>
                <ArrowRight className="w-4 h-4 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform text-[#121E2B] flex-shrink-0" />
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="flex flex-wrap items-center gap-y-2 sm:gap-y-3 gap-x-4 sm:gap-x-6 text-xs sm:text-sm font-mono text-[#F7F3EA]/75">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#4ADE80] flex-shrink-0" />
                No upfront fees
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#FBBF24] flex-shrink-0" />
                No obligation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#93C5FD] flex-shrink-0" />
                100% Confidential
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Path Tabs Bar Overlap */}
      <PathTabs activePath={activePath} onSelectPath={onSelectPath} />
    </header>
  );
};
