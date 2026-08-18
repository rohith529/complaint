import React, { useState } from 'react';
import { 
  Terminal, 
  Play, 
  Copy, 
  Check, 
  Code, 
  Globe, 
  Send, 
  Sparkles,
  Zap
} from 'lucide-react';

const API_SAMPLES = [
  {
    name: "Telugu Complaint (తెలుగు)",
    body: JSON.stringify({
      text: "మా వీధిలో రక్షిత మంచి నీటి పైపు పగిలి పోయింది. గత 2 రోజులుగా వేలాది లీటర్ల తాగునీరు వృధా అవుతోంది.",
      citizenName: "K. Venkateshwarlu",
      location: "Kukatpally Housing Board, Zone 4"
    }, null, 2)
  },
  {
    name: "Hindi Complaint (हिंदी)",
    body: JSON.stringify({
      text: "अस्पताल के सामने ट्रांसफार्मर से चिंगारी निकल रही है और शॉर्ट सर्किट का खतरा है। बिजली गुल है।",
      citizenName: "Anjali Gupta",
      location: "Civil Lines Ward 8"
    }, null, 2)
  },
  {
    name: "English Complaint",
    body: JSON.stringify({
      text: "High voltage fluctuation caused appliances to burn out near Sector 5 power grid station.",
      citizenName: "David Miller",
      location: "Tech Park Avenue, Ward 45"
    }, null, 2)
  }
];

export default function ApiTesterDrawer() {
  const [requestBody, setRequestBody] = useState(API_SAMPLES[0].body);
  const [responseOutput, setResponseOutput] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorText, setErrorText] = useState('');

  const handleRunApi = async () => {
    setIsLoading(true);
    setErrorText('');
    setResponseOutput(null);

    try {
      let parsedPayload;
      try {
        parsedPayload = JSON.parse(requestBody);
      } catch (e) {
        setErrorText('Invalid JSON syntax in request body.');
        setIsLoading(false);
        return;
      }

      const res = await fetch('/api/complaints/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsedPayload)
      });

      const data = await res.json();
      setResponseOutput(data);
    } catch (err) {
      setErrorText('Error connecting to API server.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyResponse = () => {
    if (!responseOutput) return;
    navigator.clipboard.writeText(JSON.stringify(responseOutput, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const curlSnippet = `curl -X POST http://localhost:5000/api/complaints/analyze \\\n  -H "Content-Type: application/json" \\\n  -d '${requestBody.replace(/\n/g, '')}'`;

  return (
    <div className="glass-panel p-6 rounded-2xl mb-8 border-emerald-500/20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-extrabold text-white">
              Interactive REST API Tester Sandbox
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Test the live REST endpoint <code className="text-emerald-300 bg-slate-900 px-1.5 py-0.5 rounded font-mono">POST /api/complaints/analyze</code> directly with custom payloads.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 font-mono border border-emerald-800">
            HTTP 200 OK
          </span>
        </div>
      </div>

      {/* Preset Payload Selectors */}
      <div className="mb-4">
        <label className="text-xs font-semibold text-slate-400 mb-2 block uppercase tracking-wider">
          Load Sample JSON Payloads:
        </label>
        <div className="flex flex-wrap gap-2">
          {API_SAMPLES.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => {
                setRequestBody(sample.body);
                setErrorText('');
              }}
              className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 transition-all font-medium"
            >
              {sample.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Request vs Response */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        
        {/* Request Editor */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5 text-indigo-400" /> Request Payload (JSON)
            </span>
            <span className="text-[10px] font-mono text-emerald-400">POST /api/complaints/analyze</span>
          </div>
          <textarea
            rows={10}
            value={requestBody}
            onChange={(e) => setRequestBody(e.target.value)}
            className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-indigo-200 focus:outline-none focus:border-indigo-500 transition-all"
          ></textarea>
        </div>

        {/* Response Viewer */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> API Response (JSON)
            </span>
            {responseOutput && (
              <button
                onClick={copyResponse}
                className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded border border-slate-800"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied!' : 'Copy JSON'}</span>
              </button>
            )}
          </div>
          
          <div className="w-full h-56 p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-400 overflow-auto">
            {isLoading ? (
              <div className="flex items-center justify-center h-full text-slate-500 gap-2">
                <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></div>
                <span>Executing REST request...</span>
              </div>
            ) : responseOutput ? (
              <pre className="whitespace-pre-wrap">{JSON.stringify(responseOutput, null, 2)}</pre>
            ) : errorText ? (
              <span className="text-rose-400">{errorText}</span>
            ) : (
              <span className="text-slate-600">// Response JSON will be rendered here after running API request.</span>
            )}
          </div>
        </div>

      </div>

      {/* Execute Button */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={handleRunApi}
          disabled={isLoading}
          className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-lg shadow-emerald-600/30 flex items-center gap-2 transition-all disabled:opacity-50"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>Execute Live API Request</span>
        </button>
      </div>

      {/* cURL Snippet Box */}
      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
        <div className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1">
          <Terminal className="w-3 h-3 text-slate-500" /> Equivalent cURL Command:
        </div>
        <pre className="font-mono text-[11px] text-slate-300 overflow-x-auto p-2 bg-slate-900 rounded">
          {curlSnippet}
        </pre>
      </div>

    </div>
  );
}
