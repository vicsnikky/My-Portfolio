import React from 'react';
import { SCHOOL_WEB_PROJECTS } from '../data/portfolioData';
import { Globe, ExternalLink, GraduationCap, CheckCircle2, Sparkles, Building2, Code2, ArrowUpRight, ShieldCheck } from 'lucide-react';

export const SchoolWebPlatforms: React.FC = () => {
  return (
    <section id="school-websites" className="py-20 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-3">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Educational & Client Web Platforms</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              School Websites & Web Application Portals
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mt-2 max-w-3xl">
              In addition to Python backend engineering and AI systems, Victor Alo designs and deploys high-performance, responsive web portals for academic institutions and client businesses.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-800 self-start md:self-auto">
            <Building2 className="w-4 h-4 text-emerald-400" />
            <span>Multiple Production Domains Deployed</span>
          </div>
        </div>

        {/* Web Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {SCHOOL_WEB_PROJECTS.map((project) => {
            const isLive = project.status === 'Live';
            return (
              <div
                key={project.id}
                className="bg-slate-950 rounded-2xl border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 p-6 flex flex-col justify-between group shadow-xl relative overflow-hidden"
              >
                {/* Accent top bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 ${
                    project.badgeColor === 'emerald'
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                      : project.badgeColor === 'indigo'
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-400'
                      : 'bg-gradient-to-r from-purple-500 to-pink-500'
                  }`}
                />

                <div className="space-y-4 pt-2">
                  {/* Status & Category Bar */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-500" />
                      {project.category}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isLive
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-purple-500/10 text-purple-300 border border-purple-500/30 animate-pulse'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isLive ? 'bg-emerald-400' : 'bg-purple-400'}`} />
                      {project.status}
                    </span>
                  </div>

                  {/* Title & Domain */}
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors flex items-center gap-2">
                      {project.institutionName}
                    </h3>
                    
                    {isLive ? (
                      <a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 hover:underline mt-1 font-semibold"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>{project.websiteUrl.replace('https://', '').replace('/', '')}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ) : (
                      <div className="inline-flex items-center gap-1 text-xs font-mono text-purple-300 mt-1 font-semibold">
                        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                        <span>In Development & Client Staging</span>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features List */}
                  <div className="space-y-2 pt-2 border-t border-slate-900">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Platform Capabilities
                    </span>
                    <ul className="space-y-1.5">
                      {project.keyFeatures.map((feature, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Action & Tech Stack */}
                <div className="pt-6 mt-6 border-t border-slate-900 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {isLive && (
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-slate-200 hover:text-white font-semibold text-xs transition-all border border-slate-800 hover:border-emerald-500 flex items-center justify-center gap-2 shadow group-hover:shadow-emerald-500/10"
                    >
                      <Globe className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
                      <span>Visit Live Portal ({project.institutionName})</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Banner callout for school / business web development inquiries */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                Need a Custom School Website or Enterprise Web Application?
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                Victor Alo provides complete web engineering services for schools, colleges, and organizations — including custom domain setups, responsive user interfaces, parent/student portals, and secure hosting.
              </p>
            </div>
          </div>

          <a
            href="mailto:victoralo1862@gmail.com"
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 shrink-0 transition-colors flex items-center gap-2"
          >
            <span>Request Web Development Consultation</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
