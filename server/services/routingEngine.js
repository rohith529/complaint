/**
 * Enterprise Corporate Routing Engine.
 * Assigns complaints to 12 company working departments, corporate officers, and resolution action plans.
 */

import { detectLanguage } from './languageDetector.js';
import { translateComplaint, generateNativeAutoResponse } from './translator.js';
import { categorizeComplaint } from './categorizer.js';
import { analyzePriority } from './priorityEngine.js';

const CORPORATE_DEPARTMENT_ROUTING_TABLE = {
  it_infra: {
    code: "DEPT_IT_INFRA_01",
    deptName: "IT Infrastructure & Cloud Ops",
    deptNameHindi: "IT एवं क्लाउड ऑपरेशंस विभाग",
    deptNameTelugu: "ఐటీ మరియు క్లౌడ్ ఆపరేషన్స్ విభాగం",
    nodalOfficer: "Vikram Aditya (VP Technology)",
    contactEmail: "it-ops@byteforce.com",
    recommendedAction: "Issue priority P1 incident ticket; dispatch DevOps engineer to restart cloud nodes."
  },
  finance_billing: {
    code: "DEPT_FINANCE_02",
    deptName: "Corporate Billing & Accounts",
    deptNameHindi: "कॉर्पोरेट बिलिंग एवं लेखा विभाग",
    deptNameTelugu: "కార్పొరేట్ బిల్లింగ్ మరియు అకౌంట్స్",
    nodalOfficer: "Smt. Meenakshi Sundaram (CFO)",
    contactEmail: "billing-support@byteforce.com",
    recommendedAction: "Hold disputed invoice charge; initiate automated refund audit via payment gateway API."
  },
  product_engineering: {
    code: "DEPT_ENG_QUALITY_03",
    deptName: "Product Quality & Hardware Engg",
    deptNameHindi: "उत्पाद गुणवत्ता एवं हार्डवेयर इंजीनियरिंग",
    deptNameTelugu: "ప్రోడక్ట్ క్వాలిటీ మరియు హార్డ్‌వేర్ ఇంజనీరింగ్",
    nodalOfficer: "Er. Rajesh Verma (Head of Quality)",
    contactEmail: "hardware-qa@byteforce.com",
    recommendedAction: "Schedule priority home technician visit; issue advance replacement unit under warranty."
  },
  logistics_supply: {
    code: "DEPT_LOGISTICS_04",
    deptName: "Supply Chain & Fulfillment Ops",
    deptNameHindi: "सप्लाई चेन एवं पूर्ति संचालन",
    deptNameTelugu: "సప్లై చైన్ మరియు ఫుల్‌ఫిల్‌మెంట్ విభాగం",
    nodalOfficer: "Shri Arunkumar V. (Logistics Lead)",
    contactEmail: "logistics@byteforce.com",
    recommendedAction: "Flag courier tracking anomaly; dispatch priority express replacement from nearest hub."
  },
  customer_care: {
    code: "DEPT_CUST_CARE_05",
    deptName: "Customer Success Escalation Cell",
    deptNameHindi: "ग्राहक सफलता एस्केलेशन सेल",
    deptNameTelugu: "కస్టమర్ సక్సెస్ విభాగం",
    nodalOfficer: "Priya Deshmukh (Customer Success Director)",
    contactEmail: "vip-care@byteforce.com",
    recommendedAction: "Assign dedicated senior support specialist; contact customer via voice hotline."
  },
  compliance_legal: {
    code: "DEPT_COMPLIANCE_06",
    deptName: "Legal, Security & Compliance",
    deptNameHindi: "कानूनी, सुरक्षा एवं अनुपालन सेल",
    deptNameTelugu: "లీగల్ మరియు సెక్యూరిటీ విభాగం",
    nodalOfficer: "Dr. K. N. Rao (Chief Information Security Officer)",
    contactEmail: "security-compliance@byteforce.com",
    recommendedAction: "Lock unauthorized credentials; initiate internal SOC security investigation."
  },
  facilities_ops: {
    code: "DEPT_FACILITIES_07",
    deptName: "Corporate Facilities & Outlet Maintenance",
    deptNameHindi: "कॉर्पोरेट सुविधाएं एवं आउटलेट रखरखाव",
    deptNameTelugu: "కార్పొరేట్ సదుపాయాలు మరియు స్టోర్ నిర్వహణ",
    nodalOfficer: "Sunil Patil (Facilities Director)",
    contactEmail: "facilities@byteforce.com",
    recommendedAction: "Dispatch emergency HVAC/electrical repair squad to store outlet immediately."
  },
  hr_department: {
    code: "DEPT_HR_08",
    deptName: "Human Resources & Payroll",
    deptNameHindi: "मानव संसाधन एवं वेतन विभाग",
    deptNameTelugu: "మానవ వనరులు మరియు జీతాల విభాగం",
    nodalOfficer: "Ms. Kavitha Rao (Chief HR Officer)",
    contactEmail: "hr@byteforce.com",
    recommendedAction: "Escalate to CHRO; initiate payroll audit or HR grievance redressal within 24h."
  },
  sales_marketing: {
    code: "DEPT_SALES_09",
    deptName: "Sales & Marketing Operations",
    deptNameHindi: "बिक्री एवं विपणन विभाग",
    deptNameTelugu: "అమ్మకాలు మరియు మార్కెటింగ్ విభాగం",
    nodalOfficer: "Mr. Rajan Mehta (VP Sales & Marketing)",
    contactEmail: "sales@byteforce.com",
    recommendedAction: "Review offer/discount discrepancy; verify campaign terms and issue corrected cashback."
  },
  research_development: {
    code: "DEPT_RD_10",
    deptName: "Research & Development (R&D)",
    deptNameHindi: "अनुसंधान एवं विकास विभाग",
    deptNameTelugu: "పరిశోధన మరియు అభివృద్ధి విభాగం",
    nodalOfficer: "Dr. Preethi Nair (Head of R&D)",
    contactEmail: "rd@byteforce.com",
    recommendedAction: "Log feature/bug in internal tracker; assign to product sprint for next release cycle."
  },
  health_safety: {
    code: "DEPT_HSE_11",
    deptName: "Health, Safety & Environment",
    deptNameHindi: "स्वास्थ्य, सुरक्षा एवं पर्यावरण विभाग",
    deptNameTelugu: "ఆరోగ్యం, భద్రత మరియు పర్యావరణ విభాగం",
    nodalOfficer: "Dr. Arvind Swamy (HSE Director)",
    contactEmail: "hse@byteforce.com",
    recommendedAction: "Dispatch HSE safety officer to site; raise incident report and file regulatory compliance note."
  },
  training_development: {
    code: "DEPT_TD_12",
    deptName: "Training & Skill Development",
    deptNameHindi: "प्रशिक्षण एवं कौशल विकास विभाग",
    deptNameTelugu: "శిక్షణ మరియు నైపుణ్య అభివృద్ధి విభాగం",
    nodalOfficer: "Ms. Sunita Bose (L&D Head)",
    contactEmail: "training@byteforce.com",
    recommendedAction: "Schedule remedial training session; share course materials and update LMS enrollment."
  }
};

export function processComplaintAnalysis(text, citizenName = "Valued Customer", location = "Customer Direct Portal") {
  const timestamp = new Date().toISOString();
  const ticketId = `TCK-${Math.floor(100000 + Math.random() * 900000)}`;

  const language = detectLanguage(text);
  const translation = translateComplaint(text, language.code);
  const category = categorizeComplaint(text, translation.translatedText);
  const priority = analyzePriority(text, translation.translatedText, category.id);
  const deptInfo = CORPORATE_DEPARTMENT_ROUTING_TABLE[category.id] || CORPORATE_DEPARTMENT_ROUTING_TABLE.customer_care;

  const autoResponse = generateNativeAutoResponse(
    language.code, ticketId,
    language.code === 'hi' ? deptInfo.deptNameHindi : language.code === 'te' ? deptInfo.deptNameTelugu : deptInfo.deptName,
    priority.slaHours
  );

  return {
    ticketId, timestamp, citizenName, location,
    originalText: text,
    detectedLanguage: language,
    translation, category, priority,
    department: {
      code: deptInfo.code,
      name: deptInfo.deptName,
      nameHindi: deptInfo.deptNameHindi,
      nameTelugu: deptInfo.deptNameTelugu,
      nodalOfficer: deptInfo.nodalOfficer,
      contactEmail: deptInfo.contactEmail,
      recommendedAction: deptInfo.recommendedAction
    },
    autoResponse,
    status: "Assigned"
  };
}
