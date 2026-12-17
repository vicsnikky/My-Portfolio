import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Github, ExternalLink, Mail, Code2, Heart, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
  onOpenAiAssistant: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact, onOpenResume, onOpenAiAssistant }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={PERSONAL_INFO.avatar}
                alt={PERSONAL_INFO.name}
                className="w-8 h-8 rounded-lg object-cover ring-1 ring-indigo-500/50"
              />
              <span className="text-base font-bold text-white tracking-tight">{PERSONAL_INFO.name}</span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              Senior Python Backend Architect, AI/ML & MIS Data Engineer. Architect of Syneergee.com backend, Fenster International School web & assessment portals, Power BI/Excel analytics, and global educator across Nigeria, UK, and USA.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-emerald-400 font-medium">
              <span>Open to Senior Python, AI & MIS/BI Opportunities</span>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Portfolio Sections</h4>
            <ul className="space-y-2">
              <li><a href="#overview" className="hover:text-white transition-colors">Overview</a></li>
              <li><a href="#syneergee" className="hover:text-white transition-colors">Syneergee.com Backend Architecture</a></li>
              <li><a href="#school-websites" className="hover:text-white transition-colors">School Websites & LMS Portals</a></li>
              <li><a href="#mis-analytics" className="hover:text-white transition-colors">MIS, Excel & Power BI Analytics</a></li>
              <li><a href="#ml-projects" className="hover:text-white transition-colors">Deep Learning & ML Sandbox</a></li>
              <li><a href="#teaching" className="hover:text-white transition-colors">Global Mentorship (NG, UK, US)</a></li>
              <li><a href="#github" className="hover:text-white transition-colors">GitHub Code Repositories</a></li>
            </ul>
          </div>

          {/* Recruiter Tools Col */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider">Recruiter Actions</h4>
            <div className="flex flex-col gap-2">
              <button
                onClick={onOpenAiAssistant}
                className="text-left hover:text-purple-300 text-purple-400 font-medium"
              >
                ✦ Chat with Victor's AI Recruiter Twin
              </button>
              <button
                onClick={onOpenResume}
                className="text-left hover:text-white text-slate-300"
              >
                📄 View / Print Executive Resume (PDF)
              </button>
              <button
                onClick={onOpenContact}
                className="text-left hover:text-white text-indigo-400 font-semibold"
              >
                ✉️ Schedule Interview / Contact Victor
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} Victor Alo (vicsnikky). Engineered with React, Tailwind CSS, Python & Gemini AI.
          </div>

          <div className="flex items-center gap-4 font-mono">
            <a href="https://github.com/vicsnikky?tab=repositories" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">
              github.com/vicsnikky
            </a>
            <span>•</span>
            <a href="https://www.syneergee.com/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300">
              syneergee.com
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
