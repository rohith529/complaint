/**
 * Corporate Department Categorization Engine.
 * Matches multi-lingual patterns (English, Hindi, Telugu) to 12 Company Working Departments.
 */

const CATEGORY_DEFINITIONS = {
  IT_INFRA: {
    id: "it_infra",
    name: "IT & Technical Infrastructure",
    nameHindi: "IT एवं तकनीकी अवसंरचना विभाग",
    nameTelugu: "ఐటీ మరియు సాంకేతిక మౌలిక విభాగం",
    icon: "Server",
    keywords: [
      "server", "crash", "cloud", "vpn", "login", "portal", "bug", "app", "internet", "outage",
      "software", "network", "disconnection", "broadband", "fiber", "bandwidth", "website", "database",
      "सर्वर", "क्रैश", "क्लाउड", "लॉगिन", "पोर्टल", "बग", "ऐप", "इंटरनेट", "आउटेज", "सॉफ्टवेयर", "नेटवर्क",
      "సర్వర్", "క్రాష్", "లాగిన్", "పోర్టల్", "యాప్", "ఇంటర్నెట్", "నెట్‌వర్క్", "సాఫ్ట్‌వేర్", "కనెక్షన్"
    ]
  },
  FINANCE_BILLING: {
    id: "finance_billing",
    name: "Finance, Billing & Accounts",
    nameHindi: "वित्त, बिलिंग एवं खाता विभाग",
    nameTelugu: "ఫైనాన్స్, బిల్లింగ్ మరియు ఖాతాల విభాగం",
    icon: "CreditCard",
    keywords: [
      "bill", "billing", "invoice", "refund", "debit", "double charge", "payment", "tax", "overcharge",
      "receipt", "tariff", "gateway", "subscription", "emi", "loan", "credit",
      "बिल", "बिलिंग", "इनवॉइस", "रिफंड", "कट गए", "भुगतान", "टैक्स", "ज्यादा बिल", "पेमेंट", "रसीद", "खाता",
      "బిల్లు", "ఇన్‌వాయిస్", "రీఫండ్", "పన్ను", "చెల్లింపు", "ఎక్కువ బిల్లు", "రసీదు", "ఖాతా"
    ]
  },
  PRODUCT_ENGINEERING: {
    id: "product_engineering",
    name: "Product Quality & Hardware Engg",
    nameHindi: "उत्पाद गुणवत्ता एवं हार्डवेयर इंजीनियरिंग",
    nameTelugu: "ప్రోడక్ట్ క్వాలిటీ మరియు ఇంజనీరింగ్ విభాగం",
    icon: "Cpu",
    keywords: [
      "defective", "broken", "damaged", "appliance", "hardware", "motor", "smoke", "screen", "cooling",
      "spark", "warranty", "replacement", "compressor", "burnt", "manufacturing",
      "खराब", "टूटा हुआ", "क्षतिग्रस्त", "हार्डवेयर", "मोटर", "धुआं", "स्क्रीन", "कूलिंग", "वारंटी",
      "పనిచేయడం లేదు", "పగిలిపోయింది", "పొగ", "మోటార్", "స్క్రీన్", "హార్డ్‌వేర్", "వారంటీ"
    ]
  },
  LOGISTICS_SUPPLY: {
    id: "logistics_supply",
    name: "Supply Chain & Logistics Ops",
    nameHindi: "सप्लाई चेन एवं लॉजिस्टिक्स विभाग",
    nameTelugu: "సప్లై చైన్ మరియు రవాణా నిర్వహణ విభాగం",
    icon: "Truck",
    keywords: [
      "delivery", "shipping", "courier", "package", "delay", "warehouse", "tracking", "dispatch",
      "order", "transport", "parcel", "shipment", "consignment", "return", "exchange",
      "डिलीवरी", "शिपिंग", "कूरियर", "पैकेज", "देरी", "वेयरहाउस", "ट्रैकिंग", "आर्डर", "परिवहन",
      "డెలివరీ", "షిప్పింగ్", "కొరియర్", "ప్యాకేజ్", "ఆలస్యం", "ఆర్డర్", "ట్రాకింగ్"
    ]
  },
  CUSTOMER_CARE: {
    id: "customer_care",
    name: "Customer Success & Support",
    nameHindi: "ग्राहक सफलता एवं कस्टमर केयर",
    nameTelugu: "కస్టమర్ కేర్ మరియు సపోర్ట్ విభాగం",
    icon: "Headphones",
    keywords: [
      "agent", "support", "call center", "customer care", "response", "behavior", "helpdesk",
      "resolution", "unhelpful", "rude", "ignored", "pending",
      "कस्टमर केयर", "सपोर्ट", "एजेंट", "कॉल सेंटर", "हेल्पडेस्क", "व्यवहार", "समाधान",
      "కస్టమర్ కేర్", "సపోర్ట్", "ఏజెంట్", "కాల్ సెంటర్", "హెల్ప్‌డెస్క్"
    ]
  },
  COMPLIANCE_LEGAL: {
    id: "compliance_legal",
    name: "Legal, Compliance & Data Privacy",
    nameHindi: "कानूनी, अनुपालन एवं डेटा गोपनीयता",
    nameTelugu: "లీగల్ మరియు నిబంధనల విభాగం",
    icon: "ShieldCheck",
    keywords: [
      "unauthorized", "security", "privacy", "data", "breach", "legal", "terms", "fraud",
      "hacked", "compliance", "gdpr", "deletion", "policy", "violation",
      "अनधिकृत", "सुरक्षा", "डेटा", "कानूनी", "धोखाधड़ी", "हैक", "प्राइवेसी",
      "అనధికారిక", "భద్రత", "డేటా", "లీగల్", "మోసం", "హ్యాక్"
    ]
  },
  FACILITIES_OPS: {
    id: "facilities_ops",
    name: "Facilities & Store Operations",
    nameHindi: "कॉर्पोरेट सुविधाएं एवं स्टोर ऑपरेशंस",
    nameTelugu: "కార్పొరేట్ సదుపాయాల విభాగం",
    icon: "Building",
    keywords: [
      "store", "outlet", "air conditioning", "electricity", "maintenance", "building", "cleanliness",
      "facility", "lift", "showroom", "hvac", "electrical", "panel",
      "स्टोर", "आउटलेट", "एसी", "बिजली", "रखरखाव", "इमारत", "सफाई",
      "స్టోర్", "అవుట్‌లెట్", "ఏసీ", "కరెంట్", "నిర్వహణ", "భవనం"
    ]
  },
  HR_DEPARTMENT: {
    id: "hr_department",
    name: "Human Resources & Payroll",
    nameHindi: "मानव संसाधन एवं वेतन विभाग",
    nameTelugu: "మానవ వనరులు మరియు జీతాల విభాగం",
    icon: "Users",
    keywords: [
      "salary", "payroll", "hr", "leave", "attendance", "appraisal", "transfer", "promotion",
      "resignation", "offer letter", "joining", "employee", "workplace", "harassment",
      "वेतन", "पेरोल", "एचआर", "छुट्टी", "उपस्थिति", "अप्रेजल", "तबादला", "पदोन्नति", "कर्मचारी",
      "జీతం", "పేరోల్", "హెచ్ఆర్", "సెలవు", "హాజరు", "ఉద్యోగి", "పదోన్నతి", "బదిలీ"
    ]
  },
  SALES_MARKETING: {
    id: "sales_marketing",
    name: "Sales & Marketing Operations",
    nameHindi: "बिक्री एवं विपणन विभाग",
    nameTelugu: "అమ్మకాలు మరియు మార్కెటింగ్ విభాగం",
    icon: "TrendingUp",
    keywords: [
      "offer", "discount", "coupon", "promotion", "advertisement", "misleading", "sale", "deal",
      "cashback", "loyalty", "points", "campaign", "reward",
      "ऑफर", "छूट", "कूपन", "प्रमोशन", "विज्ञापन", "गलत जानकारी", "सेल", "कैशबैक",
      "ఆఫర్", "డిస్కౌంట్", "కూపన్", "ప్రమోషన్", "ప్రకటన", "సేల్", "క్యాష్‌బ్యాక్"
    ]
  },
  RESEARCH_DEVELOPMENT: {
    id: "research_development",
    name: "Research & Development (R&D)",
    nameHindi: "अनुसंधान एवं विकास विभाग",
    nameTelugu: "పరిశోధన మరియు అభివృద్ధి విభాగం",
    icon: "FlaskConical",
    keywords: [
      "prototype", "feature request", "bug report", "feedback", "suggestion", "improvement",
      "testing", "beta", "firmware", "update", "version", "product feedback",
      "सुझाव", "फीचर", "बीटा", "फर्मवेयर", "अपडेट", "प्रोटोटाइप", "परीक्षण",
      "సూచన", "ఫీచర్", "బీటా", "ఫర్మ్‌వేర్", "అప్‌డేట్", "పరీక్ష", "అభిప్రాయం"
    ]
  },
  HEALTH_SAFETY: {
    id: "health_safety",
    name: "Health, Safety & Environment",
    nameHindi: "स्वास्थ्य, सुरक्षा एवं पर्यावरण विभाग",
    nameTelugu: "ఆరోగ్యం, భద్రత మరియు పర్యావరణ విభాగం",
    icon: "HeartPulse",
    keywords: [
      "health", "safety", "accident", "injury", "fire safety", "hazard", "first aid", "emergency exit",
      "ambulance", "sick", "contamination", "pollution", "environment", "hygiene",
      "स्वास्थ्य", "सुरक्षा", "दुर्घटना", "चोट", "आग सुरक्षा", "खतरा", "एंबुलेंस", "प्रदूषण",
      "ఆరోగ్యం", "భద్రత", "ప్రమాదం", "గాయం", "అగ్ని భద్రత", "అంబులెన్స్", "కాలుష్యం"
    ]
  },
  TRAINING_DEVELOPMENT: {
    id: "training_development",
    name: "Training & Skill Development",
    nameHindi: "प्रशिक्षण एवं कौशल विकास विभाग",
    nameTelugu: "శిక్షణ మరియు నైపుణ్య అభివృద్ధి విభాగం",
    icon: "GraduationCap",
    keywords: [
      "training", "skill", "workshop", "certification", "course", "learning", "onboarding",
      "induction", "mentor", "coaching", "development program",
      "प्रशिक्षण", "कौशल", "वर्कशॉप", "सर्टिफिकेशन", "कोर्स", "ऑनबोर्डिंग", "मेंटर",
      "శిక్షణ", "నైపుణ్యం", "వర్క్‌షాప్", "సర్టిఫికేషన్", "కోర్సు", "ఆన్‌బోర్డింగ్"
    ]
  }
};

export function categorizeComplaint(text, translatedText = "") {
  const fullContent = `${text} ${translatedText}`.toLowerCase();

  let bestMatchCategory = CATEGORY_DEFINITIONS.CUSTOMER_CARE; // Default fallback
  let highestScore = 0;
  const matchDetails = {};

  for (const [catKey, catObj] of Object.entries(CATEGORY_DEFINITIONS)) {
    let currentScore = 0;
    const matchedKeywords = [];

    for (const kw of catObj.keywords) {
      if (fullContent.includes(kw.toLowerCase())) {
        currentScore += 1;
        matchedKeywords.push(kw);
      }
    }

    matchDetails[catKey] = { score: currentScore, keywords: matchedKeywords };

    if (currentScore > highestScore) {
      highestScore = currentScore;
      bestMatchCategory = catObj;
    }
  }

  return {
    id: bestMatchCategory.id,
    name: bestMatchCategory.name,
    nameHindi: bestMatchCategory.nameHindi,
    nameTelugu: bestMatchCategory.nameTelugu,
    icon: bestMatchCategory.icon,
    confidenceScore: Math.min(0.98, Math.max(0.65, 0.5 + highestScore * 0.15)),
    matchedKeywords: matchDetails[bestMatchCategory.id]?.keywords || []
  };
}
