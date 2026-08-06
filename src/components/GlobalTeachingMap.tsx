import React, { useState } from 'react';
import { TEACHING_REGIONS } from '../data/portfolioData';
import { Award, Globe, GraduationCap, Users, BookOpen, Quote, CheckCircle2, ArrowRight } from 'lucide-react';

export const GlobalTeachingMap: React.FC = () => {
  const [activeRegionId, setActiveRegionId] = useState<string>('nigeria');

  const selectedRegion = TEACHING_REGIONS.find((r) => r.id === activeRegionId) || TEACHING_REGIONS[0];

  return (
    <section id="teaching" className="py-20 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-3">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Global Technical Teaching & Mentorship</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Educating 500+ Developers Across 3 Continents
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mt-2 max-w-2xl">
              Empowering students in Nigeria 🇳🇬, the United Kingdom 🇬🇧, and the United States 🇺🇸 with industry-grade Python programming, data structures, and applied AI.
            </p>
          </div>

          {/* Quick stats pill */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center gap-4 self-start md:self-auto">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-white">500+</div>
              <div className="text-xs text-slate-400">Total Students Mentored</div>
            </div>
          </div>
        </div>

        {/* Global Region Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {TEACHING_REGIONS.map((region) => {
            const isSelected = activeRegionId === region.id;
            return (
              <button
                key={region.id}
                onClick={() => setActiveRegionId(region.id)}
                className={`p-6 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group ${
                  isSelected
                    ? 'bg-slate-950 border-emerald-500 shadow-xl shadow-emerald-950/40'
                    : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{region.flagEmoji}</span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                    {region.studentsCount}+ Students
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {region.country}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Hubs: {region.cityHubs.join(', ')}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-emerald-400 font-medium">
                  <span>View Impact & Testimonials</span>
                  <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-1' : ''}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Region Detailed Spotlight Panel */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Highlights & Curriculum */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <span className="text-4xl">{selectedRegion.flagEmoji}</span>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Mentorship in {selectedRegion.country}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedRegion.studentsCount}+ Aspiring Engineers Trained
                </p>
              </div>
            </div>

            {/* Program Highlights */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                Key Initiatives & Achievements
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {selectedRegion.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Course Curriculum Topics */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                Core Masterclass Curriculum
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedRegion.courseTopics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200 flex items-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Student Testimonial Quote */}
          <div className="lg:col-span-5 bg-slate-900 rounded-xl p-6 border border-emerald-500/30 space-y-4 relative">
            <Quote className="w-8 h-8 text-emerald-500/30 absolute top-4 right-4" />

            <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              <span>Student Success Story</span>
            </div>

            <p className="text-xs text-slate-200 italic leading-relaxed pt-2">
              "{selectedRegion.testimonial.quote}"
            </p>

            <div className="pt-4 border-t border-slate-800">
              <div className="font-bold text-sm text-white">{selectedRegion.testimonial.author}</div>
              <div className="text-xs text-slate-400">{selectedRegion.testimonial.role}</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
