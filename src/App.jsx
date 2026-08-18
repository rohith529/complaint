import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CompanyLanding from './components/CompanyLanding';
import CustomerPortal from './components/CustomerPortal';
import DepartmentExplorer from './components/DepartmentExplorer';
import TicketTracker from './components/TicketTracker';
import KpiCards from './components/KpiCards';
import AnalyticsCharts from './components/AnalyticsCharts';
import ComplaintWorkbench from './components/ComplaintWorkbench';
import ComplaintQueue from './components/ComplaintQueue';
import ApiTesterDrawer from './components/ApiTesterDrawer';
import GisMap from './components/GisMap';
import { Server, Building2, Globe } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('company');
  const [stats, setStats] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [serverHealth, setServerHealth] = useState(null);

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/complaints/stats');
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  const fetchComplaints = async () => {
    try {
      const res = await fetch('/api/complaints');
      const data = await res.json();
      if (data.success) {
        setComplaints(data.complaints);
      }
    } catch (err) {
      console.error('Failed to fetch complaints:', err);
    }
  };

  const checkHealth = async () => {
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      setServerHealth(data);
    } catch (err) {
      console.error('Server health check failed:', err);
    }
  };

  const refreshAll = async () => {
    setIsLoading(true);
    await Promise.all([fetchStats(), fetchComplaints(), checkHealth()]);
    setIsLoading(false);
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`/api/complaints/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        fetchComplaints();
        fetchStats();
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <div>
        {/* Header Component */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          totalComplaints={stats?.totalComplaints || 0}
          onRefresh={refreshAll}
          isLoading={isLoading}
        />

        {/* Main Workspace Container */}
        <main className="max-w-7xl mx-auto px-4 lg:px-8 pb-12">
          
          {/* View 1: Company Purpose Overview */}
          {activeTab === 'company' && (
            <CompanyLanding
              onNavigate={(tab) => setActiveTab(tab)}
              totalComplaints={stats?.totalComplaints || 0}
              onStreamNext={refreshAll}
            />
          )}

          {/* View 2: Customer Public Complaint Portal */}
          {activeTab === 'kiosk' && (
            <div className="animate-fadeIn">
              <CustomerPortal
                onComplaintSubmitted={refreshAll}
                complaints={complaints}
              />
            </div>
          )}

          {/* View 3: Department Datasets & Priority Explorer */}
          {activeTab === 'datasets' && (
            <div className="animate-fadeIn">
              <DepartmentExplorer complaints={complaints} />
            </div>
          )}

          {/* View 4: Customer Ticket Tracker */}
          {activeTab === 'track' && (
            <div className="animate-fadeIn">
              <TicketTracker complaints={complaints} />
            </div>
          )}

          {/* View 5: Command Center & Analytics */}
          {activeTab === 'dashboard' && (
            <div className="animate-fadeIn">
              {/* KPI Strip */}
              <KpiCards stats={stats} />

              {/* Analytics Charts */}
              <AnalyticsCharts stats={stats} />

              {/* Interactive GIS Ward Map */}
              <GisMap complaints={complaints} />

              {/* Live Complaint Workbench */}
              <ComplaintWorkbench onComplaintSubmitted={refreshAll} />

              {/* Live Complaint Queue */}
              <ComplaintQueue
                complaints={complaints}
                onStatusChange={handleStatusChange}
              />
            </div>
          )}

          {/* View 6: API Sandbox Drawer */}
          {activeTab === 'api_tester' && (
            <div className="animate-fadeIn">
              <ApiTesterDrawer />
              
              <ComplaintQueue
                complaints={complaints}
                onStatusChange={handleStatusChange}
              />
            </div>
          )}

        </main>
      </div>

      {/* Enterprise Footer */}
      <footer className="border-t border-slate-900 glass-panel py-6 px-4 lg:px-8 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-200">ByteForce Enterprise Complaint Categorization & Routing Platform</span>
            <span>•</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <Server className="w-3 h-3" />
              API Service: {serverHealth?.status === 'online' ? 'Online (Port 5000)' : 'Connecting...'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 font-mono">
              /api/complaints/analyze
            </span>
            <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 font-medium">
              English • हिंदी • తెలుగు
            </span>
          </div>

        </div>
      </footer>
    </div>
  );
}
