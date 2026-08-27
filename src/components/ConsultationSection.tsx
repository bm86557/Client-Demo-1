import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

interface ConsultationSectionProps {
  initialPath?: 'stay' | 'sell' | 'reclaim' | 'unsure';
}

export const ConsultationSection: React.FC<ConsultationSectionProps> = ({ initialPath = 'unsure' }) => {
  return (
    <section id="consult" className="relative bg-[#121E2B] text-[#F7F3EA] py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden border-t border-white/10">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/4 w-[300px] h-[200px] sm:w-[500px] sm:h-[300px] bg-[#1F6F5C]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[200px] sm:w-[500px] sm:h-[300px] bg-[#C59A3F]/15 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10 md:mb-12">
          <span className="inline-block text-xs font-mono font-bold tracking-widest uppercase text-[#C59A3F] mb-3 sm:mb-4">
            Whichever path is yours
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-[#F7F3EA] tracking-tight leading-tight mb-4 sm:mb-5 text-balance">
            This process can feel overwhelming. Let our team of experienced professionals and attorneys guide you, fight for you, and recover what&apos;s rightfully yours.
          </h2>

          <p className="text-sm sm:text-base text-[#F7F3EA]/85 max-w-2xl mx-auto leading-relaxed font-sans">
            Tell us what&apos;s happening with your property — we&apos;ll listen, review your situation, and lay out every option available to you. There&apos;s no cost and no obligation to start.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
          <a
            href="tel:0000000000"
            className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 lg:px-7 py-3 sm:py-3.5 lg:py-4 bg-[#C59A3F] hover:bg-[#A67C29] active:bg-[#9A7022] text-[#121E2B] font-bold text-sm sm:text-base rounded shadow transition-all cursor-pointer active:scale-[0.98]"
          >
            <span className="text-balance">Book Your Free Consultation Now</span>
            <ArrowRight className="w-4 h-4 flex-shrink-0" />
          </a>
        </div>

        {/* Tagline footer */}
        <div className="text-center mt-8 sm:mt-10">
          <p className="font-mono text-xs sm:text-sm tracking-wide text-[#C59A3F] font-medium text-balance">
            Our goal: Solutions that protect you and your family&apos;s future.
          </p>
        </div>

        {/* Direct Call Link */}
        {/* <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-2 text-slate-300">
            <Phone className="w-3.5 h-3.5 text-[#C59A3F]" />
            Prefer to speak directly with an advocate?
          </span>
          <a
            href="tel:0000000000"
            className="inline-flex items-center gap-1.5 text-[#C59A3F] font-bold hover:underline"
          >
            Call (000) 000-0000
          </a>
        </div> */}
      </div>
    </section>
  );
};
