import React from 'react';
import { PERSONAL_INFO, SKILL_GROUPS } from '../data/portfolioData';
import { FileText, Download, X, CheckCircle2, Award, Briefcase, GraduationCap, Globe, Mail, Github, Server, Brain } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, onOpenContact }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Top Bar */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white">Victor Alo — Professional Resume</h3>
              <p className="text-xs text-slate-400">Senior Python Backend Architect, AI/ML & MIS Data Engineer</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="p-6 lg:p-8 overflow-y-auto space-y-8 print:bg-white print:text-black print:p-0">
          
          {/* Resume Header */}
          <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">{PERSONAL_INFO.name}</h1>
              <p className="text-sm font-semibold text-indigo-400 mt-1">{PERSONAL_INFO.title}</p>
              <p className="text-xs text-slate-300 mt-2 max-w-xl leading-relaxed">{PERSONAL_INFO.bio}</p>
            </div>

            <div className="text-xs text-slate-400 space-y-1 font-mono shrink-0">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Github className="w-3.5 h-3.5 text-indigo-400" />
                <span>github.com/vicsnikky</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-indigo-400" />
                <span>syneergee.com</span>
              </div>
            </div>
          </div>

          {/* Core Technical Matrix */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <Server className="w-4 h-4 text-indigo-400" />
              Technical Proficiency Matrix
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                  <h4 className="text-xs font-bold text-indigo-300">{group.category}</h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {group.skills.map((s) => (
                      <li key={s.name} className="flex justify-between items-center text-[11px]">
                        <span>{s.name}</span>
                        <span className="text-indigo-400 font-mono text-[10px]">{s.highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Work Experience */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <Briefcase className="w-4 h-4 text-indigo-400" />
              Engineering Experience
            </h3>

            <div className="space-y-6">
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-base font-bold text-white">Lead Backend Architect</h4>
                    <p className="text-xs text-indigo-400 font-medium">Syneergee (www.syneergee.com)</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                    2023 — Present
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside leading-relaxed pt-2">
                  <li>Designed and deployed full-stack Python async backend engine (FastAPI/Django) serving 100k+ user interactions.</li>
                  <li>Architected Redis caching tier reducing user matching latency from 240ms to sub-38ms under high concurrent traffic.</li>
                  <li>Built WebSocket connection managers supporting 10,000+ simultaneous real-time community chat streams.</li>
                  <li>Configured PostgreSQL schemas with SQLAlchemy ORM, Alembic migrations, and automated Celery background worker queues.</li>
                </ul>
              </div>

              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-base font-bold text-white">MIS & Business Intelligence Data Analyst</h4>
                    <p className="text-xs text-amber-400 font-medium">Management Information Systems • Microsoft Excel & Power BI</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                    2021 — Present
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside leading-relaxed pt-2">
                  <li>Designed Management Information Systems (MIS) for academic performance tracking, operational audits, and institutional reporting.</li>
                  <li>Built interactive Power BI executive dashboards using Star Schema data modeling, custom DAX measures, and Row-Level Security (RLS).</li>
                  <li>Automated multi-source data cleaning and financial/gradebook reconciliation using Microsoft Excel (Power Query, PivotTables, XLOOKUP, VBA) and Python Pandas.</li>
                </ul>
              </div>

              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-base font-bold text-white">Web Platform & LMS Portal Architect</h4>
                    <p className="text-xs text-emerald-400 font-medium">Fenster International School (fensterinternationalschool.com & portal.fensterinternationalschool.com) • Ajebo Community High School • Mercy Heritage School</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                    2022 — Present
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside leading-relaxed pt-2">
                  <li>Built the Fenster International School website with a full Content Management System (CMS) promoting academic pathways across Nigeria and Canada.</li>
                  <li>Engineered the FIS Quiz & Academic Assessment Portal (portal.fensterinternationalschool.com) with AI quiz generation, scalable performance tracking, and official academic records.</li>
                  <li>Architected and launched full production web platforms for Ajebo Community High School and Mercy Heritage School.</li>
                </ul>
              </div>

              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-base font-bold text-white">Deep Learning & Machine Learning Engineer</h4>
                    <p className="text-xs text-purple-400 font-medium">AI Solutions & Open Source (GitHub: @vicsnikky)</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                    2021 — Present
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside leading-relaxed pt-2">
                  <li>Constructed custom PyTorch YOLOv8 object detection pipelines with TensorRT optimization delivering 62+ FPS.</li>
                  <li>Engineered RAG (Retrieval-Augmented Generation) document search systems using LangChain, ChromaDB, and Transformers.</li>
                  <li>Trained supervised machine learning ensemble models (XGBoost/LightGBM) with MLflow model tracking for predictive analytics.</li>
                </ul>
              </div>

              <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-base font-bold text-white">Global Technical Instructor & Python Mentor</h4>
                    <p className="text-xs text-emerald-400 font-medium">Nigeria 🇳🇬 • United Kingdom 🇬🇧 • United States 🇺🇸</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                    2020 — Present
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside leading-relaxed pt-2">
                  <li>Mentored over 500+ aspiring software engineers and data scientists in Python programming, algorithms, and applied machine learning.</li>
                  <li>Guided MSc candidates in the UK through neural network implementations and data science thesis projects.</li>
                  <li>Conducted system design and live technical interview preparation for US and Nigerian tech career transitioners.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education & Global Reach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
              <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Education & Degree
              </h3>
              <div className="text-sm font-bold text-white">B.Sc. Computer Science / Engineering</div>
              <p className="text-xs text-slate-400">Focus on Algorithms, Distributed Systems, Software Engineering & Data Structures.</p>
            </div>

            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-2">
              <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4" />
                Recruiter Direct Action
              </h3>
              <p className="text-xs text-slate-300">Ready for immediate interview scheduling or technical discussions.</p>
              <button
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="w-full mt-2 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow"
              >
                Schedule Recruiter Interview with Victor
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
