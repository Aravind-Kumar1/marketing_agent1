
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend);

const PerformanceDashboard = ({ summary }) => {
  // Example data for charts (replace with real data as needed)
  const lineData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'CTR (%)',
        data: [2.1, 2.4, 2.0, 2.7, 2.5, 2.9, 3.0],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: '#3b82f6',
      },
    ],
  };
  const doughnutData = {
    labels: ['Meta', 'Google', 'Other'],
    datasets: [
      {
        label: 'Spend',
        data: [60, 30, 10],
        backgroundColor: ['#6366f1', '#10b981', '#f59e42'],
        borderWidth: 2,
      },
    ],
  };
  return (
    <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-4 mb-4 lg:mb-0 mt-0">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg md:text-xl font-extrabold text-gray-900 tracking-tight drop-shadow">Live Performance Dashboard</h3>
        <span className="text-xs md:text-sm text-gray-500">Updated: {new Date().toLocaleString()}</span>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-blue-50 p-3 rounded-lg text-center flex flex-col items-center justify-center shadow-sm">
          <div className="text-xl md:text-2xl font-bold text-blue-600">{(summary?.avg_ctr * 100).toFixed(2) ?? '0.00'}%</div>
          <div className="text-xs md:text-sm text-gray-600">Average CTR</div>
          <div className="text-xs text-gray-400 mt-0.5">Click-through Rate</div>
        </div>
        <div className="bg-green-50 p-3 rounded-lg text-center flex flex-col items-center justify-center shadow-sm">
          <div className="text-xl md:text-2xl font-bold text-green-600">${summary?.avg_cpc?.toFixed(2) ?? '0.00'}</div>
          <div className="text-xs md:text-sm text-gray-600">Average CPC</div>
          <div className="text-xs text-gray-400 mt-0.5">Cost per Click</div>
        </div>
        <div className="bg-purple-50 p-3 rounded-lg text-center flex flex-col items-center justify-center shadow-sm">
          <div className="text-xl md:text-2xl font-bold text-purple-600">{summary?.avg_roas?.toFixed(2) ?? '0.00'}x</div>
          <div className="text-xs md:text-sm text-gray-600">Average ROAS</div>
          <div className="text-xs text-gray-400 mt-0.5">Return on Ad Spend</div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="bg-gray-50 rounded-xl flex flex-col items-start justify-center p-4 shadow-sm" style={{height: 260}}>
          <h4 className="text-xs md:text-sm font-semibold text-gray-700 mb-2">Performance Trends</h4>
          <div className="w-full h-48"><Line data={lineData} options={{responsive: true, plugins: {legend: {display: false}}, scales: {y: {beginAtZero: true}}}} /></div>
        </div>
        <div className="bg-gray-50 rounded-xl flex flex-col items-start justify-center p-4 shadow-sm" style={{height: 260}}>
          <h4 className="text-xs md:text-sm font-semibold text-gray-700 mb-2">Metrics Distribution</h4>
          <div className="w-full h-48 flex items-center"><Doughnut data={doughnutData} options={{responsive: true, plugins: {legend: {position: 'bottom'}}}} /></div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceDashboard;
