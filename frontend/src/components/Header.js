import React from 'react';

const Header = ({ onCreateCampaign, onExport, onRefresh }) => (
  <header className="sticky top-0 z-30 bg-white shadow flex items-center justify-between px-6 py-4 mb-8">
    <div className="flex items-center gap-4">
      <span className="text-2xl font-bold text-blue-800 tracking-tight drop-shadow">Marketing Agent</span>
    </div>
    <div className="flex items-center gap-4">
      <button className="bg-gray-100 text-gray-800 px-1 py-1 rounded-full shadow hover:bg-gray-200 transition-all border border-gray-200 flex items-center" title="User Profile">
  <img src="/avatar.jpg" alt="User Avatar" className="h-10 w-10 rounded-full object-cover" />
      </button>
      <button
        className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-semibold shadow hover:bg-gray-200 transition-all border border-gray-200"
        onClick={onRefresh}
      >
        Refresh
      </button>
    </div>
  </header>
);

export default Header;