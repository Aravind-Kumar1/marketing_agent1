
import React, { useState } from 'react';

const ActiveCampaigns = ({ campaigns, showDetails, showDelete, onDeleted, onDeleteError, onCreateCampaign, onExport, showToast }) => {
  // Only one expanded at a time
  const [expandedId, setExpandedId] = useState(null);
  const toggleExpand = (id) => setExpandedId((prev) => (prev === id ? null : id));

  // Delete modal state
  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setDeleteError("");
    setShowDeleteModal(true);
  };
  const handleDeleteConfirm = async () => {
    if (deleteId) {
      setDeleting(true);
      try {
        const response = await fetch(`http://localhost:8080/campaigns/${deleteId}`, { method: 'DELETE' });
        if (response.ok) {
          if (onDeleted) onDeleted(deleteId);
          if (showToast) showToast('Campaign deleted successfully!', 'success');
          setShowDeleteModal(false);
          setDeleteId(null);
        } else {
          let errorMsg = 'Failed to delete campaign.';
          try {
            const data = await response.json();
            if (data && data.detail) errorMsg = data.detail;
            else if (data && data.message) errorMsg = data.message;
          } catch (e) {
            // fallback to text if not JSON
            try {
              const text = await response.text();
              if (text) errorMsg = text;
            } catch {}
          }
          setDeleteError(errorMsg);
          if (onDeleteError) onDeleteError(errorMsg);
          if (showToast) showToast(errorMsg, 'error');
        }
      } catch (e) {
        setDeleteError('Network error while deleting campaign.');
        if (onDeleteError) onDeleteError('Network error while deleting campaign.');
        if (showToast) showToast('Network error while deleting campaign.', 'error');
      }
      setDeleting(false);
    }
  };
  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
    setDeleteId(null);
    setDeleteError("");
    setDeleting(false);
  };

  // Export modal state and handler for ALL campaigns
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportCampaign, setExportCampaign] = useState(null); // campaign object or null
  const handleExport = (type, campaign) => {
    if (!campaign) return;
    if (type === 'csv' || type === 'CSV') {
      const keys = Object.keys(campaign);
      const csv = keys.join(',') + '\n' + keys.map(k => JSON.stringify(campaign[k] ?? '')).join(',');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${campaign.name || 'campaign'}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      if (showToast) showToast('CSV exported successfully!', 'success');
    } else if (type === 'json' || type === 'JSON') {
      const blob = new Blob([JSON.stringify(campaign, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${campaign.name || 'campaign'}.json`;
      a.click();
      URL.revokeObjectURL(url);
      if (showToast) showToast('JSON exported successfully!', 'success');
    } else if (type === 'pdf' || type === 'PDF') {
      const printWindow = window.open('', '', 'width=800,height=600');
      printWindow.document.write('<html><head><title>Campaign Report</title></head><body>');
      printWindow.document.write(`<h1>Campaign Report: ${campaign.name}</h1>`);
      printWindow.document.write('<pre>' + JSON.stringify(campaign, null, 2) + '</pre>');
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      if (showToast) showToast('PDF report generated (print dialog shown)', 'success');
    }
    setExportCampaign(null);
  };
  const handleExportAll = (type) => {
    if (!campaigns || campaigns.length === 0) {
      if (showToast) showToast('No campaigns to export', 'error');
      setShowExportModal(false);
      return;
    }
    if (type === 'csv' || type === 'CSV') {
      const keys = Object.keys(campaigns[0] || {});
      const csv = [
        keys.join(','),
        ...campaigns.map(c => keys.map(k => JSON.stringify(c[k] ?? '')).join(','))
      ].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'campaigns.csv';
      a.click();
      URL.revokeObjectURL(url);
      if (showToast) showToast('CSV exported successfully!', 'success');
    } else if (type === 'json' || type === 'JSON') {
      const json = JSON.stringify(campaigns, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'campaigns.json';
      a.click();
      URL.revokeObjectURL(url);
      if (showToast) showToast('JSON exported successfully!', 'success');
    } else if (type === 'pdf' || type === 'PDF') {
      const win = window.open('', '', 'width=800,height=600');
      win.document.write('<html><head><title>Campaign Report</title></head><body>');
      win.document.write('<h1>Campaign Report</h1>');
      win.document.write('<pre>' + JSON.stringify(campaigns, null, 2) + '</pre>');
      win.document.write('</body></html>');
      win.document.close();
      win.print();
      if (showToast) showToast('PDF report generated (print dialog shown)', 'success');
    }
    setShowExportModal(false);
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-0">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight drop-shadow-lg text-left mb-2">Active Campaigns</h2>
        <div className="flex gap-3">
          <button
            className="px-5 py-2 rounded-full bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition"
            onClick={onCreateCampaign}
          >
            + Create New Campaign
          </button>
        </div>
      </div>
      {/* Export Modal for ALL Campaigns */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full text-center animate-fadeIn border-2 border-blue-200">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">Export Reports</h3>
            <p className="text-gray-600 mb-8 text-lg">Choose your preferred export format:</p>
            <div className="flex flex-col gap-4 mb-4">
              <button
                className="w-full px-5 py-2.5 rounded-lg bg-blue-100 text-blue-800 font-semibold text-base hover:bg-blue-200 border border-blue-200 transition text-left shadow"
                onClick={() => handleExportAll('csv')}
              >
                <div className="font-semibold">Export as CSV</div>
                <div className="text-xs text-gray-500">All campaign data in spreadsheet format</div>
              </button>
              <button
                className="w-full px-5 py-2.5 rounded-lg bg-green-100 text-green-800 font-semibold text-base hover:bg-green-200 border border-green-200 transition text-left shadow"
                onClick={() => handleExportAll('json')}
              >
                <div className="font-semibold">Export as JSON</div>
                <div className="text-xs text-gray-500">Raw data for developers</div>
              </button>
              <button
                className="w-full px-5 py-2.5 rounded-lg bg-purple-100 text-purple-800 font-semibold text-base hover:bg-purple-200 border border-purple-200 transition text-left shadow"
                onClick={() => handleExportAll('pdf')}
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
      <div className="mb-6"></div>
      <div className="flex flex-col gap-8">
        {campaigns && campaigns.length > 0 ? campaigns.map((c) => {
          const isOpen = expandedId === c.id;
          return (
            <div
              key={c.id}
              className="relative bg-gradient-to-br from-white via-blue-50 to-blue-100 rounded-3xl shadow-xl border border-blue-100 hover:shadow-2xl transition-all p-6 flex flex-col gap-3 group"
              style={{ minHeight: 220 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-lg text-gray-900 truncate max-w-[60%]">{c.name}</span>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow bg-green-100 text-green-700">Active</span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-gray-500 mb-1">
                <span>Platform: <b>{c.platform}</b></span>
                <span>Budget: <b>${c.budget_daily}</b></span>
                <span>Status: <b className="text-green-700">Active</b></span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-gray-400 mb-2">
                <span>Created: <b>{c.created_at ? new Date(c.created_at).toLocaleString() : '-'}</b></span>
              </div>
              <div className="flex gap-2 mt-auto items-center">
                <button
                  className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold hover:bg-blue-200 border border-blue-200 transition shadow"
                  onClick={() => toggleExpand(c.id)}
                >
                  {isOpen ? 'Show Less' : 'Show More'}
                </button>
                <button
                  className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-4 py-1.5 rounded-full font-semibold shadow border-2 border-red-200 hover:border-red-400 transition"
                  onClick={() => handleDeleteClick(c.id)}
                  title="Delete Campaign"
                >
                  Delete
                </button>
                <button
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white px-4 py-1.5 rounded-full font-semibold shadow border-2 border-blue-200 hover:border-blue-400 transition"
                  onClick={() => setExportCampaign(c)}
                  title="Export This Campaign"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  Export
                </button>
              </div>
      {/* Per-campaign export modal */}
      {exportCampaign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full text-center animate-fadeIn border-2 border-blue-200">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">Export Campaign</h3>
            <p className="text-gray-600 mb-8 text-lg">Choose your preferred export format for <span className='font-bold'>{exportCampaign.name}</span>:</p>
            <div className="flex flex-col gap-4 mb-4">
              <button
                className="w-full px-5 py-2.5 rounded-lg bg-blue-100 text-blue-800 font-semibold text-base hover:bg-blue-200 border border-blue-200 transition text-left shadow"
                onClick={() => handleExport('csv', exportCampaign)}
              >
                <div className="font-semibold">Export as CSV</div>
                <div className="text-xs text-gray-500">Campaign data in spreadsheet format</div>
              </button>
              <button
                className="w-full px-5 py-2.5 rounded-lg bg-green-100 text-green-800 font-semibold text-base hover:bg-green-200 border border-green-200 transition text-left shadow"
                onClick={() => handleExport('json', exportCampaign)}
              >
                <div className="font-semibold">Export as JSON</div>
                <div className="text-xs text-gray-500">Raw data for developers</div>
              </button>
              <button
                className="w-full px-5 py-2.5 rounded-lg bg-purple-100 text-purple-800 font-semibold text-base hover:bg-purple-200 border border-purple-200 transition text-left shadow"
                onClick={() => handleExport('pdf', exportCampaign)}
              >
                <div className="font-semibold">Generate PDF Report</div>
                <div className="text-xs text-gray-500">Professional summary report</div>
              </button>
            </div>
            <button
              className="mt-2 px-5 py-2 rounded-full bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition"
              onClick={() => setExportCampaign(null)}
            >Cancel</button>
          </div>
        </div>
      )}
              {/* Expanded details: Only show AI content, image, and metrics if expanded */}
              {isOpen && (
                <div className="mt-4">
                  {/* Image section */}
                  {showDetails && (
                    <div className="mb-4 flex items-center gap-4">
                      {c.ai_content && c.ai_content.image_url ? (
                        <img
                          src={c.ai_content.image_url}
                          alt="Campaign Visual"
                          className="w-32 h-32 object-cover rounded-lg border shadow"
                          onError={e => { e.target.onerror = null; e.target.src = '/avatar.jpg'; }}
                        />
                      ) : (
                        <div className="w-32 h-32 flex items-center justify-center bg-gray-100 rounded-lg border">
                          <svg className="animate-spin h-8 w-8 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
                        </div>
                      )}
                    </div>
                  )}
                  {/* AI Content */}
                  {showDetails && c.ai_content && (
                    (c.ai_content.headline || c.ai_content.description || c.ai_content.text || c.ai_content.call_to_action) && (
                      <div className="bg-blue-50 rounded-xl p-4 mb-2">
                        <div className="font-semibold text-blue-900 mb-2">AI-Generated Content</div>
                        {c.ai_content.headline && (
                          <div className="mb-1"><span className="text-xs font-medium text-blue-700">Headline:</span> <span className="text-gray-800">{c.ai_content.headline}</span></div>
                        )}
                        {c.ai_content.description && (
                          <div className="mb-1"><span className="text-xs font-medium text-blue-700">Description:</span> <span className="text-gray-800">{c.ai_content.description}</span></div>
                        )}
                        {c.ai_content.text && (
                          <div className="mb-1"><span className="text-xs font-medium text-blue-700">Ad Copy:</span> <span className="text-gray-800">{c.ai_content.text}</span></div>
                        )}
                        {c.ai_content.call_to_action && (
                          <div className="mb-1"><span className="text-xs font-medium text-blue-700">Call to Action:</span> <span className="text-gray-800">{c.ai_content.call_to_action}</span></div>
                        )}
                      </div>
                    )
                  )}
                  {/* Metrics */}
                  {showDetails && c.metrics && (
                    <div className="flex flex-wrap gap-4 mt-2 text-xs font-semibold">
                      <span className="bg-blue-50 px-2 py-1 rounded">Spend: ${c.metrics.total_spend?.toFixed(2) ?? 0}</span>
                      <span className="bg-yellow-50 px-2 py-1 rounded">Impr: {c.metrics.total_impressions ?? 0}</span>
                      <span className="bg-green-50 px-2 py-1 rounded">Clicks: {c.metrics.total_clicks ?? 0}</span>
                      <span className="bg-purple-50 px-2 py-1 rounded">Conv: {c.metrics.total_conversions ?? 0}</span>
                      <span className="bg-pink-50 px-2 py-1 rounded">CTR: {((c.metrics.avg_ctr ?? 0) * 100).toFixed(2)}%</span>
                      <span className="bg-indigo-50 px-2 py-1 rounded">CPC: ${c.metrics.avg_cpc?.toFixed(2) ?? 0}</span>
                      <span className="bg-orange-50 px-2 py-1 rounded">ROAS: {c.metrics.avg_roas?.toFixed(2) ?? 0}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
  // Export modal state
  const [exportCampaignId, setExportCampaignId] = useState(null);

  const handleExport = (type) => {
    const campaign = campaigns.find(c => c.id === exportCampaignId);
    if (!campaign) return setExportCampaignId(null);
    if (type === 'CSV') {
      // Convert campaign object to CSV
      const keys = Object.keys(campaign);
      const csv = keys.join(',') + '\n' + keys.map(k => JSON.stringify(campaign[k] ?? '')).join(',');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${campaign.name || 'campaign'}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (type === 'JSON') {
      const blob = new Blob([JSON.stringify(campaign, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${campaign.name || 'campaign'}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (type === 'PDF') {
      // Simple print as PDF (for demo)
      const printWindow = window.open('', '', 'width=800,height=600');
      printWindow.document.write('<html><head><title>Campaign Report</title></head><body>');
      printWindow.document.write(`<h1>Campaign Report: ${campaign.name}</h1>`);
      printWindow.document.write('<pre>' + JSON.stringify(campaign, null, 2) + '</pre>');
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    }
    setExportCampaignId(null);
  };
      {/* Export Modal */}
      {exportCampaignId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full text-center animate-fadeIn border-2 border-blue-200">
            <h3 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">Export Reports</h3>
            <p className="text-gray-600 mb-8 text-lg">Choose your preferred export format:</p>
            <div className="flex flex-col gap-4 mb-4">
              <button
                className="w-full px-5 py-2.5 rounded-lg bg-blue-100 text-blue-800 font-semibold text-base hover:bg-blue-200 border border-blue-200 transition text-left shadow"
                onClick={() => handleExport('CSV')}
              >
                <div className="font-semibold">Export as CSV</div>
                <div className="text-xs text-gray-500">Campaign data in spreadsheet format</div>
              </button>
              <button
                className="w-full px-5 py-2.5 rounded-lg bg-green-100 text-green-800 font-semibold text-base hover:bg-green-200 border border-green-200 transition text-left shadow"
                onClick={() => handleExport('JSON')}
              >
                <div className="font-semibold">Export as JSON</div>
                <div className="text-xs text-gray-500">Raw data for developers</div>
              </button>
              <button
                className="w-full px-5 py-2.5 rounded-lg bg-purple-100 text-purple-800 font-semibold text-base hover:bg-purple-200 border border-purple-200 transition text-left shadow"
                onClick={() => handleExport('PDF')}
              >
                <div className="font-semibold">Generate PDF Report</div>
                <div className="text-xs text-gray-500">Professional summary report</div>
              </button>
            </div>
            <button
              className="mt-2 px-5 py-2 rounded-full bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition"
              onClick={() => setExportCampaignId(null)}
            >Cancel</button>
          </div>
        </div>
      )}
        }) : <div className="text-gray-400 text-center">No campaigns available.</div>}
      </div>
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center animate-fadeIn">
            <div className="mb-4">
              <svg className="mx-auto h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Campaign?</h3>
            <p className="text-gray-600 mb-2">Are you sure you want to delete this campaign? This action cannot be undone.</p>
            {deleteError && <div className="text-red-500 font-semibold mb-2">{deleteError}</div>}
            <div className="flex justify-center gap-4">
              <button
                className="px-6 py-2 rounded-full bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
                onClick={deleting ? undefined : handleDeleteCancel}
                disabled={deleting}
              >Cancel</button>
              <button
                className="px-6 py-2 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold shadow hover:from-red-600 hover:to-pink-600 transition disabled:opacity-60 disabled:cursor-not-allowed"
                onClick={deleting ? undefined : handleDeleteConfirm}
                disabled={deleting}
              >{deleting ? 'Deleting...' : 'Delete'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveCampaigns;

