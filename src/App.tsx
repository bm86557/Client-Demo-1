import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CaseSection } from './components/CaseSection';
import { ConsultationSection } from './components/ConsultationSection';
import { ConsultationModal } from './components/ConsultationModal';
import { Footer } from './components/Footer';
import { PathInfo } from './types';

const pathsData: PathInfo[] = [
  {
    id: 'stay',
    number: 'Path 1',
    title: 'Stay in your home',
    eyebrow: 'Stay in your home with the right help',
    heading: 'We specialize in helping homeowners facing tax deed issues stay in their property.',
    description: "We explore every possible solution to stop the loss of your home — from redemption options to legal strategies. We even work with attorneys to fight on your behalf. You focus on your life — we'll handle the paperwork, negotiations, and legal path forward.",
    tagColor: 'bg-[#1F6F5C]',
    badgeBg: 'bg-[#EEF6F3]',
    badgeText: 'text-[#1F6F5C]',
    accentBorder: 'border-[#C8E3DA]',
    imageSrc: '/website3.jpg',
    imageAlt: 'A family standing together looking toward their home from the front yard',
    bullets: [
      'Expert navigation of tax deed redemption',
      'No upfront cost — our team covers everything',
      'Personalized support to keep you in your home',
    ],
  },
  {
    id: 'sell',
    number: 'Path 2',
    title: 'Sell with dignity',
    eyebrow: "Ready to move on? We'll help you sell with dignity",
    heading: "If staying isn't the right option, we help you transition into a better situation.",
    description: "We connect you with ethical buyers, manage paperwork, and ensure you get the most from your property — even if it's already in distress. You'll walk away with peace of mind and possibly cash in hand for your next chapter.",
    tagColor: 'bg-[#A27526]',
    badgeBg: 'bg-[#FBF6EC]',
    badgeText: 'text-[#A27526]',
    accentBorder: 'border-[#EBDCB9]',
    imageSrc: 'https://images.unsplash.com/photo-1782024743263-bb153ea077e1?fm=jpg&q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'A "sold" sign with roses in front of a home, representing a dignified, well-managed sale',
    bullets: [
      'We take care of all calls, filings, and follow-up',
      'Access to buyers who understand tax deed situations',
      'No money needed from you — we handle the costs',
    ],
  },
  {
    id: 'reclaim',
    number: 'Path 3',
    title: 'Reclaim your funds',
    eyebrow: 'You could be owed thousands — and not even know it',
    heading: 'Lost your property to tax sale? You might still be owed money.',
    description: "When counties sell properties for more than what was owed, the extra funds — called excess proceeds — often belong to the original owner. Most homeowners never claim them. That's where we come in. We track the funds, file your claim, and fight to get what's yours.",
    tagColor: 'bg-[#B54B32]',
    badgeBg: 'bg-[#FCF1EE]',
    badgeText: 'text-[#B54B32]',
    accentBorder: 'border-[#F4CFC6]',
    imageSrc: 'https://images.unsplash.com/photo-1671469899829-8c1c400f5866?fm=jpg&q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'A hand holding recovered cash, representing excess proceeds owed to former homeowners',
    bullets: [
      "You don't lift a finger — we handle it all",
      'We pay all costs upfront, including legal',
      'You only pay if we recover funds for you',
    ],
  },
];

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activePath, setActivePath] = useState<string>('stay');

  const handleOpenConsultation = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#24211D] font-sans selection:bg-[#C59A3F]/25 selection:text-[#121E2B]">
      {/* Top sticky navigation */}
      <Navbar onOpenConsultation={handleOpenConsultation} />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero with exact content & background */}
        <Hero
          onOpenConsultation={handleOpenConsultation}
          activePath={activePath}
          onSelectPath={setActivePath}
        />

        {/* Spacer for overlapping Path Tabs bar */}
        <div className="h-10 sm:h-12 md:h-16 lg:h-20" aria-hidden="true" />

        {/* Section 1: Stay */}
        <CaseSection
          info={pathsData[0]}
          isReverse={false}
          isAltBg={false}
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Section 2: Sell (Reverse Layout & Alt Background) */}
        <CaseSection
          info={pathsData[1]}
          isReverse={true}
          isAltBg={true}
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Section 3: Reclaim */}
        <CaseSection
          info={pathsData[2]}
          isReverse={false}
          isAltBg={false}
          onOpenConsultation={handleOpenConsultation}
        />

        {/* Closing Consultation Section */}
        <ConsultationSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Consultation Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
}
