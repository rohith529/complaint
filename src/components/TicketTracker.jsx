import React, { useState } from 'react';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Globe, 
  Building, 
  UserCheck, 
  Volume2,
  Sparkles,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { speakText } from '../services/speechEngine';

export default function TicketTracker({ complaints = [] }) {
  const [ticketInput, setTicketInput] = useState('');
  const [trackedData, setTrackedData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleTrack = async (idToTrack = ticketInput) => {
    if (!idToTrack.trim()) {
      setErrorMsg('Please enter a ticket ID (e.g. TCK-167850)');
      return;
    }

    setErrorMsg('');
    setIsSearching(true);

    try {
      const cleanId = idToTrack.trim().replace('#', '');
      const res = await fetch(`/api/complaints/track/${cleanId}`);
      const data = await res.json();

      if (data.success) {
        setTrackedData(data);
      } else {
        setErrorMsg(data.error || 'Ticket ID not found. Please verify and try again.');
        setTrackedData(null);
      }
    } catch (err) {
      setErrorMsg('Error connecting to ticket tracking service.');
    } finally {
      setIsSearching(false);
    }
  };

  const quickTrackSample = (ticketId) => {
    setTicketInput(ticketId);
    handleTrack(ticketId);
  };

  return (
    <div className="glass-panel p-6 rounded-2xl mb-8 border-indigo-500/20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Search className="w-5 h-5 text-indigo-400" />
            Citizen Ticket Tracker & Real-Time Timeline Portal
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Track your complaint status, assigned nodal officer, SLA target, and field resolution steps live.
          </p>
        </div>

        <span className="text-xs text-indigo-300 font-mono bg-indigo-950 px-3 py-1 rounded-full border border-indigo-800">
          Track My Ticket
        </span>
      </div>

      {/* Ticket Search Bar */}
      <div className="mb-6">
        <label className="text-xs font-semibold text-slate-400 mb-2 block uppercase tracking-wider">
          Enter Complaint Ticket ID (#TCK-XXXXXX):
        </label>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="e.g. TCK-167850 or TCK-939579"
            value={ticketInput}
            onChange={(e) => setTicketInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
            className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 font-mono focus:outline-none focus:border-indigo-500 transition-all"
          />
          <button
            onClick={() => handleTrack()}
            disabled={isSearching}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-xs transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Search className="w-4 h-4" />
            <span>Track Status</span>
          </button>
        </div>

        {/* Quick Click Samples */}
        {complaints.length > 0 && (
          <div className="flex items-center gap-2 mt-3 text-xs text-slate-400 flex-wrap">
            <span>Quick Samples:</span>
            {complaints.slice(0, 4).map(c => (
              <button
                key={c.ticketId}
                onClick={() => quickTrackSample(c.ticketId)}
                className="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-indigo-300 font-mono hover:border-indigo-500 transition-all text-[11px]"
              >
                #{c.ticketId} ({c.detectedLanguage.code.toUpperCase()})
              </button>
            ))}
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="mb-6 p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-xs text-rose-300">
          {errorMsg}
        </div>
      )}

      {/* Ticket Details & Step Timeline */}
      {trackedData && (
        <div className="pt-4 border-t border-slate-800 animate-fadeIn">
          
          {/* Top Summary Card */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-base font-extrabold text-white">#{trackedData.complaint.ticketId}</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-950 text-indigo-300 font-semibold border border-indigo-800">
                  {trackedData.complaint.detectedLanguage.name} ({trackedData.complaint.detectedLanguage.nativeName})
                </span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  trackedData.complaint.priority.level === 'CRITICAL' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-black'
                }`}>
                  {trackedData.complaint.priority.level} PRIORITY
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium italic mb-1">
                "{trackedData.complaint.originalText}"
              </p>
              {trackedData.complaint.translation?.isTranslated && (
                <p className="text-xs text-slate-400">
                  English Translation: <span className="text-slate-200">"{trackedData.complaint.translation.translatedText}"</span>
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => speakText(trackedData.complaint.autoResponse, trackedData.complaint.detectedLanguage.code)}
                className="px-3.5 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-indigo-800 text-indigo-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
              >
                <Volume2 className="w-4 h-4 text-indigo-400" />
                <span>🔊 Listen Confirmation ({trackedData.complaint.detectedLanguage.code.toUpperCase()})</span>
              </button>
            </div>
          </div>

          {/* Timeline Visual Progress Steps */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
              Real-Time Progress Timeline:
            </h4>

            {trackedData.timeline.map((step) => (
              <div key={step.step} className="flex items-start gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                  step.completed 
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/30' 
                    : 'bg-slate-800 text-slate-500'
                }`}>
                  {step.completed ? <CheckCircle2 className="w-5 h-5 text-slate-950" /> : step.step}
                </div>

                <div className={`flex-1 p-3.5 rounded-xl border ${
                  step.completed ? 'bg-slate-900/90 border-slate-800 text-slate-200' : 'bg-slate-950/40 border-slate-900 text-slate-500'
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-white">{step.title}</span>
                    <span className="text-[10px] font-mono text-slate-400">{step.time}</span>
                  </div>
                  <p className="text-xs text-slate-400">{step.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
