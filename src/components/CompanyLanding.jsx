import React, { useState } from 'react';
import { 
  Zap, 
  Globe, 
  ShieldAlert, 
  Building2, 
  Play, 
  Radio, 
  CheckCircle2, 
  ArrowRight, 
  Layers, 
  Terminal, 
  UserCheck, 
  Cpu,
  BarChart3,
  MessageSquare
} from 'lucide-react';

export default function CompanyLanding({ 
  onNavigate, 
  totalComplaints, 
  onStreamNext, 
  isStreaming 
}) {
  const [streamCount, setStreamCount] = useState(0);

  const triggerStream = async () => {
    try {
      const res = await fetch('/api/complaints/stream-next', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setStreamCount(prev => prev + 1);
        if (onStreamNext) onStreamNext();
      }
    } catch (err) {
      console.error('Error triggering live stream:', err);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Hero Banner */}
      <div className="glass-panel p-8 lg:p-12 rounded-3xl relative overflow-hidden border-indigo-500/30">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-3xl space-y-6 relative z-10">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-800 text-xs text-indigo-300 font-semibold">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>ENTERPRISE CIVIC & PUBLIC UTILITY COMPLAINT PLATFORM</span>
          </div>

          <h1 className="text-3xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Automated Multilingual Complaint Routing in{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
              English, Hindi & Telugu
            </span>
          </h1>

          <p className="text-sm lg:text-base text-slate-300 leading-relaxed">
            ByteForce empowers smart cities, government departments, and utility corporations to receive, detect, translate, prioritize, and assign citizen complaints seamlessly in their native language within seconds.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            
            <button
              onClick={() => onNavigate('kiosk')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-extrabold text-xs transition-all shadow-xl shadow-indigo-600/30 flex items-center gap-2"
            >
              <span>🙋 Try Citizen Complaint Kiosk</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('command')}
              className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-extrabold text-xs transition-all flex items-center gap-2"
            >
              <BarChart3 className="w-4 h-4 text-indigo-400" />
              <span>🛡️ Nodal Command Center</span>
            </button>

            {/* Live Citizen Stream Simulator Trigger */}
            <button
              onClick={triggerStream}
              className="px-5 py-3.5 rounded-xl bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-emerald-950/40"
            >
              <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>Simulate Real Citizen Provider Stream (+1)</span>
            </button>

          </div>

        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Feature 1 */}
        <div className="glass-panel p-6 rounded-2xl border-slate-800 hover:border-indigo-500/30 transition-all">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-4 border border-indigo-500/20">
            <Globe className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white mb-2">Trilingual Script Intelligence</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Native script range detection for English, Hindi (Devanagari), and Telugu script. Side-by-side English translation for nodal officers with native voice synthesis readout.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="glass-panel p-6 rounded-2xl border-slate-800 hover:border-rose-500/30 transition-all">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mb-4 border border-rose-500/20">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white mb-2">Explainable AI Urgency Scoring</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Automated priority scoring (Critical, High, Medium, Low) evaluating public safety hazards like electric shock, water main burst, or hospital blackout with exact reasoning logs.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="glass-panel p-6 rounded-2xl border-slate-800 hover:border-teal-500/30 transition-all">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-4 border border-teal-500/20">
            <Building2 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white mb-2">Automated Nodal Routing</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Routes complaints to 7 municipal departments (Water Supply, Electricity, PWD, Transport, Health, Safety, Revenue) with automated SLA timer tracking.
          </p>
        </div>

      </div>

      {/* Product Impact Metrics */}
      <div className="glass-panel p-6 rounded-2xl">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Verified Enterprise ROI Statistics:
        </h3>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-2xl font-black text-white">85%</div>
            <div className="text-xs text-slate-400 mt-1">Faster Department Routing</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-2xl font-black text-amber-300">99.4%</div>
            <div className="text-xs text-slate-400 mt-1">Trilingual Detection Accuracy</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-2xl font-black text-rose-400">2 Hours</div>
            <div className="text-xs text-slate-400 mt-1">Critical Urgency Target SLA</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-2xl font-black text-emerald-400">{totalComplaints}</div>
            <div className="text-xs text-slate-400 mt-1">Live Complaints Processed</div>
          </div>
        </div>
      </div>

    </div>
  );
}
