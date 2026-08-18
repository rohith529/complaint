import React from 'react';
import { 
  FileText, 
  AlertTriangle, 
  Languages, 
  Clock, 
  TrendingUp, 
  ShieldAlert,
  CheckCircle2
} from 'lucide-react';

export default function KpiCards({ stats }) {
  if (!stats) return null;

  const total = stats.totalComplaints || 0;
  const critical = stats.criticalUrgency || 0;
  const high = stats.highUrgency || 0;
  const criticalPercent = total > 0 ? ((critical / total) * 100).toFixed(0) : 0;

  const langEn = stats.languageBreakdown?.english || 0;
  const langHi = stats.languageBreakdown?.hindi || 0;
  const langTe = stats.languageBreakdown?.telugu || 0;

  const enPct = total > 0 ? ((langEn / total) * 100).toFixed(0) : 0;
  const hiPct = total > 0 ? ((langHi / total) * 100).toFixed(0) : 0;
  const tePct = total > 0 ? ((langTe / total) * 100).toFixed(0) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      
      {/* Card 1: Total Complaint Volume */}
      <div className="glass-panel glass-panel-hover p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl -mr-6 -mt-6"></div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Total Complaints
          </span>
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
            <FileText className="w-5 h-5" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-white tracking-tight">
            {total}
          </span>
          <span className="text-xs text-emerald-400 font-semibold flex items-center gap-0.5">
            <TrendingUp className="w-3.5 h-3.5" /> +100% active
          </span>
        </div>
        <p className="text-xs text-slate-400 mt-2">
          Processed across 7 civic departments
        </p>
      </div>

      {/* Card 2: Critical & Urgent Risk Alerts */}
      <div className="glass-panel glass-panel-hover p-5 rounded-2xl relative overflow-hidden border-rose-500/30">
        <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/15 rounded-full blur-xl -mr-6 -mt-6"></div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            Critical & Urgent
          </span>
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center border border-rose-500/20">
            <ShieldAlert className="w-5 h-5" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-rose-100 tracking-tight text-glow-rose">
            {critical + high}
          </span>
          <span className="text-xs text-rose-400 font-semibold">
            ({critical} Critical, {high} High)
          </span>
        </div>
        <p className="text-xs text-rose-300/80 mt-2">
          Requires immediate SLA response (&lt; 2 hrs)
        </p>
      </div>

      {/* Card 3: Trilingual Split */}
      <div className="glass-panel glass-panel-hover p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-xl -mr-6 -mt-6"></div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Language Mix (EN/HI/TE)
          </span>
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center border border-purple-500/20">
            <Languages className="w-5 h-5" />
          </div>
        </div>
        
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg font-bold text-slate-100">{langEn} EN</span>
          <span className="text-slate-600">•</span>
          <span className="text-lg font-bold text-amber-300 font-hindi">{langHi} हिंदी</span>
          <span className="text-slate-600">•</span>
          <span className="text-lg font-bold text-teal-300 font-telugu">{langTe} తెలుగు</span>
        </div>

        {/* Multi-color progress bar */}
        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden flex">
          <div style={{ width: `${enPct}%` }} className="bg-indigo-500 h-full" title={`English: ${enPct}%`}></div>
          <div style={{ width: `${hiPct}%` }} className="bg-amber-400 h-full" title={`Hindi: ${hiPct}%`}></div>
          <div style={{ width: `${tePct}%` }} className="bg-teal-400 h-full" title={`Telugu: ${tePct}%`}></div>
        </div>
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>EN: {enPct}%</span>
          <span>HI: {hiPct}%</span>
          <span>TE: {tePct}%</span>
        </div>
      </div>

      {/* Card 4: Target SLA & Automated Routing */}
      <div className="glass-panel glass-panel-hover p-5 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl -mr-6 -mt-6"></div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            SLA Compliance Rate
          </span>
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-emerald-300 tracking-tight">
            {stats.slaComplianceRate || 98.4}%
          </span>
          <span className="text-xs text-emerald-400 font-medium">
            Automated Routing
          </span>
        </div>
        <p className="text-xs text-slate-400 mt-2">
          Auto-assigned to 7 nodal officers
        </p>
      </div>

    </div>
  );
}
