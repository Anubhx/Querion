import { JetBrains_Mono, Playfair_Display, Source_Sans_3 } from 'next/font/google';
import { MotionConfig } from '@/components/landing/MotionRoot';
import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { ResultsSection } from '@/components/landing/ResultsSection';
import { ServicesAndProcess } from '@/components/landing/ServicesAndProcess';
import { FaqAndAuditSection } from '@/components/landing/FaqAndAuditSection';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['600', '700'], variable: '--font-playfair' });
const source = Source_Sans_3({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-source' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains' });

export default function LandingPage() {
  return (
    <MotionConfig>
      <main className={`${playfair.variable} ${source.variable} ${jetbrains.variable} overflow-x-clip bg-paper font-[family-name:var(--font-source)] text-ink`}>
        <Navbar />
        <Hero />
        <ResultsSection />
        <ServicesAndProcess />
        <FaqAndAuditSection />
      </main>
    </MotionConfig>
  );
}
