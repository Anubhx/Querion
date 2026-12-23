import { Outfit } from 'next/font/google';
import { MotionConfig } from '@/components/landing/MotionRoot';
import { TopContrastHeader } from '@/components/landing/TopContrastHeader';
import { HeroStage } from '@/components/landing/HeroStage';
import { ResultsSection } from '@/components/landing/ResultsSection';
import { ServicesAndProcess } from '@/components/landing/ServicesAndProcess';
import { FaqAndAuditSection } from '@/components/landing/FaqAndAuditSection';

const outfit = Outfit({ subsets: ['latin'], weight: ['300', '600'], variable: '--font-outfit' });

export default function LandingPage() {
  return (
    <MotionConfig>
      <main className={`${outfit.variable} overflow-x-clip`}>
        <TopContrastHeader />
        <HeroStage />
        <ResultsSection />
        <ServicesAndProcess />
        <FaqAndAuditSection />
      </main>
    </MotionConfig>
  );
}
