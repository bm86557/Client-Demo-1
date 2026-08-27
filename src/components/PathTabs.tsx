import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface PathTabsProps {
  activePath?: string;
  onSelectPath?: (path: string) => void;
}

export const PathTabs: React.FC<PathTabsProps> = () => {
  const tabs = [
    {
      id: 'stay',
      pathNum: 'Path 1',
      title: 'Stay in your home',
      desc: 'Redemption & legal defense to keep your house',
      accentColor: '#1F6F5C',
      accentBg: '#EEF6F3',
      accentBorder: '#C8E3DA',
    },
    {
      id: 'sell',
      pathNum: 'Path 2',
      title: 'Sell with dignity',
      desc: 'Ethical buyers, paperwork handled, walk with funds',
      accentColor: '#A27526',
      accentBg: '#FBF6EC',
      accentBorder: '#EBDCB9',
    },
    {
      id: 'reclaim',
      pathNum: 'Path 3',
      title: 'Reclaim your funds',
      desc: 'Recover excess proceeds owed to you from past sales',
      accentColor: '#B54B32',
      accentBg: '#FCF1EE',
      accentBorder: '#F4CFC6',
    },
  ];

  return (
    <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mb-12 sm:-mb-14 md:-mb-16 lg:-mb-18">
      <div className="bg-[#FAF8F5] rounded-lg shadow-xl border border-[#E5DDD0] overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5DDD0]">
        {tabs.map((tab) => (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            id={`tab-${tab.id}`}
            className="relative p-4 sm:p-5 md:p-6 lg:p-7 flex flex-col justify-between group hover:bg-[#F2EDE4] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59A3F]"
          >
            {/* Top 4px colored line */}
            <div 
              className="absolute top-0 left-0 right-0 h-1" 
              style={{ backgroundColor: tab.accentColor }} 
            />

            <div>
              <span 
                className="inline-block text-xs font-mono font-bold tracking-widest uppercase mb-2"
                style={{ color: tab.accentColor }}
              >
                {tab.pathNum}
              </span>

              <h3 className="font-serif font-semibold text-base sm:text-lg md:text-lg lg:text-xl text-[#121E2B] group-hover:text-black transition-colors flex items-center justify-between gap-2">
                <span className="text-balance leading-snug">{tab.title}</span>
                <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#121E2B] flex-shrink-0" />
              </h3>

              <p className="text-xs sm:text-sm text-[#595349] mt-1.5 leading-snug font-sans">
                {tab.desc}
              </p>
            </div>

            <div className="mt-3 sm:mt-4 pt-3 border-t border-[#E5DDD0]/70 flex items-center text-xs font-semibold text-[#121E2B]">
              <span>Explore details</span>
              <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
