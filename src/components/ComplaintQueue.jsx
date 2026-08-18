import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Globe, 
  Clock, 
  ShieldAlert, 
  Building, 
  ChevronRight, 
  Languages, 
  CheckCircle, 
  AlertCircle,
  ExternalLink,
  MessageCircle
} from 'lucide-react';

export default function ComplaintQueue({ 
  complaints, 
  onStatusChange,
  onSelectComplaint
}) {
  const [search, setSearch] = useState('');
  const [selectedLang, setSelectedLang] = useState('ALL');
  const [selectedPriority, setSelectedPriority] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [expandedTranslations, setExpandedTranslations] = useState({});

  const toggleTranslation = (id) => {
    setExpandedTranslations(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Filter complaints
  const filtered = complaints.filter(c => {
    // Language
    if (selectedLang !== 'ALL' && c.detectedLanguage.code.toUpperCase() !== selectedLang) {
      return false;
    }

    // Priority
    if (selectedPriority !== 'ALL' && c.priority.level.toUpperCase() !== selectedPriority) {
      return false;
    }

    // Status
    if (selectedStatus !== 'ALL' && c.status.toUpperCase() !== selectedStatus.toUpperCase()) {
      return false;
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchText = (c.originalText || '').toLowerCase();
      const matchTrans = (c.translation?.translatedText || '').toLowerCase();
      const matchCitizen = (c.citizenName || '').toLowerCase();
      const matchTicket = (c.ticketId || '').toLowerCase();
      const matchLocation = (c.location || '').toLowerCase();

      return matchText.includes(q) || matchTrans.includes(q) || matchCitizen.includes(q) || matchTicket.includes(q) || matchLocation.includes(q);
    }

    return true;
  });

  return (
    <div className="glass-panel p-6 rounded-2xl mb-8">
      
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            Interactive Multilingual Complaint Queue
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-950 text-indigo-300 font-normal border border-indigo-800/50">
              {filtered.length} of {complaints.length} Tickets
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time queue sorted by priority & urgency with side-by-side English translations.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search EN / हिंदी / తెలుగు text, ID, citizen..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        
        {/* Language Tabs */}
        <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <span className="px-2 text-[11px] font-semibold text-slate-500 flex items-center gap-1">
            <Globe className="w-3 h-3 text-indigo-400" /> Lang:
          </span>
          {['ALL', 'EN', 'HI', 'TE'].map(lang => (
            <button
              key={lang}
              onClick={() => setSelectedLang(lang)}
              className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                selectedLang === lang 
                  ? 'bg-indigo-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {lang === 'ALL' ? 'All (3)' : lang === 'HI' ? 'हिंदी' : lang === 'TE' ? 'తెలుగు' : 'English'}
            </button>
          ))}
        </div>

        {/* Priority Filter */}
        <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <span className="px-2 text-[11px] font-semibold text-slate-500 flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 text-rose-400" /> Urgency:
          </span>
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map(prio => (
            <button
              key={prio}
              onClick={() => setSelectedPriority(prio)}
              className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] transition-all ${
                selectedPriority === prio 
                  ? prio === 'CRITICAL' ? 'bg-rose-600 text-white' :
                    prio === 'HIGH' ? 'bg-amber-500 text-slate-950' : 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {prio}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <span className="px-2 text-[11px] font-semibold text-slate-500">Status:</span>
          {['ALL', 'Assigned', 'In Progress', 'Resolved'].map(st => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] transition-all ${
                selectedStatus === st 
                  ? 'bg-slate-700 text-white' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

      </div>

      {/* Complaint List Cards */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-sm">
          No complaints found matching the selected search query or language filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const isCritical = item.priority.level === 'CRITICAL';
            const isHigh = item.priority.level === 'HIGH';
            const isHindi = item.detectedLanguage.code === 'hi';
            const isTelugu = item.detectedLanguage.code === 'te';

            return (
              <div
                key={item.ticketId}
                className={`glass-panel p-5 rounded-2xl transition-all border ${
                  isCritical 
                    ? 'border-rose-500/40 bg-rose-950/10 shadow-lg shadow-rose-950/20' 
                    : isHigh 
                    ? 'border-amber-500/30 bg-amber-950/10'
                    : 'border-slate-800/80 hover:border-indigo-500/30'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-3">
                  
                  {/* Top Left Badges */}
                  <div className="flex items-center gap-2 flex-wrap">
                    
                    {/* Ticket ID */}
                    <span className="font-mono text-xs font-bold text-slate-200 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800">
                      #{item.ticketId}
                    </span>

                    {/* Language Badge */}
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border flex items-center gap-1 ${
                      isHindi 
                        ? 'bg-amber-950/80 text-amber-300 border-amber-800/50 font-hindi' 
                        : isTelugu 
                        ? 'bg-teal-950/80 text-teal-300 border-teal-800/50 font-telugu' 
                        : 'bg-indigo-950/80 text-indigo-300 border-indigo-800/50'
                    }`}>
                      <Globe className="w-3 h-3" />
                      {item.detectedLanguage.name} ({item.detectedLanguage.nativeName})
                    </span>

                    {/* Priority Badge */}
                    <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-lg flex items-center gap-1.5 ${
                      isCritical 
                        ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30 text-glow-rose' 
                        : isHigh 
                        ? 'bg-amber-500 text-slate-950 font-bold' 
                        : 'bg-blue-600/80 text-white'
                    }`}>
                      {isCritical && (
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                        </span>
                      )}
                      {item.priority.level} PRIORITY ({item.priority.score}/100)
                    </span>

                    {/* Category Tag */}
                    <span className="text-[11px] text-slate-300 font-medium px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800">
                      {item.category.name}
                    </span>
                  </div>

                  {/* Top Right Citizen & SLA */}
                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1 text-slate-300">
                      <strong>{item.citizenName}</strong> • {item.location}
                    </span>
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 border border-slate-800 font-mono text-[11px]">
                      <Clock className="w-3 h-3 text-amber-400" /> Target SLA: {item.priority.slaHours}h
                    </span>
                  </div>

                </div>

                {/* Complaint Body (Original Text) */}
                <div className="mb-3">
                  <p className={`text-sm text-slate-100 font-medium leading-relaxed ${
                    isHindi ? 'font-hindi text-base' : isTelugu ? 'font-telugu text-base' : ''
                  }`}>
                    "{item.originalText}"
                  </p>
                </div>

                {/* Side-by-Side Translation Card */}
                {item.translation?.isTranslated && (
                  <div className="mb-3 p-3 rounded-xl bg-slate-900/90 border border-purple-500/20 text-xs">
                    <div className="flex items-center justify-between text-purple-300 font-semibold mb-1">
                      <span className="flex items-center gap-1.5">
                        <Languages className="w-3.5 h-3.5" /> English Translation for Admin Action:
                      </span>
                    </div>
                    <p className="text-slate-200 italic">
                      "{item.translation.translatedText}"
                    </p>
                  </div>
                )}

                {/* Department Routing & Action Footer */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800/80 text-xs">
                  
                  {/* Department & Officer */}
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-indigo-400" />
                    <span className="text-slate-300 font-semibold">{item.department.name}</span>
                    <span className="text-slate-600">|</span>
                    <span className="text-slate-400">Nodal: <strong className="text-slate-200">{item.department.nodalOfficer}</strong></span>
                  </div>

                  {/* Status Dropdown Controller */}
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400 font-medium">Status:</span>
                    <select
                      value={item.status}
                      onChange={(e) => onStatusChange(item.ticketId, e.target.value)}
                      className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white font-semibold focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Assigned">Assigned</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Escalated">Escalated</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
