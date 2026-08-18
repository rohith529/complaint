import React, { useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Camera, 
  MapPin, 
  Send, 
  Sparkles, 
  CheckCircle2, 
  Globe, 
  QrCode, 
  Download, 
  Printer, 
  User,
  Zap,
  Building,
  ShieldCheck
} from 'lucide-react';
import { startVoiceRecording, speakText, isSpeechSupported } from '../services/speechEngine';
import GisMap from './GisMap';

export default function CitizenPortal({ onComplaintSubmitted, complaints = [] }) {
  const [selectedLang, setSelectedLang] = useState('te'); // Default Telugu
  const [citizenName, setCitizenName] = useState('');
  const [location, setLocation] = useState('Ward 4 - Dilsukhnagar Main Road');
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdReceipt, setCreatedReceipt] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleVoiceInput = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    setIsRecording(true);
    const recognition = startVoiceRecording(
      selectedLang,
      (transcript) => {
        setText(transcript);
        setIsRecording(false);
      },
      (err) => {
        setErrorMsg(err);
        setIsRecording(false);
      }
    );
  };

  const setSampleText = (presetLang, sampleText, sampleCitizen, sampleLocation) => {
    setSelectedLang(presetLang);
    setText(sampleText);
    setCitizenName(sampleCitizen);
    setLocation(sampleLocation);
    setErrorMsg('');
  };

  const handleSubmit = async () => {
    if (!text.trim()) {
      setErrorMsg('Please enter complaint text or use microphone voice recording.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          citizenName: citizenName || 'Citizen User',
          location: location || 'City Zone 2'
        })
      });

      const data = await res.json();
      if (data.success) {
        setCreatedReceipt(data.complaint);
        if (onComplaintSubmitted) onComplaintSubmitted();
        
        // Auto-read response aloud in native language
        speakText(data.complaint.autoResponse, data.complaint.detectedLanguage.code);
      } else {
        setErrorMsg(data.error || 'Submission failed.');
      }
    } catch (err) {
      setErrorMsg('Network error submitting complaint.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-panel p-6 rounded-2xl mb-8 border-indigo-500/30">
      
      {/* Kiosk Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-500 via-emerald-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 font-bold text-xl">
            🙋
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">
              Public Citizen Complaint Kiosk Portal
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Multi-lingual Voice & Text Public Grievance Portal for English, Hindi (हिंदी), and Telugu (తెలుగు).
            </p>
          </div>
        </div>

        {/* Trilingual Selector */}
        <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800">
          <button
            onClick={() => setSelectedLang('te')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-telugu transition-all ${
              selectedLang === 'te' ? 'bg-teal-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            తెలుగు (Telugu)
          </button>
          <button
            onClick={() => setSelectedLang('hi')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-hindi transition-all ${
              selectedLang === 'hi' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            हिंदी (Hindi)
          </button>
          <button
            onClick={() => setSelectedLang('en')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedLang === 'en' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {!createdReceipt ? (
        <div>
          
          {/* Quick Presets Banner */}
          <div className="mb-6">
            <label className="text-xs font-semibold text-slate-400 mb-2 block uppercase tracking-wider">
              Quick Click Test Complaints (Voice or Text):
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSampleText('te', 'మా వీధిలో రక్షిత మంచి నీటి పైపు పగిలి పోయింది. గత 2 రోజులుగా వేలాది లీటర్ల తాగునీరు వృధా అవుతోంది.', 'కె. వెంకటేశ్వర్లు', 'కూకట్‌పల్లి, జోన్ 4')}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-teal-300 font-telugu hover:border-teal-500 transition-all"
              >
                తెలుగు: మంచి నీటి పైపు పగిలింది
              </button>
              <button
                onClick={() => setSampleText('hi', 'अस्पताल के सामने ट्रांसफार्मर से चिंगारी निकल रही है और शॉर्ट सर्किट का खतरा है। बिजली गुल है।', 'अंजली गुप्ता', 'जिला अस्पताल मार्ग')}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-amber-300 font-hindi hover:border-amber-500 transition-all"
              >
                हिंदी: अस्पताल के सामने ट्रांसफार्मर
              </button>
              <button
                onClick={() => setSampleText('en', 'Garbage dumping site created outside emergency entrance spreading severe biohazard odor.', 'Dr. K. N. Rao', 'Central Hospital Ward 12')}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-indigo-300 hover:border-indigo-500 transition-all"
              >
                English: Biohazard Waste Dump
              </button>
            </div>
          </div>

          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-indigo-400" /> Your Full Name (ఆవేదనకారుడి పేరు / नाम)
              </label>
              <input
                type="text"
                placeholder="e.g. K. Venkateswarlu / अंजली गुप्ता"
                value={citizenName}
                onChange={(e) => setCitizenName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" /> Location / Ward / Zone (ప్రాంతం / स्थान)
              </label>
              <input
                type="text"
                placeholder="e.g. Ward 4 Dilsukhnagar / Civil Lines"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          {/* Text Area with Mic Recording Button */}
          <div className="mb-4 relative">
            <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                Speak or Type Your Complaint (సమస్యను వివరంగా చెప్పండి / शिकायत दर्ज करें)
              </span>
              <span className="text-[11px] text-teal-400 font-semibold">
                Mic Speech-to-Text Enabled ({selectedLang.toUpperCase()})
              </span>
            </label>

            <textarea
              rows={4}
              placeholder={selectedLang === 'hi' ? 'यहाँ अपनी शिकायत लिखें या माइक बटन दबाकर बोलें...' : selectedLang === 'te' ? 'ఇక్కడ మీ ఫిర్యాదు నమోదు చేయండి లేదా మైక్ నొక్కి మాట్లాడండి...' : 'Type or speak your complaint details here...'}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all ${
                selectedLang === 'hi' ? 'font-hindi' : selectedLang === 'te' ? 'font-telugu' : ''
              }`}
            ></textarea>

            {/* Mic Floating Button */}
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`absolute right-3 bottom-3 p-2.5 rounded-full text-white font-bold transition-all shadow-lg ${
                isRecording 
                  ? 'bg-rose-600 animate-pulse ring-4 ring-rose-500/30' 
                  : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/30'
              }`}
              title="Click to Record Voice (Speech-to-Text)"
            >
              {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
          </div>

          {/* Photo Attach Simulator */}
          <div className="mb-6 flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPhotoUploaded(!photoUploaded)}
              className={`px-4 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                photoUploaded 
                  ? 'bg-emerald-950 border-emerald-800 text-emerald-300' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Camera className="w-4 h-4 text-teal-400" />
              <span>{photoUploaded ? '✓ Photo Attachment Attached' : '+ Snap/Attach Geo-tagged Photo'}</span>
            </button>

            {photoUploaded && (
              <span className="text-xs text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Geo-location locked (Lat: 17.3850, Lon: 78.4867)
              </span>
            )}
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-xs text-rose-300">
              {errorMsg}
            </div>
          )}

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || !text.trim()}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 via-emerald-500 to-indigo-600 hover:from-teal-400 hover:to-indigo-500 text-white font-extrabold text-sm transition-all shadow-lg shadow-teal-500/25 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Routing to Department...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Complaint & Get Official Ticket Receipt</span>
              </>
            )}
          </button>

        </div>
      ) : (
        /* Instant Printable / Viewable Citizen Receipt Badge */
        <div className="p-6 rounded-xl bg-slate-900 border border-emerald-500/40 animate-fadeIn">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-800 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">
                  Complaint Filed & Routed Successfully!
                </h3>
                <p className="text-xs text-emerald-400">
                  Official Municipal Ticket Receipt Generated
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => speakText(createdReceipt.autoResponse, createdReceipt.detectedLanguage.code)}
                className="px-3 py-1.5 rounded-lg bg-indigo-950 text-indigo-300 border border-indigo-800 text-xs font-semibold flex items-center gap-1.5"
              >
                <Volume2 className="w-4 h-4 text-indigo-400" />
                <span>🔊 Listen Confirmation</span>
              </button>

              <button
                onClick={() => setCreatedReceipt(null)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
              >
                File Another Complaint
              </button>
            </div>
          </div>

          {/* Receipt Details Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-xs">
            <div>
              <div className="text-slate-400">Ticket Registration Number:</div>
              <div className="font-mono text-xl font-extrabold text-emerald-300">#{createdReceipt.ticketId}</div>
            </div>

            <div>
              <div className="text-slate-400">Assigned Nodal Department:</div>
              <div className="font-bold text-white text-sm">{createdReceipt.department.name}</div>
              <div className="text-slate-400">Officer: {createdReceipt.department.nodalOfficer}</div>
            </div>

            <div>
              <div className="text-slate-400">Target SLA Resolution Time:</div>
              <div className="font-bold text-amber-300">{createdReceipt.priority.slaHours} Hours ({createdReceipt.priority.level} PRIORITY)</div>
            </div>

            <div>
              <div className="text-slate-400">Detected Language:</div>
              <div className="font-semibold text-slate-200">{createdReceipt.detectedLanguage.name} ({createdReceipt.detectedLanguage.nativeName})</div>
            </div>
          </div>

          {/* Native Language Auto-Response Box */}
          <div className="p-3.5 rounded-xl bg-indigo-950/60 border border-indigo-800 mb-4">
            <div className="text-[11px] font-semibold text-indigo-300 mb-1 flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" /> Official Citizen Auto-Acknowledgement ({createdReceipt.detectedLanguage.code.toUpperCase()}):
            </div>
            <p className={`text-sm text-indigo-100 font-medium ${
              createdReceipt.detectedLanguage.code === 'hi' ? 'font-hindi' : createdReceipt.detectedLanguage.code === 'te' ? 'font-telugu' : ''
            }`}>
              "{createdReceipt.autoResponse}"
            </p>
          </div>

          {/* Simulated QR Code Receipt Footer */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs">
            <div className="flex items-center gap-3">
              <QrCode className="w-10 h-10 text-slate-400" />
              <div>
                <div className="font-mono font-bold text-slate-200">Scan QR Code to Track Ticket Live</div>
                <div className="text-[10px] text-slate-500">Track at: http://localhost:3000/track/#{createdReceipt.ticketId}</div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Embedded GIS Ward Map */}
      <div className="mt-8">
        <GisMap complaints={complaints} />
      </div>

    </div>
  );
}
