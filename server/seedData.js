/**
 * Compact Dataset: 12 Complaints — 1 per Department, each with a distinct priority level.
 * Covers all 12 Company Working Divisions across EN / HI / TE.
 */
import { processComplaintAnalysis } from './services/routingEngine.js';

export const EXACT_40_DATASET = [

  // 1. IT & Cloud Infrastructure — CRITICAL
  {
    citizenName: "Robert Taylor",
    location: "Regional Office Server Room RO-04",
    text: "HVAC central air cooling unit exploded and leaking water inside main server room, fire and electrical threat."
  },

  // 2. Finance, Billing & Accounts — HIGH
  {
    citizenName: "Smt. Meenakshi Sundaram",
    location: "Account #ACC-33201 | Mumbai",
    text: "Enterprise billing gateway charged our corporate account twice. Duplicate invoice debit of ₹1,20,000 is damaged our financial records and requires urgent refund processing."
  },

  // 3. Product Quality & Hardware Engg — CRITICAL
  {
    citizenName: "राकेश शर्मा (Rakesh Sharma)",
    location: "Order #ORD-55419 | लखनऊ",
    text: "मैंने जो एयर कंडीशनर खरीदा था, उसका कंप्रेसर खराब हो गया है और धुआं निकल रहा है।"
  },

  // 4. Supply Chain & Logistics — MEDIUM
  {
    citizenName: "బి. శ్రీనివాస్ (B. Srinivas)",
    location: "Order #ORD-33102 | Hyderabad",
    text: "నేను ఆర్డర్ చేసిన ఎలక్ట్రానిక్ సామాగ్రి డెలివరీ కొరియర్ ఆలస్యం అయింది. ట్రాకింగ్ అప్‌డేట్ అవ్వలేదు."
  },

  // 5. Customer Success & Support — LOW
  {
    citizenName: "Priya Deshmukh",
    location: "Customer ID #CUST-7712",
    text: "Customer care agent disconnected call without resolving issue. Requesting callback and support."
  },

  // 6. Legal, Compliance & Data Privacy — CRITICAL
  {
    citizenName: "Sunil Patil",
    location: "Account #ACC-77310 | Ahmedabad",
    text: "Security threat: Multiple unauthorized login attempts from unknown IP detected on enterprise admin dashboard breach."
  },

  // 7. Facilities & Store Operations — HIGH
  {
    citizenName: "జి. సరోజిని (G. Sarojini)",
    location: "Vijayawada Showroom | Branch #VJA-05",
    text: "మా విజయవాడ బ్రాంచ్ షోరూమ్‌లో ఏసీ పనిచేయడం లేదు మరియు విద్యుత్ వైర్లు burnt అయి పొగ వస్తోంది."
  },

  // 8. Human Resources & Payroll — HIGH
  {
    citizenName: "Sunita Bose",
    location: "Employee ID #EMP-2201 | Bengaluru",
    text: "Employee salary not credited for 3 consecutive months despite multiple HR complaints. Payroll department not responding."
  },

  // 9. Sales & Marketing Operations — MEDIUM
  {
    citizenName: "Rajan Mehta",
    location: "Campaign #CAMP-112 | Pan-India",
    text: "Company advertisement promised 40% discount but cashback was not applied at checkout. Misleading promotion campaign."
  },

  // 10. Research & Development (R&D) — LOW
  {
    citizenName: "Dr. Preethi Nair",
    location: "Product Feedback #PRD-220 | R&D Lab",
    text: "Requesting firmware update for smart home device. Current beta version has a recurring bug causing frequent app crashes."
  },

  // 11. Health, Safety & Environment — CRITICAL
  {
    citizenName: "Vikram Singh",
    location: "Warehouse Zone A | Pune Plant",
    text: "Worker suffered serious injury due to missing safety guard on industrial machine. No first aid kit or ambulance available on site."
  },

  // 12. Training & Skill Development — LOW
  {
    citizenName: "Ms. Kavitha Rao",
    location: "Training Portal #LMS-4412 | HR",
    text: "Requesting enrollment in cloud computing certification course. Current LMS module needs access. Routine onboarding request."
  }

];

export function getInitialComplaints() {
  return EXACT_40_DATASET.map(item =>
    processComplaintAnalysis(item.text, item.citizenName, item.location)
  );
}
