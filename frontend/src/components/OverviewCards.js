

const OverviewCards = ({ summary, activeCount }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-4 flex flex-col gap-1 border border-blue-100 hover:shadow-xl transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-xs font-medium">Active Campaigns</p>
          <p className="text-2xl font-bold text-blue-900 drop-shadow-sm">{activeCount ?? '-'}</p>
        </div>
        <div className="bg-blue-200 p-2 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2a4 4 0 018 0v2M9 17a4 4 0 01-8 0v-2a4 4 0 018 0v2zm0 0v-2a4 4 0 018 0v2m0 0a4 4 0 01-8 0v-2" /></svg>
        </div>
      </div>
    </div>
    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg p-4 flex flex-col gap-1 border border-green-100 hover:shadow-xl transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-xs font-medium">Total Spend</p>
          <p className="text-2xl font-bold text-green-900 drop-shadow-sm">${summary?.total_spend?.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2}) ?? '-'}</p>
        </div>
        <div className="bg-green-200 p-2 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zm0 0V4m0 7v7" /></svg>
        </div>
      </div>
    </div>
    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-lg p-4 flex flex-col gap-1 border border-purple-100 hover:shadow-xl transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-xs font-medium">Avg CTR</p>
          <p className="text-2xl font-bold text-purple-900 drop-shadow-sm">{(summary?.avg_ctr * 100).toFixed(2) ?? '-'}%</p>
        </div>
        <div className="bg-purple-200 p-2 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m4 0h-1v4h-1m-4 0h-1v-4h-1" /></svg>
        </div>
      </div>
    </div>
    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl shadow-lg p-4 flex flex-col gap-1 border border-yellow-100 hover:shadow-xl transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-xs font-medium">Total ROAS</p>
          <p className="text-2xl font-bold text-yellow-900 drop-shadow-sm">{summary?.avg_roas?.toFixed(2) ?? '-'}</p>
        </div>
        <div className="bg-yellow-200 p-2 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3zm0 0V4m0 7v7" /></svg>
        </div>
      </div>
    </div>
  </div>
);

export default OverviewCards;
