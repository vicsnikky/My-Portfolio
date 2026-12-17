import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Github, ExternalLink, Terminal, Brain, Sparkles, Send, Globe, Award, CheckCircle2, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onOpenContact: () => void;
  onOpenAiAssistant: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onOpenAiAssistant }) => {
  return (
    <section id="overview" className="relative bg-slate-950 text-white overflow-hidden py-16 lg:py-24 border-b border-slate-800">
      {/* Background ambient radial gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Main Copy & Bio */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status & Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 shadow-inner text-xs font-medium text-slate-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for Senior Python Backend, AI & MIS/BI Roles</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Python Backend Architect, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">AI & MIS Data Engineer</span>
            </h1>

            {/* Subtitle description */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl">
              Engineered the core Python backend for <a href="https://www.syneergee.com/" target="_blank" rel="noopener noreferrer" className="text-indigo-400 underline underline-offset-4 hover:text-indigo-300 transition-colors font-medium">Syneergee.com</a> and full web/assessment portals for <a href="https://www.fensterinternationalschool.com/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline underline-offset-4 hover:text-cyan-300 transition-colors font-medium">Fenster International School</a>. Delivering Deep Learning pipelines, MIS systems, Excel & Power BI analytics, and mentoring 500+ students across Nigeria 🇳🇬, UK 🇬🇧, and USA 🇺🇸.
            </p>

            {/* Key Expertise Tags */}
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                'Syneergee Backend Lead',
                'FastAPI & Django',
                'PyTorch & RAG AI',
                'Power BI & Excel MIS',
                'School Portals & LMS',
                '500+ Global Students Mentored',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-md text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Call to Actions */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#syneergee"
                className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all active:scale-95"
              >
                <Terminal className="w-4 h-4 text-indigo-200" />
                <span>Explore Syneergee Backend</span>
              </a>

              <button
                onClick={onOpenAiAssistant}
                className="px-6 py-3 rounded-xl text-sm font-semibold text-purple-200 bg-purple-900/30 border border-purple-500/40 hover:bg-purple-900/50 hover:text-white flex items-center gap-2 transition-all active:scale-95 shadow-md shadow-purple-900/20"
              >
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>Ask Victor's AI Twin</span>
              </button>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl text-sm font-medium text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white flex items-center gap-2 transition-colors"
              >
                <Github className="w-4 h-4 text-slate-400" />
                <span>GitHub Repos</span>
              </a>
            </div>

            {/* Quick Stats Grid */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80">
              {PERSONAL_INFO.stats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{stat.value}</div>
                  <div className="text-xs text-slate-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Avatar Card & Spotlight */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Outer decorative glowing ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-30 blur-xl"></div>
              
              <div className="relative bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-2xl space-y-6">
                
                {/* Profile Header Image & Details */}
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shadow-md shrink-0">
                    <img
                      src={PERSONAL_INFO.avatar}
                      alt={PERSONAL_INFO.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      {PERSONAL_INFO.name}
                      <ShieldCheck className="w-5 h-5 text-indigo-400" />
                    </h3>
                    <p className="text-xs text-indigo-300 font-medium">@vicsnikky on GitHub</p>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5 text-slate-500" />
                      Nigeria 🇳🇬 • UK 🇬🇧 • USA 🇺🇸
                    </p>
                  </div>
                </div>

                {/* Syneergee Spotlight Box inside Card */}
                <div className="bg-slate-950/80 rounded-xl p-4 border border-indigo-500/30 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      Flagship Production System
                    </span>
                    <a
                      href="https://www.syneergee.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-slate-400 hover:text-indigo-300 flex items-center gap-1"
                    >
                      <span>syneergee.com</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Designed Python async backend architecture connecting thousands of users with sub-50ms API latency and automated task queues.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-950 text-indigo-300 border border-indigo-800">FastAPI</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-950 text-indigo-300 border border-indigo-800">PostgreSQL</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-950 text-indigo-300 border border-indigo-800">Redis</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-950 text-indigo-300 border border-indigo-800">WebSockets</span>
                  </div>
                </div>

                {/* Global Mentorship Pill */}
                <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white">Global Tech Educator</div>
                      <div className="text-[11px] text-slate-400">500+ Students (NG 🇳🇬, UK 🇬🇧, US 🇺🇸)</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-1 rounded border border-emerald-800">
                    Python & ML
                  </span>
                </div>

                {/* Direct Action */}
                <button
                  onClick={onOpenContact}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center justify-center gap-2 border border-slate-700 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Send Direct Email to Victor</span>
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
