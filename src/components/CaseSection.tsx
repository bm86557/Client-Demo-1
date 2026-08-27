import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { PathInfo } from '../types';

interface CaseSectionProps {
  info: PathInfo;
  isReverse?: boolean;
  isAltBg?: boolean;
  onOpenConsultation: () => void;
}

export const CaseSection: React.FC<CaseSectionProps> = ({
  info,
  isReverse = false,
  isAltBg = false,
  onOpenConsultation,
}) => {
  // Theme color styling based on path
  const themeMap = {
    stay: {
      color: '#1F6F5C',
      bgLight: '#EEF6F3',
      borderLight: '#C8E3DA',
      bulletBg: 'bg-[#1F6F5C]',
    },
    sell: {
      color: '#A27526',
      bgLight: '#FBF6EC',
      borderLight: '#EBDCB9',
      bulletBg: 'bg-[#A27526]',
    },
    reclaim: {
      color: '#B54B32',
      bgLight: '#FCF1EE',
      borderLight: '#F4CFC6',
      bulletBg: 'bg-[#B54B32]',
    },
  };

  const theme = themeMap[info.id] || themeMap.stay;

  return (
    <section
      id={info.id}
      className={`py-12 sm:py-16 md:py-20 lg:py-24 border-b border-[#E5DDD0] transition-colors ${
        isAltBg ? 'bg-[#F2EDE4]' : 'bg-[#FAF8F5]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center`}>
          
          {/* Media Column */}
          <div className={`lg:col-span-6 ${isReverse ? 'lg:order-2' : 'lg:order-1'}`}>
            <div className="relative rounded-lg overflow-hidden shadow-md border border-[#E5DDD0] bg-white group">
              {/* Folder Tag overlay */}
              <div className="absolute top-3 sm:top-4 left-0 z-10 bg-[#121E2B] text-[#F7F3EA] font-mono text-xs font-semibold px-3 sm:px-4 py-1.5 rounded-r shadow">
                <span className="hidden sm:inline">{info.number} · {info.title}</span>
                <span className="sm:hidden">{info.number}</span>
              </div>

              {/* Image Container */}
              <div className="aspect-video sm:aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5] relative">
                <img
                  src={info.imageSrc}
                  alt={info.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          {/* Copy Column */}
          <div className={`lg:col-span-6 flex flex-col justify-center ${isReverse ? 'lg:order-1' : 'lg:order-2'}`}>
            {/* Eyebrow */}
            <div className="mb-2 sm:mb-3">
              <span 
                className="inline-block text-xs font-mono font-bold tracking-widest uppercase"
                style={{ color: theme.color }}
              >
                {info.eyebrow}
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif font-semibold text-[#121E2B] tracking-tight leading-tight mb-3 sm:mb-4 text-balance">
              {info.heading}
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#4A453D] leading-relaxed mb-6 sm:mb-8 font-sans">
              {info.description}
            </p>

            {/* Check Bullet List */}
            <ul className="space-y-2.5 sm:space-y-3 mb-8">
              {info.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div 
                    className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-white mt-0.5 shadow-xs ${theme.bulletBg}`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="text-sm sm:text-base text-[#24211D] leading-snug">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};
