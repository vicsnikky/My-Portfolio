import React, { useState } from 'react';
import { SYNEERGEE_PROJECT } from '../data/portfolioData';
import { ExternalLink, Terminal, Server, Database, Zap, Cpu, ShieldCheck, CheckCircle2, Play, Activity } from 'lucide-react';

export const SyneergeeSpotlight: React.FC = () => {
  const [activeArchTab, setActiveArchTab] = useState<'api' | 'db' | 'cache' | 'ws'>('api');
  const [activeEndpoint, setActiveEndpoint] = useState<string>('matches');
  const [simulatedLoading, setSimulatedLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<any>(null);

  const endpoints = [
    {
      id: 'matches',
      method: 'GET',
      path: '/api/v1/networking/matches?user_id=usr_8921',
      description: 'Calculates user compatibility & tag matching score across the community network.',
      sampleOutput: {
        status: 200,
        latency_ms: 38,
        data: {
          user_id: 'usr_8921',
          total_matches: 4,
          matches: [
            { id: 'usr_304', name: 'Dr. Sarah M.', relevance: 0.98, shared_interests: ['Python', 'Deep Learning', 'FinTech'] },
            { id: 'usr_512', name: 'Emmanuel O.', relevance: 0.94, shared_interests: ['FastAPI', 'System Architecture'] },
          ],
          cache_hit: true,
        },
      },
    },
    {
      id: 'ws',
      method: 'WS',
      path: '/ws/v1/community/room/networking-lounge',
      description: 'Establishes persistent full-duplex WebSocket connection for live community chat.',
      sampleOutput: {
        status: '101 Switching Protocols',
        connection: 'Upgrade: websocket',
        room_id: 'networking-lounge',
        active_connections: 1420,
        heartbeat_interval: '15s',
      },
    },
    {
      id: 'connect',
      method: 'POST',
      path: '/api/v1/recommendations/connect',
      description: 'Dispatches async connection request and triggers Celery background notification worker.',
      sampleOutput: {
        status: 202,
        task_id: 'celery_task_98234a1',
        message: 'Connection invite queued & dispatched',
        latency_ms: 24,
      },
    },
  ];

  const handleTestEndpoint = (id: string) => {
    setActiveEndpoint(id);
    setSimulatedLoading(true);
    setApiResponse(null);

    setTimeout(() => {
      const ep = endpoints.find((e) => e.id === id);
      setApiResponse(ep?.sampleOutput || {});
      setSimulatedLoading(false);
    }, 400);
  };

  return (
    <section id="syneergee" className="py-20 bg-slate-900 text-white border-b border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-3">
              <Server className="w-3.5 h-3.5" />
              <span>Flagship Backend Infrastructure</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Syneergee.com Backend Architecture
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mt-2 max-w-2xl">
              A high-performance Python backend built to bring people together, facilitate professional networking, and power real-time community engagement.
            </p>
          </div>

          {/* External website CTA */}
          <a
            href="https://www.syneergee.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/25 transition-all self-start md:self-auto"
          >
            <span>Visit www.syneergee.com</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Feature Grid Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden p-6 lg:p-8 mb-12">
          
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold text-white leading-tight">
              Engineered for High Concurrency & Low Latency Networking
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Victor designed and deployed the entire backend stack for Syneergee. The platform handles user identity management, matchmaking logic, live notification streams, and real-time social networking.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {SYNEERGEE_PROJECT.metrics.map((m, idx) => (
                <div key={idx} className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                  <div className="text-xl font-bold text-indigo-400">{m.value}</div>
                  <div className="text-[11px] text-slate-400 font-medium">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {SYNEERGEE_PROJECT.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-slate-800 shadow-xl group">
              <img
                src={SYNEERGEE_PROJECT.image}
                alt="Syneergee Platform Backend"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-4">
                <div className="text-xs text-slate-300 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span>Production Environment Active • 99.95% SLA</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Interactive Architecture Breakdown Tabs */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-indigo-400" />
                Interactive System Architecture Explorer
              </h3>
              <p className="text-xs text-slate-400">Click each architectural tier to view design patterns and tech decisions.</p>
            </div>

            {/* Architecture Tabs */}
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
              {[
                { id: 'api', label: 'FastAPI Gateway', icon: Server },
                { id: 'db', label: 'PostgreSQL Models', icon: Database },
                { id: 'cache', label: 'Redis Layer', icon: Zap },
                { id: 'ws', label: 'WebSockets & Celery', icon: Activity },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeArchTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveArchTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow'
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

          {/* Architecture Content Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-6 space-y-4">
              {activeArchTab === 'api' && (
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-indigo-300">Asynchronous API Gateway (FastAPI / Uvicorn)</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Designed using non-blocking Python AsyncIO event loops to handle high concurrency. Provides automated Swagger/OpenAPI interactive documentation, Pydantic data validation schemas, and rate-limiting middleware.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Async REST Handlers:</strong> Optimized for non-blocking I/O during database & caching operations.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Security & JWT Auth:</strong> Implemented OAuth2 bearer tokens with refresh token rotation and RBAC roles.</span>
                    </li>
                  </ul>
                </div>
              )}

              {activeArchTab === 'db' && (
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-indigo-300">PostgreSQL Relational Social Graph & Schema</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Engineered relational database tables modeling user profiles, professional skills, connection requests, and community memberships with composite indexes and Alembic schema migrations.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>SQLAlchemy 2.0 Async ORM:</strong> High-efficiency connection pooling and session management.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Index Optimization:</strong> GIN and B-Tree indexes on user tags, reducing search query times from 240ms to 38ms.</span>
                    </li>
                  </ul>
                </div>
              )}

              {activeArchTab === 'cache' && (
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-indigo-300">Redis High-Speed Caching & Session Management</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Integrated Redis in-memory cache to store user online statuses, connection counts, and frequent search matching results, drastically mitigating database strain under heavy traffic.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Sub-50ms Response:</strong> 85%+ cache hit ratio for community recommendation feeds.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Sliding Window Rate Limiter:</strong> Protects authentication endpoints against brute force requests.</span>
                    </li>
                  </ul>
                </div>
              )}

              {activeArchTab === 'ws' && (
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-indigo-300">Real-time WebSockets & Celery Background Queues</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Implemented WebSocket broadcasting managers for live networking chatrooms along with Celery background workers backed by Redis broker for email alerts and matching analytics.
                  </p>
                  <ul className="space-y-2 text-xs text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>WebSocket Heartbeat & Reconnect:</strong> Ensures stable long-lived connections across mobile & desktop.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong>Celery Worker Pool:</strong> Asynchronous dispatching of notification emails and data aggregation tasks.</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Interactive API Endpoint Tester */}
            <div className="lg:col-span-6 bg-slate-900 rounded-xl p-4 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-indigo-400" />
                  <span>Live Syneergee API Console Simulator</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  ONLINE
                </span>
              </div>

              {/* Endpoint Selection Buttons */}
              <div className="space-y-2">
                {endpoints.map((ep) => (
                  <button
                    key={ep.id}
                    onClick={() => handleTestEndpoint(ep.id)}
                    className={`w-full p-2.5 rounded-lg text-left transition-all border flex items-center justify-between text-xs font-mono ${
                      activeEndpoint === ep.id
                        ? 'bg-slate-950 border-indigo-500/50 text-white'
                        : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        ep.method === 'GET' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                        ep.method === 'WS' ? 'bg-purple-950 text-purple-400 border border-purple-800' :
                        'bg-blue-950 text-blue-400 border border-blue-800'
                      }`}>
                        {ep.method}
                      </span>
                      <span className="truncate">{ep.path}</span>
                    </div>
                    <Play className="w-3.5 h-3.5 text-indigo-400 shrink-0 ml-2" />
                  </button>
                ))}
              </div>

              {/* API Output Viewer */}
              <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 font-mono text-xs">
                {simulatedLoading ? (
                  <div className="py-4 text-center text-slate-400 flex items-center justify-center gap-2">
                    <Activity className="w-4 h-4 text-indigo-400 animate-spin" />
                    <span>Executing Request on Syneergee Cluster...</span>
                  </div>
                ) : (
                  <div>
                    <div className="text-[10px] text-slate-500 mb-1 font-sans">HTTP Response Payload:</div>
                    <pre className="text-indigo-300 overflow-x-auto text-[11px] leading-relaxed max-h-44">
                      {JSON.stringify(apiResponse || endpoints[0].sampleOutput, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
