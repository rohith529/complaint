import React, { useState } from 'react';
import { 
  Building2, 
  Server, 
  CreditCard, 
  Cpu, 
  Truck, 
  Headphones, 
  ShieldCheck, 
  Building, 
  Globe, 
  Clock, 
  FileJson,
  FileSpreadsheet
} from 'lucide-react';

const CORPORATE_DEPARTMENTS = [
  { id: 'ALL', name: 'All Company Divisions', nameHindi: 'सभी कंपनी प्रभाग', nameTelugu: 'అన్ని కంపెనీ విభాగాలు', icon: Building2 },
  { id: 'it_infra', name: 'IT & Cloud Infrastructure', nameHindi: 'IT एवं क्लाउड अवसंरचना', nameTelugu: 'ఐటీ మరియు క్లౌడ్ విభాగం', icon: Server },
  { id: 'finance_billing', name: 'Finance, Billing & Accounts', nameHindi: 'वित्त, बिलिंग एवं खाता', nameTelugu: 'ఫైనాన్స్ మరియు బిల్లింగ్', icon: CreditCard },
  { id: 'product_engineering', name: 'Product Quality & Hardware', nameHindi: 'उत्पाद गुणवत्ता एवं इंजीनियरिंग', nameTelugu: 'ప్రోడక్ట్ క్వాలిటీ మరియు ఇంజనీరింగ్', icon: Cpu },
  { id: 'logistics_supply', name: 'Supply Chain & Logistics', nameHindi: 'सप्लाई चेन एवं लॉजिस्टिक्स', nameTelugu: 'సప్లై చైన్ మరియు రవాణా నిర్వహణ', icon: Truck },
  { id: 'customer_care', name: 'Customer Success Care', nameHindi: 'ग्राहक सफलता एवं सपोर्ट', nameTelugu: 'కస్టమర్ కేర్ మరియు సపోర్ట్', icon: Headphones },
  { id: 'compliance_legal', name: 'Legal, Security & Privacy', nameHindi: 'कानूनी, सुरक्षा एवं गोपनीयता', nameTelugu: 'లీగల్ మరియు సెక్యూరిటీ విభాగం', icon: ShieldCheck },
  { id: 'facilities_ops', name: 'Corporate Facilities & Outlets', nameHindi: 'कॉर्पोरेट सुविधाएं एवं आउटलेट', nameTelugu: 'కార్పొరేట్ సదుపాయాల విభాగం', icon: Building }
];

export default function DepartmentExplorer({ complaints = [] }) {
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [selectedPriority, setSelectedPriority] = useState('ALL');
  const [selectedLang, setSelectedLang] = useState('ALL');

  // Filter complaints
  const filtered = complaints.filter(c => {
    if (selectedDept !== 'ALL' && c.category.id !== selectedDept) return false;
    if (selectedPriority !== 'ALL' && c.priority.level.toUpperCase() !== selectedPriority) return false;
    if (selectedLang !== 'ALL' && c.detectedLanguage.code.toUpperCase() !== selectedLang) return false;
    return true;
  });

  // Priority counts
  const criticalCount = filtered.filter(c => c.priority.level === 'CRITICAL').length;
  const highCount = filtered.filter(c => c.priority.level === 'HIGH').length;
  const mediumCount = filtered.filter(c => c.priority.level === 'MEDIUM').length;
  const lowCount = filtered.filter(c => c.priority.level === 'LOW').length;

  const exportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filtered, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `company_department_${selectedDept}_dataset.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const exportCsv = () => {
    const headers = ["TicketID", "CustomerName", "Location", "Language", "Priority", "Department", "OriginalText", "EnglishTranslation", "NodalOfficer", "SLA_Hours"];
    const rows = filtered.map(c => [
      c.ticketId,
      `"${c.citizenName}"`,
      `"${c.location}"`,
      c.detectedLanguage.name,
      c.priority.level,
      `"${c.category.name}"`,
      `"${c.originalText.replace(/"/g, '""')}"`,
      `"${(c.translation?.translatedText || '').replace(/"/g, '""')}"`,
      `"${c.department.nodalOfficer}"`,
      c.priority.slaHours
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", encodeURI(csvContent));
    downloadAnchor.setAttribute("download", `company_department_${selectedDept}_dataset.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="glass-panel p-6 lg:p-8 rounded-3xl mb-8 border-indigo-500/20">
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-indigo-400" />
            <h2 className="text-xl font-black text-white">
              Company Department Datasets & Priority Matrix Explorer
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Browse and export datasets categorized across 7 Company Working Divisions into Low, Medium, High, and Critical SLA levels.
          </p>
        </div>

        {/* Export Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={exportJson}
            className="px-3.5 py-2 rounded-xl bg-indigo-950 hover:bg-indigo-900 border border-indigo-800 text-indigo-300 text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
          >
            <FileJson className="w-4 h-4 text-indigo-400" />
            <span>Export JSON ({filtered.length})</span>
          </button>

          <button
            onClick={exportCsv}
            className="px-3.5 py-2 rounded-xl bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Corporate Department Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CORPORATE_DEPARTMENTS.map((dept) => {
          const Icon = dept.icon;
          const isSelected = selectedDept === dept.id;
          const count = dept.id === 'ALL' 
            ? complaints.length 
            : complaints.filter(c => c.category.id === dept.id).length;

          return (
            <button
              key={dept.id}
              onClick={() => setSelectedDept(dept.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                isSelected
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{dept.name}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                isSelected ? 'bg-indigo-950 text-indigo-200' : 'bg-slate-800 text-slate-400'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Priority Matrix Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        
        {/* Critical Card */}
        <div 
          onClick={() => setSelectedPriority(selectedPriority === 'CRITICAL' ? 'ALL' : 'CRITICAL')}
          className={`p-4 rounded-2xl cursor-pointer transition-all border ${
            selectedPriority === 'CRITICAL' 
              ? 'bg-rose-950/80 border-rose-500 text-white ring-2 ring-rose-500/40' 
              : 'bg-slate-900/80 border-rose-500/30 hover:bg-slate-800/80'
          }`}
        >
          <div className="flex items-center justify-between text-rose-300 font-bold text-xs mb-1">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span> CRITICAL PRIORITY
            </span>
            <span className="font-mono">2h SLA</span>
          </div>
          <div className="text-2xl font-black text-rose-100">{criticalCount} Tickets</div>
          <p className="text-[10px] text-rose-300/70 mt-1">Data Breach / Hardware Fire / Outage</p>
        </div>

        {/* High Card */}
        <div 
          onClick={() => setSelectedPriority(selectedPriority === 'HIGH' ? 'ALL' : 'HIGH')}
          className={`p-4 rounded-2xl cursor-pointer transition-all border ${
            selectedPriority === 'HIGH' 
              ? 'bg-amber-950/80 border-amber-500 text-white ring-2 ring-amber-500/40' 
              : 'bg-slate-900/80 border-amber-500/30 hover:bg-slate-800/80'
          }`}
        >
          <div className="flex items-center justify-between text-amber-300 font-bold text-xs mb-1">
            <span>HIGH PRIORITY</span>
            <span className="font-mono">12h SLA</span>
          </div>
          <div className="text-2xl font-black text-amber-100">{highCount} Tickets</div>
          <p className="text-[10px] text-amber-300/70 mt-1">Defective Product / Fiber Outage</p>
        </div>

        {/* Medium Card */}
        <div 
          onClick={() => setSelectedPriority(selectedPriority === 'MEDIUM' ? 'ALL' : 'MEDIUM')}
          className={`p-4 rounded-2xl cursor-pointer transition-all border ${
            selectedPriority === 'MEDIUM' 
              ? 'bg-blue-950/80 border-blue-500 text-white ring-2 ring-blue-500/40' 
              : 'bg-slate-900/80 border-blue-500/30 hover:bg-slate-800/80'
          }`}
        >
          <div className="flex items-center justify-between text-blue-300 font-bold text-xs mb-1">
            <span>MEDIUM PRIORITY</span>
            <span className="font-mono">24h SLA</span>
          </div>
          <div className="text-2xl font-black text-blue-100">{mediumCount} Tickets</div>
          <p className="text-[10px] text-blue-300/70 mt-1">Logistics Delay / Billing Inquiry</p>
        </div>

        {/* Low Card */}
        <div 
          onClick={() => setSelectedPriority(selectedPriority === 'LOW' ? 'ALL' : 'LOW')}
          className={`p-4 rounded-2xl cursor-pointer transition-all border ${
            selectedPriority === 'LOW' 
              ? 'bg-emerald-950/80 border-emerald-500 text-white ring-2 ring-emerald-500/40' 
              : 'bg-slate-900/80 border-emerald-500/30 hover:bg-slate-800/80'
          }`}
        >
          <div className="flex items-center justify-between text-emerald-300 font-bold text-xs mb-1">
            <span>LOW PRIORITY</span>
            <span className="font-mono">72h SLA</span>
          </div>
          <div className="text-2xl font-black text-emerald-100">{lowCount} Tickets</div>
          <p className="text-[10px] text-emerald-300/70 mt-1">Warranty Stamp / Account Queries</p>
        </div>

      </div>

      {/* Language Filter */}
      <div className="flex items-center gap-2 mb-6 text-xs">
        <span className="text-slate-400 font-semibold flex items-center gap-1">
          <Globe className="w-3.5 h-3.5 text-indigo-400" /> Filter Script:
        </span>
        {['ALL', 'EN', 'HI', 'TE'].map(lang => (
          <button
            key={lang}
            onClick={() => setSelectedLang(lang)}
            className={`px-3 py-1 rounded-lg font-bold transition-all ${
              selectedLang === lang ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            {lang === 'ALL' ? 'All (EN/HI/TE)' : lang === 'HI' ? 'हिंदी (Hindi)' : lang === 'TE' ? 'తెలుగు (Telugu)' : 'English'}
          </button>
        ))}
      </div>

      {/* Dataset Grid List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs">
            No complaints found for the selected company division or priority filter.
          </div>
        ) : (
          filtered.map((item) => {
            const isCritical = item.priority.level === 'CRITICAL';
            const isHigh = item.priority.level === 'HIGH';
            const isMedium = item.priority.level === 'MEDIUM';
            const isHindi = item.detectedLanguage.code === 'hi';
            const isTelugu = item.detectedLanguage.code === 'te';

            return (
              <div
                key={item.ticketId}
                className={`p-5 rounded-2xl bg-slate-900/90 border transition-all ${
                  isCritical ? 'border-rose-500/50 bg-rose-950/10' :
                  isHigh ? 'border-amber-500/40 bg-amber-950/10' :
                  isMedium ? 'border-blue-500/30' : 'border-emerald-500/30'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono font-bold text-xs text-white px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800">
                      #{item.ticketId}
                    </span>

                    <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-lg ${
                      isCritical ? 'bg-rose-600 text-white' :
                      isHigh ? 'bg-amber-500 text-slate-950' :
                      isMedium ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                    }`}>
                      {item.priority.level} ({item.priority.score}/100)
                    </span>

                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-950 text-indigo-300 border border-slate-800">
                      {item.detectedLanguage.name} ({item.detectedLanguage.nativeName})
                    </span>

                    <span className="text-[11px] font-bold text-slate-300 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800">
                      {item.category.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Target SLA: {item.priority.slaHours} Hours</span>
                  </div>
                </div>

                {/* Complaint Text */}
                <p className={`text-sm text-slate-100 font-medium my-2 ${
                  isHindi ? 'font-hindi text-base' : isTelugu ? 'font-telugu text-base' : ''
                }`}>
                  "{item.originalText}"
                </p>

                {/* English Translation */}
                {item.translation?.isTranslated && (
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-purple-500/20 text-xs text-purple-200 italic mb-2">
                    English Translation for Support Agent: "{item.translation.translatedText}"
                  </div>
                )}

                {/* Department Nodal Metadata */}
                <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 gap-2">
                  <div>
                    Company Division: <strong className="text-slate-200">{item.department.name}</strong> ({item.department.code})
                  </div>
                  <div>
                    Nodal Manager: <span className="text-slate-200 font-semibold">{item.department.nodalOfficer}</span> ({item.department.contactEmail})
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
