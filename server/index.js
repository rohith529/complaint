import express from 'express';
import cors from 'cors';
import { getInitialComplaints } from './seedData.js';
import { processComplaintAnalysis } from './services/routingEngine.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-Memory Database Store initialized with seed data
let COMPLAINTS_DB = getInitialComplaints();

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'ByteForce Enterprise Multilingual Complaint Intelligence Engine',
    version: '2.0.0',
    supportedLanguages: ['en', 'hi', 'te'],
    totalComplaintsLogged: COMPLAINTS_DB.length,
    activeWebhooks: ['WhatsApp Provider Bot', 'CPGRAMS Gateway', 'Citizen Mobile Kiosk']
  });
});

/**
 * Core API Endpoint: /api/complaints/analyze
 */
app.post('/api/complaints/analyze', (req, res) => {
  try {
    const { text, citizenName, location, save = false } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide valid complaint text in English, Hindi, or Telugu.'
      });
    }

    const result = processComplaintAnalysis(
      text,
      citizenName || 'Anonymous Citizen',
      location || 'Central Ward Zone 3'
    );

    if (save) {
      COMPLAINTS_DB.unshift(result);
    }

    return res.json({
      success: true,
      analysis: result
    });
  } catch (err) {
    console.error('Error analyzing complaint:', err);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while processing complaint analysis.'
    });
  }
});

/**
 * Webhook Ingestion API for external complaint providers (WhatsApp, CPGRAMS, Mobile Apps)
 */
app.post('/api/webhooks/complaint', (req, res) => {
  try {
    const { provider = 'WhatsApp Bot Webhook', text, citizenName, location, mediaUrl } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ success: false, error: 'Webhook payload missing complaint text.' });
    }

    const analyzed = processComplaintAnalysis(
      text,
      citizenName || 'External Citizen User',
      location || 'Metro Ward Zone 2'
    );

    analyzed.providerSource = provider;
    if (mediaUrl) analyzed.mediaUrl = mediaUrl;

    COMPLAINTS_DB.unshift(analyzed);

    res.status(201).json({
      success: true,
      message: `Complaint received & processed from provider '${provider}'`,
      ticketId: analyzed.ticketId,
      autoResponse: analyzed.autoResponse,
      analysis: analyzed
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * Track complaint by Ticket ID (e.g. TCK-167850)
 */
app.get('/api/complaints/track/:ticketId', (req, res) => {
  try {
    const { ticketId } = req.params;
    const complaint = COMPLAINTS_DB.find(c => c.ticketId.toUpperCase() === ticketId.toUpperCase());

    if (!complaint) {
      return res.status(404).json({
        success: false,
        error: `No complaint record found matching ticket ID #${ticketId}.`
      });
    }

    // Build timeline steps
    const isResolved = complaint.status === 'Resolved';
    const isInProgress = complaint.status === 'In Progress' || complaint.status === 'Escalated' || isResolved;

    const timeline = [
      {
        step: 1,
        title: "Complaint Received & Language Detected",
        subtitle: `Language: ${complaint.detectedLanguage.name} (${complaint.detectedLanguage.nativeName})`,
        completed: true,
        time: complaint.timestamp
      },
      {
        step: 2,
        title: "AI Analysis & Translation Completed",
        subtitle: `Category: ${complaint.category.name} | Urgency: ${complaint.priority.level}`,
        completed: true,
        time: complaint.timestamp
      },
      {
        step: 3,
        title: "Routed to Department & Nodal Officer",
        subtitle: `Assigned to: ${complaint.department.name} (${complaint.department.nodalOfficer})`,
        completed: true,
        time: complaint.timestamp
      },
      {
        step: 4,
        title: "Field Squad Dispatched & Inspection",
        subtitle: complaint.department.recommendedAction,
        completed: isInProgress,
        time: isInProgress ? complaint.timestamp : "Pending Dispatch"
      },
      {
        step: 5,
        title: "Issue Resolution & Closure",
        subtitle: isResolved ? "Field team completed repair and closed ticket." : `Target Resolution SLA: ${complaint.priority.slaHours} hours`,
        completed: isResolved,
        time: isResolved ? new Date().toISOString() : "In Progress"
      }
    ];

    res.json({
      success: true,
      complaint,
      timeline
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * Endpoint to submit a new complaint (analyzes + saves)
 */
app.post('/api/complaints', (req, res) => {
  try {
    const { text, citizenName, location } = req.body;
    if (!text || text.trim().length === 0) {
      return res.status(400).json({ success: false, error: 'Complaint text is required.' });
    }

    const analyzed = processComplaintAnalysis(
      text,
      citizenName || 'Citizen User',
      location || 'Ward Zone 4'
    );

    COMPLAINTS_DB.unshift(analyzed);

    res.status(201).json({
      success: true,
      message: 'Complaint submitted, analyzed, and routed successfully.',
      complaint: analyzed
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * Generate a simulated incoming citizen complaint from random streams
 */
app.post('/api/complaints/stream-next', (req, res) => {
  const STREAM_POOL = [
    {
      text: "మా కాలనీ లో రోడ్డుపై నీరు నిలిచిపోయింది. వాహనాలు వెళ్లడానికి వీలు లేక చాలా ఇబ్బంది పడుతున్నాం.",
      citizenName: "పి. లక్ష్మీ నారాయణ (P. Laxmi Narayana)",
      location: "మల్కాజ్‌గిరి, జోన్ 3",
      provider: "WhatsApp Citizen Bot"
    },
    {
      text: "हमारे वार्ड नंबर ५ में ट्रांसफार्मर से धुआं निकल रहा है। तुरंत पावर सप्लाई बंद करें।",
      citizenName: "मनोज तिवारी (Manoj Tiwari)",
      location: "नेहरू नगर, वार्ड ५",
      provider: "CPGRAMS National Portal"
    },
    {
      text: "Open drain without safety net near primary school. Risk of young children falling inside.",
      citizenName: "Sarah Jenkins",
      location: "Green Glen Layout, Ward 22",
      provider: "ByteForce Citizen Mobile App"
    },
    {
      text: "మా ప్రాంతంలో గత 3 రోజులుగా వీధి లైట్లు బంద్ అయ్యాయి. చీకట్లో మహిళలు ప్రయాణించడానికి భయపడుతున్నారు.",
      citizenName: "జి. సరోజిని (G. Sarojini)",
      location: "ఉప్పల్ డిపో రోడ్డు",
      provider: "Municipal Voice Kiosk"
    }
  ];

  const randomItem = STREAM_POOL[Math.floor(Math.random() * STREAM_POOL.length)];
  const analyzed = processComplaintAnalysis(randomItem.text, randomItem.citizenName, randomItem.location);
  analyzed.providerSource = randomItem.provider;

  COMPLAINTS_DB.unshift(analyzed);

  res.json({
    success: true,
    message: 'New citizen complaint streamed into system live!',
    complaint: analyzed
  });
});

/**
 * Endpoint to list complaints with filtering and search
 */
app.get('/api/complaints', (req, res) => {
  try {
    const { language, priority, category, status, search } = req.query;

    let filtered = [...COMPLAINTS_DB];

    if (language) {
      filtered = filtered.filter(c => c.detectedLanguage.code.toLowerCase() === language.toLowerCase());
    }

    if (priority) {
      filtered = filtered.filter(c => c.priority.level.toLowerCase() === priority.toLowerCase());
    }

    if (category) {
      filtered = filtered.filter(c => c.category.id.toLowerCase() === category.toLowerCase());
    }

    if (status) {
      filtered = filtered.filter(c => c.status.toLowerCase() === status.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(c => 
        c.originalText.toLowerCase().includes(q) ||
        (c.translation && c.translation.translatedText.toLowerCase().includes(q)) ||
        c.citizenName.toLowerCase().includes(q) ||
        c.ticketId.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q)
      );
    }

    res.json({
      success: true,
      count: filtered.length,
      complaints: filtered
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * Dashboard Statistics Aggregator Endpoint
 */
app.get('/api/complaints/stats', (req, res) => {
  try {
    const total = COMPLAINTS_DB.length;

    const languageCounts = { en: 0, hi: 0, te: 0 };
    const priorityCounts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
    const categoryCounts = {};
    const departmentCounts = {};
    const statusCounts = { Assigned: 0, 'In Progress': 0, Escalated: 0, Resolved: 0 };

    COMPLAINTS_DB.forEach(c => {
      const lang = c.detectedLanguage.code || 'en';
      languageCounts[lang] = (languageCounts[lang] || 0) + 1;

      const prio = c.priority.level || 'LOW';
      priorityCounts[prio] = (priorityCounts[prio] || 0) + 1;

      const cat = c.category.name || 'Other';
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;

      const dept = c.department.name || 'General';
      departmentCounts[dept] = (departmentCounts[dept] || 0) + 1;

      const st = c.status || 'Assigned';
      statusCounts[st] = (statusCounts[st] || 0) + 1;
    });

    const criticalCount = priorityCounts.CRITICAL || 0;
    const highCount = priorityCounts.HIGH || 0;
    const slaComplianceRate = total > 0 ? parseFloat((((total - criticalCount) / total) * 100).toFixed(1)) : 100;

    res.json({
      success: true,
      stats: {
        totalComplaints: total,
        criticalUrgency: criticalCount,
        highUrgency: highCount,
        slaComplianceRate,
        languageBreakdown: {
          english: languageCounts.en || 0,
          hindi: languageCounts.hi || 0,
          telugu: languageCounts.te || 0
        },
        priorityDistribution: priorityCounts,
        categoryBreakdown: categoryCounts,
        departmentWorkload: departmentCounts,
        statusCounts
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * Update complaint status endpoint
 */
app.put('/api/complaints/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const item = COMPLAINTS_DB.find(c => c.ticketId === id);
    if (!item) {
      return res.status(404).json({ success: false, error: 'Complaint ticket not found.' });
    }

    item.status = status;
    res.json({
      success: true,
      message: `Status of ${id} updated to '${status}'`,
      complaint: item
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 ByteForce Enterprise Complaint API running on port ${PORT}`);
  console.log(`📍 Endpoint: http://localhost:${PORT}/api/complaints/analyze`);
  console.log(`=======================================================`);
});
