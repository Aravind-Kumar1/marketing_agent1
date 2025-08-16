import React from 'react';



const Sidebar = ({ onNavigate, activePage }) => (
  <aside className="bg-gradient-to-b from-indigo-700 to-purple-700 text-white w-64 h-screen fixed left-0 top-0 flex flex-col py-8 px-4 shadow-xl z-50">
    <div className="flex items-center mb-10">
  <img src="/logo.png" alt="Logo" className="w-10 h-10 rounded-lg mr-3" />
      <span className="font-bold text-2xl tracking-tight">INovaBeing</span>
    </div>
    <nav className="flex-1 space-y-4">
      <button
        className={`w-full text-left px-4 py-2 rounded-lg transition font-semibold ${activePage === 'dashboard' ? 'bg-indigo-600' : 'hover:bg-indigo-600'}`}
        onClick={() => onNavigate('dashboard')}
      >
        Dashboard
      </button>
      <button
        className={`w-full text-left px-4 py-2 rounded-lg transition font-semibold ${activePage === 'create' ? 'bg-indigo-600' : 'hover:bg-indigo-600'}`}
        onClick={() => onNavigate('create')}
      >
        Create New Campaign
      </button>
      <button
        className={`w-full text-left px-4 py-2 rounded-lg transition font-semibold ${activePage === 'active' ? 'bg-indigo-600' : 'hover:bg-indigo-600'}`}
        onClick={() => onNavigate('active')}
      >
        Active Campaigns
      </button>
      <button
        className={`w-full text-left px-4 py-2 rounded-lg transition font-semibold ${activePage === 'logs' ? 'bg-indigo-600' : 'hover:bg-indigo-600'}`}
        onClick={() => onNavigate('logs')}
      >
        System Logs
      </button>
    </nav>
    <div className="mt-auto text-xs text-indigo-200 pt-8">AI-Powered Campaign Automation</div>
  </aside>
);

export default Sidebar;
