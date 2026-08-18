/**
 * Automatic Language Detector for English, Hindi, and Telugu scripts.
 * Uses Unicode range matching and character frequency analysis.
 */

export function detectLanguage(text) {
  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    return {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      confidence: 1.0,
      script: 'Latin'
    };
  }

  const str = text.trim();
  let devanagariCount = 0; // Hindi
  let teluguCount = 0;     // Telugu
  let latinCount = 0;      // English
  let totalAlpha = 0;

  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    
    // Devanagari range (U+0900 to U+097F)
    if (code >= 0x0900 && code <= 0x097F) {
      devanagariCount++;
      totalAlpha++;
    }
    // Telugu range (U+0C00 to U+0C7F)
    else if (code >= 0x0C00 && code <= 0x0C7F) {
      teluguCount++;
      totalAlpha++;
    }
    // Latin range (Basic & Latin-1 Supplement)
    else if ((code >= 0x0041 && code <= 0x005A) || (code >= 0x0061 && code <= 0x007A)) {
      latinCount++;
      totalAlpha++;
    }
  }

  if (totalAlpha === 0) {
    return {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      confidence: 0.85,
      script: 'Latin'
    };
  }

  const devanagariRatio = devanagariCount / totalAlpha;
  const teluguRatio = teluguCount / totalAlpha;
  const latinRatio = latinCount / totalAlpha;

  // Determine dominant language
  if (devanagariCount > teluguCount && devanagariCount > latinCount) {
    const confidence = Math.min(0.99, Math.max(0.75, devanagariRatio + 0.25));
    return {
      code: 'hi',
      name: 'Hindi',
      nativeName: 'हिंदी',
      confidence: parseFloat(confidence.toFixed(2)),
      script: 'Devanagari'
    };
  } else if (teluguCount > devanagariCount && teluguCount > latinCount) {
    const confidence = Math.min(0.99, Math.max(0.75, teluguRatio + 0.25));
    return {
      code: 'te',
      name: 'Telugu',
      nativeName: 'తెలుగు',
      confidence: parseFloat(confidence.toFixed(2)),
      script: 'Telugu'
    };
  } else {
    // English or Latin script default
    const confidence = Math.min(0.99, Math.max(0.80, latinRatio + 0.15));
    return {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      confidence: parseFloat(confidence.toFixed(2)),
      script: 'Latin'
    };
  }
}
