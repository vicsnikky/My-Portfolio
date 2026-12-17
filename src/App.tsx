import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SyneergeeSpotlight } from './components/SyneergeeSpotlight';
import { SchoolWebPlatforms } from './components/SchoolWebPlatforms';
import { MisAnalyticsShowcase } from './components/MisAnalyticsShowcase';
import { MachineLearningShowcase } from './components/MachineLearningShowcase';
import { GlobalTeachingMap } from './components/GlobalTeachingMap';
import { GitHubShowcase } from './components/GitHubShowcase';
import { Footer } from './components/Footer';
import { AiRecruiterAssistant } from './components/AiRecruiterAssistant';
import { ResumeModal } from './components/ResumeModal';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'syneergee', 'school-websites', 'mis-analytics', 'ml-projects', 'teaching', 'github'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-indigo-500 selection:text-white antialiased">
      {/* Top Header */}
      <Header
        activeSection={activeSection}
        onOpenContact={() => setIsContactModalOpen(true)}
        onOpenResume={() => setIsResumeModalOpen(true)}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
      />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenContact={() => setIsContactModalOpen(true)}
          onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        />

        {/* Syneergee.com Backend Spotlight */}
        <SyneergeeSpotlight />

        {/* Educational & Client School Web Platforms */}
        <SchoolWebPlatforms />

        {/* MIS, Excel & Power BI Analytics */}
        <MisAnalyticsShowcase />

        {/* Deep Learning & ML Showcase */}
        <MachineLearningShowcase />

        {/* Global Teaching & Mentorship (Nigeria, UK, USA) */}
        <GlobalTeachingMap />

        {/* GitHub Repositories Showcase (vicsnikky) */}
        <GitHubShowcase />
      </main>

      {/* Footer */}
      <Footer
        onOpenContact={() => setIsContactModalOpen(true)}
        onOpenResume={() => setIsResumeModalOpen(true)}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
      />

      {/* Interactive Modals & AI Assistant Drawer */}
      <AiRecruiterAssistant
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        onOpenContact={() => {
          setIsAiAssistantOpen(false);
          setIsContactModalOpen(true);
        }}
      />

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        onOpenContact={() => {
          setIsResumeModalOpen(false);
          setIsContactModalOpen(true);
        }}
      />

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  );
}
