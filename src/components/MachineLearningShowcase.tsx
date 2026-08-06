import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { Brain, Eye, Search, BarChart3, Github, ExternalLink, Sparkles, Sliders, CheckCircle2, Play, Code } from 'lucide-react';

export const MachineLearningShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeDemo, setActiveDemo] = useState<'vision' | 'rag' | 'predictive'>('vision');

  // Interactive CV State
  const [cvConfidence, setCvConfidence] = useState<number>(0.85);
  const [cvClassFilter, setCvClassFilter] = useState<string>('all');

  // Interactive RAG State
  const [ragQuery, setRagQuery] = useState<string>('How does PyTorch memory caching optimize GPU allocation?');
  const [ragResult, setRagResult] = useState<string | null>(null);
  const [ragLoading, setRagLoading] = useState<boolean>(false);

  // Interactive Churn State
  const [activityDays, setActivityDays] = useState<number>(24);
  const [apiCalls, setApiCalls] = useState<number>(1800);
  const [supportTickets, setSupportTickets] = useState<number>(1);

  const filteredProjects = PROJECTS.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  const handleSimulateRag = () => {
    setRagLoading(true);
    setRagResult(null);
    setTimeout(() => {
      setRagResult(
        `[Rank 1 - Similarity: 0.942] PyTorch CUDA memory management uses a caching allocator to avoid frequent expensive cudaMalloc calls. In Python backend microservices, pooling tensors with torch.cuda.empty_cache() and async stream execution guarantees sub-50ms inference.`
      );
      setRagLoading(false);
    }, 500);
  };

  // Calculate Churn Risk
  const churnRiskScore = Math.max(
    5,
    Math.min(95, Math.round(100 - (activityDays * 2 + apiCalls / 100 - supportTickets * 12)))
  );

  return (
    <section id="ml-projects" className="py-20 bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold mb-3">
              <Brain className="w-3.5 h-3.5" />
              <span>Deep Learning & Machine Learning Engineering</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              AI Models, Neural Networks & MLOps
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mt-2 max-w-2xl">
              Specialized expertise across Computer Vision, Large Language Models (RAG), and Supervised Machine Learning pipelines built with PyTorch, TensorFlow, and Scikit-Learn.
            </p>
          </div>

          {/* GitHub link */}
          <a
            href="https://github.com/vicsnikky?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-sm font-semibold transition-colors self-start md:self-auto"
          >
            <Github className="w-4 h-4 text-purple-400" />
            <span>View All ML Repos on GitHub</span>
          </a>
        </div>

        {/* Interactive ML Sandbox Simulator Section */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 lg:p-8 mb-12 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                Live Interactive ML Model Sandbox
              </h3>
              <p className="text-xs text-slate-400">Test live simulated ML algorithms engineered by Victor Alo.</p>
            </div>

            {/* Sandbox Tabs */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              {[
                { id: 'vision', label: 'Computer Vision (YOLOv8)', icon: Eye },
                { id: 'rag', label: 'RAG & Vector Search', icon: Search },
                { id: 'predictive', label: 'ML Churn Predictor', icon: BarChart3 },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeDemo === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveDemo(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-purple-600 text-white shadow'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Demo Content */}
          {activeDemo === 'vision' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <h4 className="text-base font-semibold text-purple-300">PyTorch Real-time Bounding Box & Segmentation Detector</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Adjust confidence thresholds and class filters to simulate TensorRT inference output on incoming camera frame tensors.
                </p>
                <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>Inference Confidence Threshold:</span>
                      <span className="font-mono text-purple-400 font-bold">{Math.round(cvConfidence * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="0.95"
                      step="0.05"
                      value={cvConfidence}
                      onChange={(e) => setCvConfidence(parseFloat(e.target.value))}
                      className="w-full accent-purple-500 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <span className="text-xs text-slate-400">Class Filter:</span>
                    {['all', 'person', 'device', 'vehicle'].map((cls) => (
                      <button
                        key={cls}
                        onClick={() => setCvClassFilter(cls)}
                        className={`px-2.5 py-1 rounded text-[11px] capitalize font-medium transition-colors ${
                          cvClassFilter === cls
                            ? 'bg-purple-600 text-white'
                            : 'bg-slate-900 text-slate-400 hover:text-white'
                        }`}
                      >
                        {cls}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* CV Preview Simulated View */}
              <div className="lg:col-span-6">
                <div className="relative bg-slate-950 rounded-xl overflow-hidden border border-purple-500/30 p-4 h-60 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-mono text-purple-300 border-b border-slate-800 pb-2">
                    <span>FRAME_ID: #9842 • 62 FPS</span>
                    <span>TENSOR: [1, 3, 640, 640]</span>
                  </div>

                  <div className="relative flex-1 my-2 border border-dashed border-slate-800 rounded-lg bg-slate-900/40 p-3 flex flex-wrap gap-3 items-center justify-center">
                    {/* Simulated detected boxes */}
                    {(cvClassFilter === 'all' || cvClassFilter === 'person') && cvConfidence <= 0.9 && (
                      <div className="border-2 border-emerald-400 bg-emerald-500/10 rounded p-2 text-[10px] font-mono text-emerald-300 shadow">
                        <span>Person (conf: 0.94)</span>
                        <div className="text-[9px] text-slate-400">[x:120, y:45, w:80, h:140]</div>
                      </div>
                    )}
                    {(cvClassFilter === 'all' || cvClassFilter === 'device') && cvConfidence <= 0.85 && (
                      <div className="border-2 border-cyan-400 bg-cyan-500/10 rounded p-2 text-[10px] font-mono text-cyan-300 shadow">
                        <span>Laptop GPU (conf: 0.89)</span>
                        <div className="text-[9px] text-slate-400">[x:210, y:110, w:95, h:70]</div>
                      </div>
                    )}
                    {(cvClassFilter === 'all' || cvClassFilter === 'vehicle') && cvConfidence <= 0.75 && (
                      <div className="border-2 border-amber-400 bg-amber-500/10 rounded p-2 text-[10px] font-mono text-amber-300 shadow">
                        <span>Autonomous Rover (conf: 0.78)</span>
                        <div className="text-[9px] text-slate-400">[x:340, y:80, w:110, h:90]</div>
                      </div>
                    )}
                  </div>

                  <div className="text-[10px] text-slate-400 flex items-center justify-between">
                    <span>Model: YOLOv8-Custom • CUDA Accelerated</span>
                    <span className="text-emerald-400">✓ Target Detected</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeDemo === 'rag' && (
            <div className="space-y-4">
              <h4 className="text-base font-semibold text-purple-300">RAG Semantic Knowledge Search Engine</h4>
              <p className="text-xs text-slate-300">
                Type a natural language technical question to test the vector embedding chunk retrieval engine.
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={ragQuery}
                  onChange={(e) => setRagQuery(e.target.value)}
                  placeholder="Ask a technical Python / AI question..."
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
                />
                <button
                  onClick={handleSimulateRag}
                  disabled={ragLoading}
                  className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Execute RAG</span>
                </button>
              </div>

              {ragResult && (
                <div className="bg-slate-950 rounded-xl p-4 border border-purple-500/40 text-xs font-mono text-purple-200 leading-relaxed">
                  {ragResult}
                </div>
              )}
            </div>
          )}

          {activeDemo === 'predictive' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h4 className="text-base font-semibold text-purple-300">XGBoost & LightGBM Customer Churn Simulator</h4>
                <p className="text-xs text-slate-300">
                  Adjust features to calculate real-time ML risk predictions and retention factors.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs">
                  <div>
                    <label className="text-slate-400 block mb-1">Days Active / Month:</label>
                    <input
                      type="number"
                      value={activityDays}
                      onChange={(e) => setActivityDays(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-slate-400 block mb-1">Monthly API Calls:</label>
                    <input
                      type="number"
                      value={apiCalls}
                      onChange={(e) => setApiCalls(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-slate-400 block mb-1">Support Tickets:</label>
                    <input
                      type="number"
                      value={supportTickets}
                      onChange={(e) => setSupportTickets(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-950 p-6 rounded-xl border border-slate-800 text-center space-y-3">
                <div className="text-xs text-slate-400 uppercase tracking-wider">Predicted Churn Probability</div>
                <div className={`text-4xl font-extrabold font-mono ${churnRiskScore > 50 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {churnRiskScore}%
                </div>
                <div className="text-xs text-slate-300">
                  {churnRiskScore > 50 ? '⚠️ High Churn Risk — Retargeting Recommended' : '✅ Healthy Retained Customer Profile'}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Filter Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'backend', label: 'Backend Architecture' },
            { id: 'ml-dl', label: 'Computer Vision & Deep Learning' },
            { id: 'nlp-rag', label: 'NLP & RAG Systems' },
            { id: 'predictive', label: 'Predictive Analytics' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between hover:border-purple-500/40 transition-all duration-300 group"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded text-[10px] font-mono font-semibold uppercase bg-purple-950 text-purple-300 border border-purple-800">
                    {proj.category}
                  </span>
                  <a
                    href={proj.githubUrl || 'https://github.com/vicsnikky?tab=repositories'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                  {proj.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {proj.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {proj.metrics.slice(0, 2).map((m, i) => (
                    <div key={i} className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                      <div className="text-xs font-bold text-purple-300">{m.value}</div>
                      <div className="text-[10px] text-slate-400">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags & Actions footer */}
              <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800 flex flex-wrap gap-1.5">
                {proj.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-400 bg-slate-900 border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
