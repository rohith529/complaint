/**
 * Vercel Serverless Entry Point — wraps the entire Express app as a single serverless function.
 * All routes under /api/* are handled here via vercel.json rewrites.
 */

import express from 'express';
import cors from 'cors';
import { getInitialComplaints } from '../server/seedData.js';
import { processComplaintAnalysis } from '../server/services/routingEngine.js';

const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());

// In-memory store (initialised once per cold start)
let COMPLAINTS_DB = getInitialComplaints();

// ── Health ──────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'ByteForce Enterprise Multilingual Complaint Intelligence Engine',
    version: '2.0.0',
    supportedLanguages: ['en', 'hi', 'te'],
    totalComplaintsLogged: COMPLAINTS_DB.length
  });
});

// ── Analyze ─────────────────────────────────────────────
app.post('/api/complaints/analyze', (req, res) => {
  try {
    const { text, citizenName, location, save = false } = req.body;
    if (!text?.trim()) return res.status(400).json({ success: false, error: 'Complaint text is required.' });

    const result = processComplaintAnalysis(text, citizenName || 'Anonymous', location || 'Portal');
    if (save) COMPLAINTS_DB.unshift(result);

    res.json({ success: true, analysis: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Webhook ─────────────────────────────────────────────
app.post('/api/webhooks/complaint', (req, res) => {
  try {
    const { provider = 'External Webhook', text, citizenName, location, mediaUrl } = req.body;
    if (!text?.trim()) return res.status(400).json({ success: false, error: 'Missing complaint text.' });

    const analyzed = processComplaintAnalysis(text, citizenName || 'External User', location || 'Metro Zone');
    analyzed.providerSource = provider;
    if (mediaUrl) analyzed.mediaUrl = mediaUrl;
    COMPLAINTS_DB.unshift(analyzed);

    res.status(201).json({ success: true, ticketId: analyzed.ticketId, autoResponse: analyzed.autoResponse, analysis: analyzed });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Track ────────────────────────────────────────────────
app.get('/api/complaints/track/:ticketId', (req, res) => {
  const complaint = COMPLAINTS_DB.find(c => c.ticketId.toUpperCase() === req.params.ticketId.toUpperCase());
  if (!complaint) return res.status(404).json({ success: false, error: 'Ticket not found.' });

  const isResolved = complaint.status === 'Resolved';
  const isInProgress = ['In Progress', 'Escalated', 'Resolved'].includes(complaint.status);

  const timeline = [
    { step: 1, title: 'Complaint Received & Language Detected', subtitle: `Language: ${complaint.detectedLanguage.name}`, completed: true, time: complaint.timestamp },
    { step: 2, title: 'AI Analysis & Translation Completed',    subtitle: `Category: ${complaint.category.name} | Priority: ${complaint.priority.level}`, completed: true, time: complaint.timestamp },
    { step: 3, title: 'Routed to Department & Nodal Officer',   subtitle: `${complaint.department.name} (${complaint.department.nodalOfficer})`, completed: true, time: complaint.timestamp },
    { step: 4, title: 'Field Squad Dispatched & Inspection',    subtitle: complaint.department.recommendedAction, completed: isInProgress, time: isInProgress ? complaint.timestamp : 'Pending' },
    { step: 5, title: 'Issue Resolution & Closure',             subtitle: isResolved ? 'Closed.' : `SLA: ${complaint.priority.slaHours}h`, completed: isResolved, time: isResolved ? new Date().toISOString() : 'In Progress' }
  ];

  res.json({ success: true, complaint, timeline });
});

// ── Submit ───────────────────────────────────────────────
app.post('/api/complaints', (req, res) => {
  try {
    const { text, citizenName, location } = req.body;
    if (!text?.trim()) return res.status(400).json({ success: false, error: 'Complaint text is required.' });

    const analyzed = processComplaintAnalysis(text, citizenName || 'Citizen', location || 'Zone 4');
    COMPLAINTS_DB.unshift(analyzed);
    res.status(201).json({ success: true, message: 'Complaint submitted and routed.', complaint: analyzed });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Stream next ──────────────────────────────────────────
app.post('/api/complaints/stream-next', (req, res) => {
  const POOL = [
    { text: 'మా కాలనీ లో రోడ్డుపై నీరు నిలిచిపోయింది.', citizenName: 'P. Laxmi Narayana', location: 'Malkajgiri Zone 3', provider: 'WhatsApp Bot' },
    { text: 'हमारे वार्ड नंबर ५ में ट्रांसफार्मर से धुआं निकल रहा है।', citizenName: 'Manoj Tiwari', location: 'Nehru Nagar Ward 5', provider: 'CPGRAMS Portal' },
    { text: 'Open drain near school entrance. Risk to children.', citizenName: 'Sarah Jenkins', location: 'Green Glen Layout', provider: 'Mobile App' },
    { text: 'మా ప్రాంతంలో గత 3 రోజులుగా వీధి లైట్లు బంద్ అయ్యాయి.', citizenName: 'G. Sarojini', location: 'Uppal Depot Road', provider: 'Kiosk' }
  ];
  const item = POOL[Math.floor(Math.random() * POOL.length)];
  const analyzed = processComplaintAnalysis(item.text, item.citizenName, item.location);
  analyzed.providerSource = item.provider;
  COMPLAINTS_DB.unshift(analyzed);
  res.json({ success: true, complaint: analyzed });
});

// ── List + Filter ────────────────────────────────────────
app.get('/api/complaints', (req, res) => {
  try {
    const { language, priority, category, status, search } = req.query;
    let filtered = [...COMPLAINTS_DB];

    if (language) filtered = filtered.filter(c => c.detectedLanguage.code.toLowerCase() === language.toLowerCase());
    if (priority)  filtered = filtered.filter(c => c.priority.level.toLowerCase() === priority.toLowerCase());
    if (category)  filtered = filtered.filter(c => c.category.id.toLowerCase() === category.toLowerCase());
    if (status)    filtered = filtered.filter(c => c.status.toLowerCase() === status.toLowerCase());
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(c =>
        c.originalText.toLowerCase().includes(q) ||
        c.translation?.translatedText?.toLowerCase().includes(q) ||
        c.citizenName.toLowerCase().includes(q) ||
        c.ticketId.toLowerCase().includes(q)
      );
    }

    res.json({ success: true, count: filtered.length, complaints: filtered });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Stats ─────────────────────────────────────────────────
app.get('/api/complaints/stats', (req, res) => {
  try {
    const total = COMPLAINTS_DB.length;
    const langC = { en: 0, hi: 0, te: 0 };
    const prioC = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
    const catC  = {};
    const deptC = {};
    const statC = { Assigned: 0, 'In Progress': 0, Escalated: 0, Resolved: 0 };

    COMPLAINTS_DB.forEach(c => {
      langC[c.detectedLanguage.code] = (langC[c.detectedLanguage.code] || 0) + 1;
      prioC[c.priority.level]        = (prioC[c.priority.level] || 0) + 1;
      catC[c.category.name]          = (catC[c.category.name] || 0) + 1;
      deptC[c.department.name]       = (deptC[c.department.name] || 0) + 1;
      statC[c.status]                = (statC[c.status] || 0) + 1;
    });

    res.json({
      success: true,
      stats: {
        totalComplaints: total,
        criticalUrgency: prioC.CRITICAL || 0,
        highUrgency: prioC.HIGH || 0,
        slaComplianceRate: total > 0 ? parseFloat((((total - (prioC.CRITICAL || 0)) / total) * 100).toFixed(1)) : 100,
        languageBreakdown: { english: langC.en, hindi: langC.hi, telugu: langC.te },
        priorityDistribution: prioC,
        categoryBreakdown: catC,
        departmentWorkload: deptC,
        statusCounts: statC
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Update Status ─────────────────────────────────────────
app.put('/api/complaints/:id/status', (req, res) => {
  const item = COMPLAINTS_DB.find(c => c.ticketId === req.params.id);
  if (!item) return res.status(404).json({ success: false, error: 'Ticket not found.' });
  item.status = req.body.status;
  res.json({ success: true, complaint: item });
});

export default app;
