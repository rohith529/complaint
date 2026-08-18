import React from 'react';
import { 
  BarChart3, 
  Terminal, 
  RefreshCw, 
  Zap,
  Globe2,
  Building2,
  Search,
  ShoppingBag,
  FolderKanban
} from 'lucide-react';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  totalComplaints, 
  onRefresh, 
  isLoading 
}) {
  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3 mb-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        
        {/* Left Branding */}
        <div 
          onClick={() => setActiveTab('company')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-indigo-500 shadow-lg shadow-indigo-500/20 text-white font-bold text-xl group-hover:scale-105 transition-all">
            <Zap className="w-5 h-5 text-indigo-100 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
                ByteForce
              </h1>
              <span className="px-2 py-0.5 text-[11px] font-semibold tracking-wider rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                MULTILINGUAL COMPLAINT ENGINE
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium flex items-center gap-1.5 mt-0.5">
              <span>Department Priority Categorization & Routing Platform</span>
            </p>
          </div>
        </div>

        {/* Trilingual Native Script Badges */}
        <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-800 text-xs">
          <Globe2 className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-slate-400">Supported:</span>
          <span className="px-2 py-0.5 rounded bg-indigo-950/80 text-indigo-300 font-medium border border-indigo-800/40">English</span>
          <span className="px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 font-hindi border border-amber-800/40">हिंदी (Hindi)</span>
          <span className="px-2 py-0.5 rounded bg-teal-950/80 text-teal-300 font-telugu border border-teal-800/40">తెలుగు (Telugu)</span>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 flex-wrap justify-center">
          
          <nav className="flex items-center p-1 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-semibold">
            
            <button
              onClick={() => setActiveTab('company')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'company'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Company Purpose</span>
            </button>

            <button
              onClick={() => setActiveTab('kiosk')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'kiosk'
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>🛍️ Customer Portal</span>
            </button>

            <button
              onClick={() => setActiveTab('datasets')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'datasets'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FolderKanban className="w-3.5 h-3.5" />
              <span>📂 Department Datasets</span>
            </button>

            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>🛡️ Command Center</span>
              <span className="ml-1 px-1.5 py-0.2 rounded-full bg-slate-950/60 text-[10px]">
                {totalComplaints}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('track')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'track'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Track Ticket</span>
            </button>

            <button
              onClick={() => setActiveTab('api_tester')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'api_tester'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>API Sandbox</span>
            </button>

          </nav>

          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all disabled:opacity-50"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-indigo-400' : ''}`} />
          </button>
        </div>

      </div>
    </header>
  );
}
