

const templates = [
  {
    key: 'ecommerce',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7A1 1 0 007.5 17h9a1 1 0 00.85-1.53L17 13M7 13V6h10v7" />
      </svg>
    ),
    title: 'E-commerce Product',
    desc: 'Physical products, gadgets, fashion items',
    gradient: 'from-pink-400 via-red-400 to-yellow-300',
    data: { name: 'E-commerce Campaign', platform: 'meta', budget_daily: 100 },
  },
  {
    key: 'saas',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 3h8M12 3v4" />
      </svg>
    ),
    title: 'SaaS / Software',
    desc: 'Apps, platforms, digital tools',
    gradient: 'from-blue-400 via-cyan-400 to-green-300',
    data: { name: 'SaaS Campaign', platform: 'google', budget_daily: 150 },
  },
  {
    key: 'service',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="12" cy="12" r="10" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
      </svg>
    ),
    title: 'Services',
    desc: 'Consulting, coaching, agencies',
    gradient: 'from-purple-400 via-fuchsia-400 to-pink-300',
    data: { name: 'Service Campaign', platform: 'both', budget_daily: 200 },
  },
];


const QuickStartTemplates = ({ onTemplateClick, cardClassName = '' }) => (
  <div className="mt-2 md:mt-4 bg-white rounded-xl shadow-lg p-4 md:p-6">
    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-4 md:mb-6">Quick Start Templates</h3>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-4 md:mb-6">
      {templates.map((tpl) => (
        <div
          key={tpl.key}
          className={`template-card p-8 w-full md:w-[340px] lg:w-[380px] max-w-full ${cardClassName} flex flex-col items-center text-center cursor-pointer relative group mx-auto`}
          onClick={() => onTemplateClick && onTemplateClick(tpl.data)}
        >
          <div className={`w-20 h-20 mx-auto mb-4 flex items-center justify-center rounded-full bg-gradient-to-tr ${tpl.gradient} text-4xl shadow-lg group-hover:scale-110 transition-all`}>{tpl.icon}</div>
          <h4 className="font-semibold text-gray-900 text-xl mb-2">{tpl.title}</h4>
          <p className="text-base text-gray-600 mb-3">{tpl.desc}</p>
          <span className="absolute top-3 right-3 text-xs bg-black/10 text-gray-700 px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition">Start</span>
        </div>
      ))}
    </div>
    <div className="text-center text-sm text-gray-500 mb-6">Click a template to auto-fill the form with optimized settings ↓</div>
  </div>
);

export default QuickStartTemplates;
