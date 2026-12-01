import React from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { FloatingNavbar } from './components/ui/FloatingNavbar';
import { LightBentoHero } from './components/sections/LightBentoHero';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { ResumeSection } from './components/sections/ResumeSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';

const PortfolioContent: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen relative transition-colors duration-500 ${
        theme === 'light' ? 'light-mesh-bg' : 'dark-mesh-bg'
      }`}
    >
      <FloatingNavbar />
      <main>
        <LightBentoHero />
        <EducationSection />
        <ExperienceSection />
        <CertificationsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioContent />
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
