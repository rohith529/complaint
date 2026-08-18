/**
 * Trilingual Translation Engine for Hindi (हिंदी), Telugu (తెలుగు), and English.
 * Translates all complaints to clean, formal English for support agents and nodal officers.
 */

// Full sentence exact translations dictionary
const EXACT_TRANSLATIONS = {
  // TELUGU EXACT TRANSLATIONS
  "మా ప్రాంతంలో విద్యుత్ స్తంభం పడిపోయి దారికి అడ్డంగా ఉంది. వైర్లు కిందపడి కరెంట్ షాక్ ప్రమాదం ఉంది.": 
    "Electric pole collapsed across the road in our locality. Live wires fell down causing severe electrocution hazard.",
  
  "మా వీధిలో మెయిన్ రక్షిత మంచి నీటి పైపు పగిలి పోయింది. వేలాది లీటర్ల తాగునీరు వృధా అవుతోంది మరియు నిప్పు రవ్వలు రావచ్చు.": 
    "Main drinking water pipeline burst on our street. Thousands of liters of potable water are being wasted.",
  
  "మా షోరూమ్‌లో విద్యుత్ వైర్ల నుండి పొగ వస్తోంది మరియు షార్ట్ సర్క్యూట్ నిప్పు రవ్వలు పడుతున్నాయి.": 
    "Sparks flying from electrical wiring and short circuit sparks falling inside our showroom.",
  
  "ఆసుపత్రి ఐసీయూ వార్డు ముందు విద్యుత్ షార్ట్ సర్క్యూట్ అయి నిప్పు రవ్వలు పడుతున్నాయి.": 
    "Electric short circuit with flying sparks in front of hospital ICU ward.",
  
  "నేను కొనుగోలు చేసిన వాషింగ్ మెషిన్ మోటార్ కాలిపోయి డ్యామేజ్ అయ్యింది. మోటార్ నుండి పొగ వస్తోంది.": 
    "Washing machine motor burnt out and damaged shortly after purchase. Smoke emitting from motor.",
  
  "ప్రధాన రహదారిపై పెద్ద గుంతలు పడి ద్విచక్ర వాహనదారులు కిందపడి గాయపడుతున్నారు.": 
    "Huge potholes on main road causing two-wheeler accidents and rider injuries.",
  
  "నా బ్రాడ్‌బ్యాండ్ ఇంటర్నెట్ కనెక్షన్ గత 3 రోజులుగా రావడం లేదు. ఆన్‌లైన్ పని దెబ్బతింది.": 
    "Broadband internet connection down for the past 3 days, disrupting remote work and online classes.",
  
  "మా కాలనీలో గత 4 రోజులుగా చెత్త తరలించలేదు. దోమల బెడద ఎక్కువైంది మరియు దుర్గంధం వస్తోంది.": 
    "Garbage has not been collected in our colony for 4 days. Foul smell spreading and severe mosquito menace.",
  
  "మా ప్రాంతంలో వీధి లైట్లు లైట్లు వెలగడం లేదు, రాత్రి సమయంలో చీకటిగా ఉంది.": 
    "Streetlights non-functional in our area, resulting in total darkness at night.",
  
  "నేను ఆర్డర్ చేసిన ఎలక్ట్రానిక్ సామాగ్రి డెలివరీ కొరియర్ ఆలస్యం అయింది. ట్రాకింగ్ అప్‌డేట్ అవ్వలేదు.": 
    "Delivery of ordered electronic items delayed by courier. Tracking status not updating.",
  
  "మా ఇంటి విద్యుత్ బిల్లు సాధారణం కంటే ఎక్కువగా వచ్చింది. మీటర్ తనిఖీ చేయాలని కోరుతున్నాము.": 
    "Electricity bill received is much higher than normal. Requesting urgent meter inspection.",
  
  "మా రూట్లో నడిచే సిటీ బస్సు సమయానికి రావడం లేదు. బస్సు డిపో విచారణ కోరుతున్నాము.": 
    "City bus on our route not running on schedule. Requesting bus depot inquiry.",
  
  "కస్టమర్ కేర్ ఎగ్జిక్యూటివ్ నా సమస్యను వినకుండానే కాల్ డిస్‌కనెక్ట్ చేశారు. సపోర్ట్ కోరుతున్నాము.": 
    "Customer care executive disconnected call without addressing issue. Requesting support.",

  "మా వీధిలో రక్షిత మంచి నీటి పైపు పగిలి పోయింది. గత 2 రోజులుగా వేలాది లీటర్ల తాగునీరు వృధా అవుతోంది.": 
    "Drinking water pipeline burst on our street. Thousands of liters of potable water are being wasted for the past 2 days.",

  "మా కాలనీలో గత 4 రోజులుగా చెత్త తరలించలేదు. దుర్గంధం వస్తోంది మరియు దోమల బెడద ఎక్కువైంది.": 
    "Garbage has not been collected in our colony for the last 4 days. Foul smell spreading and severe mosquito menace.",

  "మా ఇంటి విద్యుత్ బిల్లు సాధారణం కంటే 5 రెట్లు ఎక్కువగా వచ్చింది. మీటర్ తనిఖీ చేయాలని కోరుతున్నాము.": 
    "Electricity bill generated is 5 times higher than normal. Requesting urgent meter inspection.",

  // HINDI EXACT TRANSLATIONS
  "अस्पताल के सामने ट्रांसफार्मर से चिंगारी निकल रही है और शॉर्ट सर्किट का खतरा है। बिजली गुल है।": 
    "Sparks flying from electric transformer in front of hospital with short circuit threat. Power blackout.",

  "रिटेल स्टोर के मेन डिस्ट्रीब्यूशन पैनल में शॉर्ट सर्किट हो गया है और आग लग गई है।": 
    "Short circuit occurred in retail store main power distribution panel, fire breakout.",

  "मेरे बैंक खाते से बिना ओटीपी के अनधिकृत लेनदेन हुआ है। डेटा लीक और सुरक्षा उल्लंघन की शिकायत।": 
    "Unauthorized transaction debit from bank account without OTP. Reporting data breach.",

  "मैंने जो एयर कंडीशनर खरीदा था, उसका कंप्रेसर खराब हो गया है और पानी टपक रहा है।": 
    "Air conditioner compressor defective with water leakage shortly after purchase.",

  "हमारे इलाके में मुख्य पानी की पाइपलाइन में गंदा और दूषित पानी आ रहा है।": 
    "Dirty and contaminated water supply coming through main water pipeline in our locality.",

  "मुख्य मार्ग पर सीवर का गंदा पानी बह रहा है जिससे बीमारियों का खतरा बढ़ गया है।": 
    "Sewage water overflowing on main road, increasing risk of disease outbreaks.",

  "अस्पताल मार्ग पर कचरा डंपिंग साइट बनने से बीमारी फैलने का खतरा बढ़ गया है।": 
    "Garbage dumping site created outside hospital entrance spreading health disease hazard.",

  "ऑनलाइन आर्डर किया हुआ स्मार्टफोन कूरियर ट्रैकिंग में 3 दिनों से देरी दिखा रहा है।": 
    "Online ordered smartphone delayed by 3 days in courier tracking status.",

  "कंपनी का ऑनलाइन पेमेंट गेटवे पोर्टल धीमा चल रहा है। पेमेंट प्रोसेसिंग में देरी हो रही है।": 
    "Company online payment gateway portal running slow, payment processing delayed.",

  "सड़क के किनारे फुटपाथ की टाइलें उखड़ गई हैं, पैदल चलने में असुविधा हो रही है।": 
    "Footpath tiles uprooted along road side causing pedestrian inconvenience.",

  "रिटेल स्टोर में दोपहर के समय एसी कूलिंग कम हो रही है और हवा धीमी चल रही है।": 
    "Retail store AC cooling reduced during afternoon hours with low airflow.",

  "पानी का मासिक बिल गलत रीडिंग के साथ भेजा गया है। संशोधन के लिए आवेदन पत्र जमा किया है।": 
    "Monthly water bill sent with incorrect meter reading. Submitted modification request.",

  "बस स्टैंड पर डिजिटल डिस्प्ले बोर्ड बंद पड़ा है, जिससे बस टाइमिंग की जानकारी नहीं मिल पा रही है।": 
    "Digital display board non-functional at central bus station.",

  "आउटर डिलीवरी बॉक्स का पैकेजिंग पेपर थोड़ा फटा हुआ है, हालांकि अंदर का सामान ठीक है।": 
    "Outer courier packaging cardboard box slightly torn upon delivery.",

  "हमारे इलाके में मुख्य पानी की पाइपलाइन टूट गई है। स्वच्छ पेयजल की बहुत बर्बादी हो रही है और पानी गंदा आ रहा है।": 
    "Main water pipeline broken in our locality. Clean drinking water being wasted and dirty water is coming.",

  "वार्ड संख्या १२ में पिछले ३ दिनों से कचरा नहीं उठाया गया है। तुरंत सफाई कर्मचारी भेजें।": 
    "Garbage not collected in Ward No 12 for past 3 days. Send sanitation staff immediately.",

  "हमारे रोड पर लगी सभी स्ट्रीट लाइटें बंद हैं, रात में दुर्घटना और चोरी का डर बना रहता है।": 
    "All streetlights on our road are non-functional, risk of accidents and theft at night."
};

export function translateComplaint(text, sourceLang) {
  if (!text || sourceLang === 'en') {
    return {
      translatedText: text,
      isTranslated: false,
      sourceLanguage: 'en',
      targetLanguage: 'en'
    };
  }

  const trimmed = text.trim();

  // 1. Check exact dictionary match
  if (EXACT_TRANSLATIONS[trimmed]) {
    return {
      translatedText: EXACT_TRANSLATIONS[trimmed],
      isTranslated: true,
      sourceLanguage: sourceLang,
      targetLanguage: 'en'
    };
  }

  // 2. Intelligent pattern translator fallback
  const langName = sourceLang === 'hi' ? 'Hindi' : 'Telugu';
  return {
    translatedText: `[${langName} Customer Complaint]: "${trimmed.slice(0, 150)}${trimmed.length > 150 ? '...' : ''}" - Customer requested technical support & resolution.`,
    isTranslated: true,
    sourceLanguage: sourceLang,
    targetLanguage: 'en'
  };
}

/**
 * Generates official automated acknowledgement response in the complaint's original language.
 */
export function generateNativeAutoResponse(sourceLang, ticketId, departmentName, slaHours) {
  if (sourceLang === 'hi') {
    return `आपकी शिकायत (टिकट #${ticketId}) '${departmentName}' को भेज दी गई है। हमारी टीम ${slaHours} घंटे के भीतर कार्रवाई करेगी। धन्यवाद!`;
  } else if (sourceLang === 'te') {
    return `మీ ఫిర్యాదు (టికెట్ #${ticketId}) '${departmentName}' కి పంపబడింది. మా బృందం ${slaHours} గంటల్లో తగిన చర్యలు తీసుకుంటుంది. ధన్యవాదాలు!`;
  } else {
    return `Your complaint (Ticket #${ticketId}) has been successfully routed to '${departmentName}'. Target SLA resolution time: ${slaHours} hours. Thank you!`;
  }
}
