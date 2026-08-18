import React, { useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Camera, 
  Send, 
  CheckCircle2, 
  Globe, 
  QrCode, 
  User, 
  FileText, 
  Building2, 
  ShieldCheck, 
  Clock, 
  PhoneCall, 
  ShoppingBag, 
  Sparkles
} from 'lucide-react';
import { startVoiceRecording, speakText } from '../services/speechEngine';
import GisMap from './GisMap';

export default function CustomerPortal({ onComplaintSubmitted, complaints = [] }) {
  const [selectedLang, setSelectedLang] = useState('te'); // Default Telugu
  const [customerName, setCustomerName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [receiptAttached, setReceiptAttached] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdReceipt, setCreatedReceipt] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleVoiceInput = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    setIsRecording(true);
    startVoiceRecording(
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

  const loadCustomerPreset = (lang, presetText, presetName, presetRef) => {
    setSelectedLang(lang);
    setText(presetText);
    setCustomerName(presetName);
    setOrderRef(presetRef);
    setErrorMsg('');
  };

  const handleSubmit = async () => {
    if (!text.trim()) {
      setErrorMsg('Please enter complaint details or click the microphone to speak your issue.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const locationString = orderRef ? `${orderRef} | Customer Portal` : 'Customer Direct Portal';
      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          citizenName: customerName || 'Valued Customer',
          location: locationString
        })
      });

      const data = await res.json();
      if (data.success) {
        setCreatedReceipt(data.complaint);
        if (onComplaintSubmitted) onComplaintSubmitted();
        
        // Read native response aloud
        speakText(data.complaint.autoResponse, data.complaint.detectedLanguage.code);
      } else {
        setErrorMsg(data.error || 'Failed to register customer complaint.');
      }
    } catch (err) {
      setErrorMsg('Network error submitting complaint to customer care.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-panel p-6 lg:p-8 rounded-3xl mb-8 border-indigo-500/30">
      
      {/* Portal Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 font-bold text-2xl">
            🛍️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-white">
                Customer Care & Service Complaint Portal
              </h2>
              <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                24/7 MULTILINGUAL SUPPORT
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Submit product, billing, or technical service complaints in English, Hindi (हिंदी), or Telugu (తెలుగు).
            </p>
          </div>
        </div>

        {/* Trilingual Language Selector Tabs */}
        <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-900 border border-slate-800">
          <button
            onClick={() => setSelectedLang('te')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-telugu transition-all ${
              selectedLang === 'te' ? 'bg-teal-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            తెలుగు (Telugu)
          </button>
          <button
            onClick={() => setSelectedLang('hi')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-hindi transition-all ${
              selectedLang === 'hi' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            हिंदी (Hindi)
          </button>
          <button
            onClick={() => setSelectedLang('en')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedLang === 'en' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {!createdReceipt ? (
        <div>
          
          {/* Quick Customer Sample Presets */}
          <div className="mb-6">
            <label className="text-xs font-semibold text-slate-400 mb-2 block uppercase tracking-wider">
              Quick Test Customer Complaint Examples (Click to Auto-fill):
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => loadCustomerPreset('te', 'నేను మీ కంపెనీ నుండి కొనుగోలు చేసిన వాషింగ్ మెషిన్ 2 రోజులకే పనిచేయడం ఆగిపోయింది. మోటార్ నుండి పొగ వస్తోంది, వెంటనే రీప్లేస్ చేయండి.', 'కె. వెంకటేశ్వర్లు (K. Venkatesh)', 'Order #ORD-99482')}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-teal-300 font-telugu hover:border-teal-500 transition-all"
              >
                తెలుగు: వాషింగ్ మెషిన్ రిపేర్ & రీప్లేస్‌మెంట్
              </button>
              <button
                onClick={() => loadCustomerPreset('hi', 'मैंने आपकी कंपनी से जो एयर कंडीशनर खरीदा था, उससे पानी टपक रहा है और कूलिंग बिल्कुल नहीं हो रही है। तुरंत तकनीशियन भेजें।', 'राकेश शर्मा (Rakesh Sharma)', 'Order #ORD-55419')}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-amber-300 font-hindi hover:border-amber-500 transition-all"
              >
                हिंदी: एसी कूलिंग प्रॉब्लम शिकायत
              </button>
              <button
                onClick={() => loadCustomerPreset('en', 'High speed Fiber internet service disconnected unexpectedly during business hours. Requesting urgent tech support.', 'David Miller', 'Account #ACC-88201')}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-indigo-300 hover:border-indigo-500 transition-all"
              >
                English: Fiber Internet Outage
              </button>
            </div>
          </div>

          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-indigo-400" /> Customer Name (వినియోగదారుడి పేరు / नाम)
              </label>
              <input
                type="text"
                placeholder="e.g. K. Venkateshwarlu / राकेश शर्मा"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-indigo-400" /> Customer Mobile / Email
              </label>
              <input
                type="text"
                placeholder="e.g. +91 98765 43210 / customer@email.com"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 text-indigo-400" /> Order / Account Reference #
              </label>
              <input
                type="text"
                placeholder="e.g. ORD-99482 / ACC-40921"
                value={orderRef}
                onChange={(e) => setOrderRef(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 font-mono placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          {/* Customer Textarea + Microphone Speech-to-Text Button */}
          <div className="mb-4 relative">
            <label className="text-xs font-semibold text-slate-400 mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-400" /> Describe Your Complaint / Service Issue (సమస్య వివరాలు)
              </span>
              <span className="text-[11px] text-teal-400 font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Voice AI Speech-to-Text Enabled ({selectedLang.toUpperCase()})
              </span>
            </label>

            <textarea
              rows={4}
              placeholder={
                selectedLang === 'hi' ? 'यहाँ अपनी समस्या लिखें या माइक बटन दबाकर हिंदी में बोलें...' :
                selectedLang === 'te' ? 'ఇక్కడ మీ సమస్య వివరించండి లేదా మైక్ నొక్కి తెలుగులో మాట్లాడండి...' :
                'Describe product defect, billing error, or service outage details...'
              }
              value={text}
              onChange={(e) => setText(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all ${
                selectedLang === 'hi' ? 'font-hindi' : selectedLang === 'te' ? 'font-telugu' : ''
              }`}
            ></textarea>

            {/* Voice Mic Record Trigger */}
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`absolute right-3 bottom-3 p-2.5 rounded-full text-white font-bold transition-all shadow-lg ${
                isRecording 
                  ? 'bg-rose-600 animate-pulse ring-4 ring-rose-500/30' 
                  : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/30'
              }`}
              title="Click to Record Customer Voice (Speech-to-Text)"
            >
              {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
          </div>

          {/* Photo / Invoice Attachment */}
          <div className="mb-6 flex items-center gap-4">
            <button
              type="button"
              onClick={() => setReceiptAttached(!receiptAttached)}
              className={`px-4 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                receiptAttached 
                  ? 'bg-emerald-950 border-emerald-800 text-emerald-300' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Camera className="w-4 h-4 text-teal-400" />
              <span>{receiptAttached ? '✓ Invoice / Photo Attached' : '+ Attach Product Photo or Invoice Receipt'}</span>
            </button>

            {receiptAttached && (
              <span className="text-xs text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Attached: product_defect_photo.png (Geo-Verified)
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
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 hover:from-indigo-500 hover:to-teal-400 text-white font-extrabold text-sm transition-all shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Analyzing & Routing to Support Team...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Complaint & Generate Customer Support Ticket</span>
              </>
            )}
          </button>

        </div>
      ) : (
        /* Customer Confirmation Receipt Badge */
        <div className="p-6 rounded-2xl bg-slate-900 border border-emerald-500/40 animate-fadeIn">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-800 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">
                  Customer Complaint Registered Successfully!
                </h3>
                <p className="text-xs text-emerald-400">
                  Official Support Ticket Issued
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => speakText(createdReceipt.autoResponse, createdReceipt.detectedLanguage.code)}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-950 text-indigo-300 border border-indigo-800 text-xs font-semibold flex items-center gap-1.5"
              >
                <Volume2 className="w-4 h-4 text-indigo-400" />
                <span>🔊 Listen Confirmation ({createdReceipt.detectedLanguage.code.toUpperCase()})</span>
              </button>

              <button
                onClick={() => setCreatedReceipt(null)}
                className="px-3.5 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
              >
                Submit Another Complaint
              </button>
            </div>
          </div>

          {/* Receipt Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-xs">
            <div>
              <div className="text-slate-400">Support Ticket ID:</div>
              <div className="font-mono text-xl font-extrabold text-emerald-300">#{createdReceipt.ticketId}</div>
            </div>

            <div>
              <div className="text-slate-400">Assigned Service Department:</div>
              <div className="font-bold text-white text-sm">{createdReceipt.department.name}</div>
              <div className="text-slate-400">Officer: {createdReceipt.department.nodalOfficer}</div>
            </div>

            <div>
              <div className="text-slate-400">SLA Resolution Window:</div>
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
              <Globe className="w-3.5 h-3.5" /> Official Automated Customer Acknowledgement ({createdReceipt.detectedLanguage.code.toUpperCase()}):
            </div>
            <p className={`text-sm text-indigo-100 font-medium ${
              createdReceipt.detectedLanguage.code === 'hi' ? 'font-hindi' : createdReceipt.detectedLanguage.code === 'te' ? 'font-telugu' : ''
            }`}>
              "{createdReceipt.autoResponse}"
            </p>
          </div>

          {/* Scannable QR Code Footer */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
            <div className="flex items-center gap-3">
              <QrCode className="w-10 h-10 text-slate-400" />
              <div>
                <div className="font-mono font-bold text-slate-200">Customer Ticket QR Receipt</div>
                <div className="text-[10px] text-slate-500">Track real-time resolution timeline at: http://localhost:3000/track/#{createdReceipt.ticketId}</div>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
