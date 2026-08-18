/**
 * Priority Detection Engine & Explainable Urgency Scoring.
 * Evaluates urgency factors, hazard severity, corporate risk, and SLA targets.
 */

const CRITICAL_KEYWORDS = [
  "short circuit", "spark", "electric shock", "current leaking", "fire", "exploded", "unauthorized", "hacked", "security breach", "manhole", "icu", "emergency",
  "toxic", "chemical spill", "hazard containment", "serious injury", "industrial accident",
  "शॉर्ट सर्किट", "करंट आ रहा", "आग", "चिंगारी", "अनधिकृत", "हैक", "इमरजेंसी",
  "షార్ట్ సర్క్యూట్", "షాక్", "నిప్పు", "కరెంట్ షాక్", "అనధికారిక", "పేలిపోయి", "ఐసీయూ"
];

const HIGH_KEYWORDS = [
  "dirty water", "contaminated", "epidemic", "sewage overflow", "foul smell", "defective", "burnt", "damaged", "potholes", "pothole",
  "fiber connection", "broken", "2 days", "3 days", "disease risk", "4-way intersection",
  "salary not credited", "not credited", "consecutive month", "payroll", "missing safety guard", "injury", "accident site",
  "misleading", "cashback not applied", "not applied", "advertisement promised",
  "बीमारी", "गंदा पानी", "सीवर ओवरफ्लो", "खराब", "कंप्रेसर", "दूषित", "डंपिंग",
  "కలుషిత నీరు", "మురికి నీరు", "సీవరేజ్ పొంగి", "కాలిపోయి", "గాయపడుతున్నారు", "3 రోజులుగా"
];

const MEDIUM_KEYWORDS = [
  "flickering", "low pressure", "mosquito", "courier", "package", "traffic", "slow", "delay", "tiles", "intermittently",
  "debit charged twice", "duplicate invoice", "footpath", "firmware", "bug", "crash", "app crash",
  "leave application pending", "pending approval", "firmware update", "feature request",
  "धीमी", "देरी", "धीमा", "मच्छर", "ट्रैकिंग", "जाम", "टाइलें", "गेटवे", "दोपहर",
  "ఆలస్యం", "దోమలు", "తక్కువ", "లైట్లు వెలగడం లేదు", "ట్రాకింగ్", "4 రోజులుగా"
];

export function analyzePriority(text, translatedText, categoryId) {
  const content = `${text} ${translatedText}`.toLowerCase();
  
  let score = 25; // Base score (LOW)
  const reasoning = [];
  const matchedTriggers = [];

  // Check Critical
  let isCritical = false;
  for (const kw of CRITICAL_KEYWORDS) {
    if (content.includes(kw.toLowerCase())) {
      isCritical = true;
      score += 55;
      reasoning.push("Severe Electrocution / Fire / Life Hazard / Data Security Breach Detected");
      matchedTriggers.push(kw);
      break;
    }
  }

  // Check High
  if (!isCritical) {
    let isHigh = false;
    for (const kw of HIGH_KEYWORDS) {
      if (content.includes(kw.toLowerCase())) {
        isHigh = true;
        score += 30;
        reasoning.push("Product Hardware Burnt / Water Contamination / High Hazard Outage");
        matchedTriggers.push(kw);
        break;
      }
    }

    // Check Medium
    if (!isHigh) {
      for (const kw of MEDIUM_KEYWORDS) {
        if (content.includes(kw.toLowerCase())) {
          score += 15;
          reasoning.push("Moderate Operational Disruption / Service Delay");
          matchedTriggers.push(kw);
          break;
        }
      }
    }
  }

  // Cap score at 100
  score = Math.min(100, Math.max(15, score));

  let priorityLevel = "LOW";
  let slaHours = 72;
  let color = "emerald";

  if (score >= 75) {
    priorityLevel = "CRITICAL";
    slaHours = 2;
    color = "rose";
  } else if (score >= 50) {
    priorityLevel = "HIGH";
    slaHours = 12;
    color = "amber";
  } else if (score >= 35) {
    priorityLevel = "MEDIUM";
    slaHours = 24;
    color = "blue";
  } else {
    priorityLevel = "LOW";
    slaHours = 72;
    color = "emerald";
  }

  if (reasoning.length === 0) {
    reasoning.push(`Standard routine complaint in ${categoryId.replace('_', ' ')} requiring normal SLA window.`);
  }

  return {
    level: priorityLevel,
    score,
    slaHours,
    color,
    reasoning: Array.from(new Set(reasoning)),
    matchedRiskIndicators: matchedTriggers
  };
}
