import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import OverviewCards from './components/OverviewCards';
import PerformanceDashboard from './components/PerformanceDashboard';
import ActiveCampaigns from './components/ActiveCampaigns';
import QuickStartTemplates from './components/QuickStartTemplates';
import CreateCampaignPage from './components/CreateCampaignPage';
import CampaignForm from './components/CampaignForm';
import SystemLogs from './components/SystemLogs';



function App() {
  const [showExportModal, setShowExportModal] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [activePage, setActivePage] = useState(() => {
    // Try to restore last page from localStorage
    return localStorage.getItem('activePage') || 'dashboard';
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formTemplate, setFormTemplate] = useState(null);

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://localhost:8080/dashboard');
      if (!res.ok) throw new Error('Failed to fetch dashboard data');
      const data = await res.json();
      setDashboardData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Persist activePage to localStorage
  useEffect(() => {
    localStorage.setItem('activePage', activePage);
  }, [activePage]);

  const [showInlineForm, setShowInlineForm] = useState(false);
  const handleTemplateClick = (template) => {
    setFormTemplate(template);
    setShowInlineForm(true);
  };

  const handleFormClose = () => {
    setShowInlineForm(false);
    setFormTemplate(null);
  };

  const handleFormCreated = () => {
    fetchDashboard();
    handleFormClose();
  };

  // Toast state for feedback
  const [toast, setToast] = useState(null);
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Header actions
  const handleCreateCampaign = () => {
    setFormTemplate(null);
    setShowForm(true);
  };
  // Export handler for modal
  const handleExport = async (type) => {
    if (!dashboardData?.active_campaigns?.length) {
      setToast({ msg: 'No campaigns to export', type: 'error' });
      return;
    }
    if (type === 'csv') {
      const csv = [
        ['Name', 'Platform', 'Status', 'Budget', 'Created At'],
        ...dashboardData.active_campaigns.map(c => [c.name, c.platform, c.status, c.budget_daily, c.created_at])
      ].map(row => row.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'campaigns.csv';
      a.click();
      URL.revokeObjectURL(url);
      setToast({ msg: 'CSV exported successfully!', type: 'success' });
    } else if (type === 'json') {
      const json = JSON.stringify(dashboardData.active_campaigns, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'campaigns.json';
      a.click();
      URL.revokeObjectURL(url);
      setToast({ msg: 'JSON exported successfully!', type: 'success' });
    } else if (type === 'pdf') {
      // Simple PDF export using window.print as placeholder (replace with real PDF lib for production)
      const win = window.open('', '', 'width=800,height=600');
      win.document.write('<html><head><title>Campaign Report</title></head><body>');
      win.document.write('<h1>Campaign Report</h1>');
      win.document.write('<pre>' + JSON.stringify(dashboardData.active_campaigns, null, 2) + '</pre>');
      win.document.write('</body></html>');
      win.document.close();
      win.print();
      setToast({ msg: 'PDF report generated (print dialog shown)', type: 'success' });
    }
  };
  const handleRefresh = () => {
    fetchDashboard();
    showToast('Dashboard refreshed!');
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar onNavigate={setActivePage} activePage={activePage} />
      <div className="flex-1 flex flex-col min-h-screen ml-64">
        <Header
          onCreateCampaign={handleCreateCampaign}
          onExport={handleExport}
          onRefresh={handleRefresh}
        />
        <main className="px-4 md:px-10 py-0 max-w-7xl w-full mx-auto">
          {toast && (
            <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-2xl text-white font-semibold text-base transition-all animate-fadeInUp ${toast.type === 'error' ? 'bg-gradient-to-r from-red-500 to-pink-500' : 'bg-gradient-to-r from-green-500 to-blue-500'}`}>{toast.msg}</div>
          )}
          {loading ? (
            <div className="text-center py-10 text-lg text-gray-500">Loading dashboard...</div>
          ) : error ? (
            <div className="text-center py-10 text-lg text-red-500">{error}</div>
          ) : dashboardData ? (
            <>
              {activePage === 'dashboard' && (
                <>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight drop-shadow mb-2 mt-0">Dashboard</h2>
                  <OverviewCards summary={dashboardData.summary_metrics} activeCount={dashboardData.active_campaigns ? dashboardData.active_campaigns.length : 0} />
                  {/* Export Button above campaign cards, with less top margin */}
                  <div className="flex justify-end mb-2 mt-0">
                    <div className="relative">
                      <button
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white font-medium shadow hover:from-blue-600 hover:to-blue-800 border border-blue-200 hover:border-blue-400 transition text-sm"
                        onClick={() => setShowExportModal(true)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                        Export Reports
                      </button>
                    </div>
                  </div>
                  {/* Export Modal for Dashboard Campaigns */}
                  {showExportModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full text-center animate-fadeIn border-2 border-blue-200">
                        <h3 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">Export Reports</h3>
                        <p className="text-gray-600 mb-8 text-lg">Choose your preferred export format:</p>
                        <div className="flex flex-col gap-4 mb-4">
                          <button
                            className="w-full px-5 py-2.5 rounded-lg bg-blue-100 text-blue-800 font-semibold text-base hover:bg-blue-200 border border-blue-200 transition text-left shadow"
                            onClick={() => { handleExport('csv'); setShowExportModal(false); }}
                          >
                            <div className="font-semibold">Export as CSV</div>
                            <div className="text-xs text-gray-500">All campaign data in spreadsheet format</div>
                          </button>
                          <button
                            className="w-full px-5 py-2.5 rounded-lg bg-green-100 text-green-800 font-semibold text-base hover:bg-green-200 border border-green-200 transition text-left shadow"
                            onClick={() => { handleExport('json'); setShowExportModal(false); }}
                          >
                            <div className="font-semibold">Export as JSON</div>
                            <div className="text-xs text-gray-500">Raw data for developers</div>
                          </button>
                          <button
                            className="w-full px-5 py-2.5 rounded-lg bg-purple-100 text-purple-800 font-semibold text-base hover:bg-purple-200 border border-purple-200 transition text-left shadow"
                            onClick={() => { handleExport('pdf'); setShowExportModal(false); }}
                          >
                            <div className="font-semibold">Generate PDF Report</div>
                            <div className="text-xs text-gray-500">Professional summary report</div>
                          </button>
                        </div>
                        <button
                          className="mt-2 px-5 py-2 rounded-full bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition"
                          onClick={() => setShowExportModal(false)}
                        >Cancel</button>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <PerformanceDashboard summary={dashboardData.summary_metrics} />
                    {/* Compact campaign cards for dashboard */}
                    <div className="space-y-4">
                      {(dashboardData.active_campaigns || []).map(c => (
                        <div key={c.id} className="bg-white rounded-3xl shadow-xl p-6 flex flex-col gap-2 border border-blue-100 hover:shadow-2xl transition-all">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-base text-gray-800">{c.name}</span>
                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${c.performance_status === 'green' ? 'bg-green-200 text-green-800' : c.performance_status === 'yellow' ? 'bg-yellow-200 text-yellow-800' : c.performance_status === 'red' ? 'bg-red-200 text-red-800' : 'bg-blue-200 text-blue-800'}`}>{c.performance_status}</span>
                          </div>
                          <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                            <span>Platform: <b>{c.platform}</b></span>
                            <span>Budget: <b>${c.budget_daily}</b></span>
                            <span>Status: <b>{c.status}</b></span>
                          </div>
                          <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                            <span>Created: <b>{c.created_at ? new Date(c.created_at).toLocaleDateString() : '-'}</b></span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* QuickStartTemplates removed from dashboard */}
                  {showInlineForm && (
                    <div className="mt-4 mb-8">
                      <CampaignForm onCreated={() => { handleFormCreated(); showToast('Campaign created successfully!'); }} template={formTemplate} />
                    </div>
                  )}
                </>
              )}
              {activePage === 'active' && (
                <div className="mt-0">
                  <ActiveCampaigns
                    campaigns={dashboardData.active_campaigns || []}
                    showDetails
                    showDelete
                    onDeleted={(id) => { fetchDashboard(); showToast('Campaign deleted successfully!', 'success'); }}
                    onDeleteError={(msg) => showToast(msg, 'error')}
                    onCreateCampaign={() => setActivePage('create')}
                    onExport={handleExport}
                    showToast={showToast}
                  />
                </div>
              )}
              {activePage === 'create' && (
                <CreateCampaignPage onTemplateSelect={(tpl) => { setFormTemplate(tpl); setShowForm(true); }} />
              )}
              {activePage === 'logs' && <SystemLogs />}
            </>
          ) : null}
        </main>
      </div>
    </div>
  );
}

export default App;
