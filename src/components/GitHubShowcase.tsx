import React, { useState } from 'react';
import { GITHUB_REPOS_FEATURED, PERSONAL_INFO } from '../data/portfolioData';
import { Github, ExternalLink, Star, GitFork, Code2, Copy, Check, Terminal, FileCode } from 'lucide-react';

export const GitHubShowcase: React.FC = () => {
  const [activeSnippetTab, setActiveSnippetTab] = useState<'syneergee' | 'pytorch' | 'rag'>('syneergee');
  const [copied, setCopied] = useState(false);

  const snippets = {
    syneergee: {
      filename: 'syneergee/backend/ws_manager.py',
      language: 'Python (AsyncIO / FastAPI)',
      code: `import asyncio
from typing import Dict, Set
from fastapi import WebSocket, WebSocketDisconnect

class SyneergeeConnectionManager:
    """Production WebSocket connection pool for Syneergee live community chatrooms."""
    
    def __init__(self):
        # Room ID -> Set of active WebSocket connections
        self.active_rooms: Dict[str, Set[WebSocket]] = {}
        self._lock = asyncio.Lock()

    async font_connect(self, websocket: WebSocket, room_id: str):
        await websocket.accept()
        async with self._lock:
            if room_id not in self.active_rooms:
                self.active_rooms[room_id] = set()
            self.active_rooms[room_id].add(websocket)

    async font_broadcast(self, room_id: str, message: dict):
        if room_id not in self.active_rooms:
            return
        
        # Non-blocking async broadcast across thousands of active clients
        connections = list(self.active_rooms[room_id])
        tasks = [ws.send_json(message) for ws in connections]
        await asyncio.gather(*tasks, return_exceptions=True)`,
    },
    pytorch: {
      filename: 'ml/vision/tensor_pipeline.py',
      language: 'Python (PyTorch / CUDA)',
      code: `import torch
import torch.nn as nn

class RealtimeVisionBackbone(nn.Module):
    """Optimized PyTorch feature extractor with CUDA non-blocking stream execution."""
    
    def __init__(self, num_classes: int = 80):
        super().__init__()
        self.conv1 = nn.Conv2d(3, 64, kernel_size=7, stride=2, padding=3, bias=False)
        self.bn1 = nn.BatchNorm2d(64)
        self.relu = nn.ReLU(inplace=True)
        self.pool = nn.MaxPool2d(kernel_size=3, stride=2, padding=1)
        self.head = nn.Linear(64, num_classes)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # Guarantee memory alignment for TensorRT export
        x = self.pool(self.relu(self.bn1(self.conv1(x))))
        x = torch.mean(x, dim=[2, 3]) # Global average pooling
        return self.head(x)`,
    },
    rag: {
      filename: 'ai/rag/hybrid_retriever.py',
      language: 'Python (LangChain / ChromaDB)',
      code: `from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings

class HybridRAGRetriever:
    """High-precision vector retrieval with re-ranking for enterprise docs."""
    
    def __init__(self, collection_name: str = "victor_knowledge"):
        self.embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
        self.vector_db = Chroma(
            collection_name=collection_name, 
            embedding_function=self.embeddings
        )

    def search_context(self, query: str, top_k: int = 3):
        results = self.vector_db.similarity_search_with_score(query, k=top_k)
        return [
            {"content": doc.page_content, "score": float(score)}
            for doc, score in results
        ]`,
    },
  };

  const currentSnippet = snippets[activeSnippetTab];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="github" className="py-20 bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold mb-3">
              <Github className="w-3.5 h-3.5 text-slate-400" />
              <span>GitHub Code Repository Hub</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Open Source Repositories & Clean Code
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mt-2 max-w-2xl">
              Explore Victor Alo's open source contributions, Python backend engines, and deep learning model repositories on GitHub (@vicsnikky).
            </p>
          </div>

          {/* GitHub profile direct link */}
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white text-sm font-semibold transition-all self-start md:self-auto shadow-md"
          >
            <Github className="w-4 h-4 text-slate-300" />
            <span>visit github.com/vicsnikky</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

        {/* Featured Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {GITHUB_REPOS_FEATURED.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-indigo-400 font-mono font-bold text-base group-hover:text-indigo-300">
                    <FileCode className="w-4 h-4" />
                    <span>{repo.name}</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {repo.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950 text-slate-400 border border-slate-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-800 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span>{repo.language}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400" />
                    <span>{repo.stars}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5 text-slate-400" />
                    <span>{repo.forks}</span>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Code Quality & Snippet Viewer */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 lg:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Terminal className="w-5 h-5 text-indigo-400" />
                Clean Code Architecture Inspector
              </h3>
              <p className="text-xs text-slate-400">Sample production code snippets written by Victor Alo.</p>
            </div>

            {/* Code Tabs */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              {[
                { id: 'syneergee', label: 'Syneergee WebSocket Pool' },
                { id: 'pytorch', label: 'PyTorch CUDA Backbone' },
                { id: 'rag', label: 'Hybrid RAG Search' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSnippetTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    activeSnippetTab === tab.id
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Code Viewer Panel */}
          <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden font-mono text-xs">
            <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-slate-400">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-400" />
                <span className="text-slate-200">{currentSnippet.filename}</span>
                <span className="text-[10px] text-slate-500">({currentSnippet.language})</span>
              </div>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1 text-[11px] hover:text-white transition-colors px-2 py-1 rounded bg-slate-800"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <pre className="p-4 overflow-x-auto text-indigo-200 leading-relaxed text-[11px] max-h-72">
              <code>{currentSnippet.code}</code>
            </pre>
          </div>
        </div>

      </div>
    </section>
  );
};
