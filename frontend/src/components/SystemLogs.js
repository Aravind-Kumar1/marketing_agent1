import React from 'react';

const SystemLogs = () => (
  <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
    <h3 className="text-xl font-semibold text-gray-900 mb-4">System Activity</h3>
    <div className="bg-gray-50 rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm">
      <div className="text-green-600">[2024-01-20 10:30:00] System started successfully</div>
      <div className="text-blue-600">[2024-01-20 10:30:01] Connected to Supabase database</div>
      <div className="text-blue-600">[2024-01-20 10:30:02] OpenRouter API connection verified</div>
      <div className="text-gray-600">[2024-01-20 10:30:03] Awaiting campaign creation...</div>
    </div>
  </div>
);

export default SystemLogs;
