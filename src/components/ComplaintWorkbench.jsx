import React, { useState } from 'react';
import { 
  Languages, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Globe, 
  ShieldAlert, 
  Building2, 
  MessageSquare, 
  ArrowRight,
  User,
  MapPin,
  FileCode,
  Zap
} from 'lucide-react';

const PRESETS = [
  {
    lang: "te",
    label: "తెలుగు: తాగునీటి పైపు పగిలింది",
    text: "మా వీధిలో రక్షిత మంచి నీటి పైపు పగిలి పోయింది. గత 2 రోజులుగా వేలాది లీటర్ల తాగునీరు వృధా అవుతోంది.",
    citizen: "కె. వెంకటేశ్వర్లు (K. Venkatesh)",
    location: "కూకట్‌పల్లి హౌసింగ్ బోర్డు, జోన్ 4"
  },
  {
    lang: "hi",
    label: "हिंदी: अस्पताल के पास शार्ट सर्किट",
    text: "अस्पताल के सामने ट्रांसफार्मर से चिंगारी निकल रही है और शॉर्ट सर्किट का खतरा है। बिजली गुल है।",
    citizen: "अंजली गुप्ता (Anjali Gupta)",
    location: "सिविल लाइंस, जिला अस्पताल मार्ग, लखनऊ"
  },
  {
    lang: "te",
    label: "తెలుగు: రోడ్డుపై విద్యుత్ స్తంభం పడింది",
    text: "మా ప్రాంతంలో విద్యుత్ స్తంభం పడిపోయి దారికి అడ్డంగా ఉంది. వైర్లు కిందపడి కరెంట్ షాక్ ప్రమాదం ఉంది.",
    citizen: "ఎస్. ఆంజనేయులు (S. Anjaneyulu)",
    location: "దిల్‌సుఖ్‌నగర్ మెయిన్ రోడ్డు"
  },
  {
    lang: "hi",
    label: "हिंदी: सीवर का पानी रोड पर",
    text: "मुख्य मार्ग पर सीवर का गंदा पानी बह रहा है जिससे बीमारियों का खतरा बढ़ गया है।",
    citizen: "सुरेश कुमार (Suresh Kumar)",
    location: "इंद्रा नगर मार्केट क्रॉस"
  },
  {
    lang: "en",
    label: "English: Hospital Entrance Biohazard",
    text: "Garbage dumping site created outside emergency entrance spreading severe biohazard odor near central hospital.",
    citizen: "Dr. K. N. Rao",
    location: "City Civil Hospital Campus, Ward 12"
  }
];

export default function ComplaintWorkbench({ onComplaintSubmitted }) {
  const [text, setText] = useState('');
  const [citizenName, setCitizenName] = useState('');
  const [location, setLocation] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const loadPreset = (preset) => {
    setText(preset.text);
    setCitizenName(preset.citizen);
    setLocation(preset.location);
    setAnalysisResult(null);
    setSavedSuccess(false);
    setErrorMsg('');
  };

  const handleAnalyze = async (saveToDb = false) => {
    if (!text.trim()) {
      setErrorMsg('Please enter complaint text in English, Hindi, or Telugu.');
      return;
    }

    setErrorMsg('');
    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/complaints/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          citizenName: citizenName || 'Anonymous Citizen',
          location: location || 'City Zone Central',
          save: saveToDb
        })
      });

      const data = await response.json();
      if (data.success) {
        setAnalysisResult(data.analysis);
        if (saveToDb) {
          setSavedSuccess(true);
          if (onComplaintSubmitted) onComplaintSubmitted();
        }
      } else {
        setErrorMsg(data.error || 'Failed to analyze complaint text.');
      }
    } catch (err) {
      setErrorMsg('Network error connecting to backend API.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="glass-panel p-6 rounded-2xl mb-8 border-indigo-500/20">
      
      {/* Workbench Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-extrabold text-white">
              Live Trilingual Complaint Analyzer & Routing Workbench
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Test instant language detection, translation, priority scoring, explainable reasoning, and automated routing for English, Hindi, and Telugu.
          </p>
        </div>

        <span className="self-start md:self-auto text-xs px-3 py-1 rounded-full bg-indigo-950/80 text-indigo-300 font-mono border border-indigo-800/50">
          POST /api/complaints/analyze
        </span>
      </div>

      {/* Quick Test Presets */}
      <div className="mb-6">
        <label className="text-xs font-semibold text-slate-400 mb-2 block uppercase tracking-wider">
          Quick Demo Preset Examples (Click to Auto-fill):
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => loadPreset(p)}
              className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 transition-all flex items-center gap-1.5"
            >
              <span className={`w-2 h-2 rounded-full ${p.lang === 'hi' ? 'bg-amber-400' : p.lang === 'te' ? 'bg-teal-400' : 'bg-indigo-400'}`}></span>
              <span>{p.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Input Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-indigo-400" /> Citizen Name
          </label>
          <input
            type="text"
            placeholder="e.g. K. Venkateswarlu / अंजली गुप्ता"
            value={citizenName}
            onChange={(e) => setCitizenName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-indigo-400" /> Location / Ward / Zone
          </label>
          <input
            type="text"
            placeholder="e.g. Ward 12 / Dilsukhnagar / Gomti Nagar"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      {/* Complaint Text Area */}
      <div className="mb-4">
        <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Languages className="w-3.5 h-3.5 text-indigo-400" /> Complaint Text (English / हिंदी / తెలుగు)
          </span>
          <span className="text-[11px] text-slate-500">Auto-detects language</span>
        </label>
        <textarea
          rows={4}
          placeholder="Paste or type complaint in English, Hindi (Devanagari script), or Telugu (Telugu script)..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all font-sans"
        ></textarea>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-xs text-rose-300">
          {errorMsg}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => handleAnalyze(false)}
          disabled={isAnalyzing || !text.trim()}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-xs transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2 disabled:opacity-50"
        >
          {isAnalyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Running NLP Pipeline...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              <span>Run Intelligence Pipeline</span>
            </>
          )}
        </button>

        <button
          onClick={() => handleAnalyze(true)}
          disabled={isAnalyzing || !text.trim()}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-600/30 flex items-center gap-2 disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          <span>Analyze & Save Complaint</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="mt-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-800 text-xs text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Complaint analyzed and successfully added to the live system database!</span>
        </div>
      )}

      {/* Pipeline Visual Inspection Results */}
      {analysisResult && (
        <div className="mt-8 pt-6 border-t border-slate-800 animate-fadeIn">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Pipeline Execution Analysis Result (Ticket #{analysisResult.ticketId})
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">
              {analysisResult.timestamp}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* Step 1: Language Detection */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" /> 1. Language Detection
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800/40">
                  {(analysisResult.detectedLanguage.confidence * 100).toFixed(0)}% Confidence
                </span>
              </div>
              <div className="text-lg font-bold text-white mb-1">
                {analysisResult.detectedLanguage.name} ({analysisResult.detectedLanguage.nativeName})
              </div>
              <p className="text-xs text-slate-400">
                Script: <span className="text-slate-200 font-mono">{analysisResult.detectedLanguage.script}</span>
              </p>
            </div>

            {/* Step 2: Intelligent Translation */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-purple-400 uppercase tracking-wider flex items-center gap-1">
                  <Languages className="w-3.5 h-3.5" /> 2. English Translation
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/40">
                  {analysisResult.translation.isTranslated ? 'Translated' : 'Native English'}
                </span>
              </div>
              <p className="text-xs text-slate-200 italic line-clamp-3">
                "{analysisResult.translation.translatedText}"
              </p>
            </div>

            {/* Step 3: Categorization */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-teal-400 uppercase tracking-wider flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" /> 3. Categorization
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800/40">
                  {(analysisResult.category.confidenceScore * 100).toFixed(0)}% Match
                </span>
              </div>
              <div className="text-sm font-bold text-white mb-1">
                {analysisResult.category.name}
              </div>
              <p className="text-xs text-teal-300/80 font-hindi">
                {analysisResult.category.nameHindi} | <span className="font-telugu">{analysisResult.category.nameTelugu}</span>
              </p>
            </div>

            {/* Step 4: Urgency & Priority Detection */}
            <div className={`p-4 rounded-xl bg-slate-900/90 border ${
              analysisResult.priority.level === 'CRITICAL' ? 'border-rose-500/50 bg-rose-950/20' :
              analysisResult.priority.level === 'HIGH' ? 'border-amber-500/50 bg-amber-950/20' : 'border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-rose-400 uppercase tracking-wider flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> 4. Priority & Urgency Risk
                </span>
                <span className={`text-[10px] px-2 py-0.5 font-bold rounded ${
                  analysisResult.priority.level === 'CRITICAL' ? 'bg-rose-600 text-white' :
                  analysisResult.priority.level === 'HIGH' ? 'bg-amber-500 text-black' : 'bg-blue-600 text-white'
                }`}>
                  {analysisResult.priority.level} ({analysisResult.priority.score}/100)
                </span>
              </div>
              <div className="text-xs font-semibold text-slate-300 mb-1">
                Target SLA Resolution: <span className="text-white font-bold">{analysisResult.priority.slaHours} hours</span>
              </div>
              <div className="text-[11px] text-slate-400">
                <span className="font-semibold text-slate-300 block mb-1">Explainable AI Reasoning:</span>
                <ul className="list-disc pl-4 space-y-0.5 text-[10px]">
                  {analysisResult.priority.reasoning.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Step 5: Department Routing */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" /> 5. Department Assignment
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800/40">
                  {analysisResult.department.code}
                </span>
              </div>
              <div className="text-xs font-bold text-white mb-1">
                {analysisResult.department.name}
              </div>
              <p className="text-[11px] text-slate-400">
                Nodal Officer: <span className="text-slate-200 font-semibold">{analysisResult.department.nodalOfficer}</span>
              </p>
              <p className="text-[10px] text-slate-500 mt-1 italic">
                Action: {analysisResult.department.recommendedAction}
              </p>
            </div>

            {/* Step 6: Native Auto-Response */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-indigo-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-indigo-300 uppercase tracking-wider flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5" /> 6. Native Auto-Response
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800/40">
                  {analysisResult.detectedLanguage.code.toUpperCase()} Response
                </span>
              </div>
              <p className={`text-xs text-indigo-200 bg-indigo-950/40 p-2.5 rounded-lg border border-indigo-900/50 ${
                analysisResult.detectedLanguage.code === 'hi' ? 'font-hindi' :
                analysisResult.detectedLanguage.code === 'te' ? 'font-telugu' : ''
              }`}>
                "{analysisResult.autoResponse}"
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
