
import React from 'react';

const Portfolio: React.FC = () => {
  return (
    <div className="p-6 space-y-6 animate-in slide-in-from-bottom duration-500">
      <header className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Invested', value: '₹ 42,50,000', trend: '12.5% vs Last Year', icon: 'payments', color: 'text-primary' },
          { label: 'Current Value', value: '₹ 58,12,450', trend: '₹ 15,62,450 Profit', icon: 'account_balance', color: 'text-primary' },
          { label: 'Absolute Returns', value: '+ 36.76%', trend: 'All-time Gains', icon: 'show_chart', color: 'bg-primary text-white', accent: 'white' },
          { label: 'XIRR (%)', value: '18.42%', trend: '4.2% Alpha vs Nifty', icon: 'bolt', color: 'bg-slate-900 text-white', accent: 'primary' },
        ].map((kpi, idx) => (
          <div key={idx} className={`${kpi.color.includes('bg') ? kpi.color : 'bg-white dark:bg-slate-900'} p-5 rounded-xl border border-primary/10 shadow-sm`}>
            <div className="flex justify-between items-start mb-2">
              <p className={`text-sm font-semibold uppercase tracking-wider ${kpi.color.includes('bg') ? 'opacity-80' : 'text-slate-500'}`}>{kpi.label}</p>
              <span className="material-icons-round">{kpi.icon}</span>
            </div>
            <h2 className="text-2xl font-extrabold">{kpi.value}</h2>
            <div className={`mt-2 flex items-center gap-1 text-xs font-bold ${kpi.color.includes('bg') ? 'opacity-90' : 'text-primary'}`}>
              <span className="material-icons-round text-sm">trending_up</span>
              <span>{kpi.trend}</span>
            </div>
          </div>
        ))}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-primary/10 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-primary/5">
              <h3 className="font-extrabold">Holdings & Tax Status</h3>
            </div>
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Asset Name</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Category</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Invested (₹)</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Current (₹)</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Returns</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-primary/5">
                {[
                  { name: 'HDFC Top 100 Fund', cat: 'Equity MF', inv: '12,50,000', curr: '18,42,120', ret: '+47.3%' },
                  { name: 'Public Provident Fund', cat: 'Debt / EPF', inv: '4,50,000', curr: '5,12,000', ret: '+7.1%' },
                  { name: 'Ghodbunder Plot', cat: 'Real Estate', inv: '15,00,000', curr: '22,50,000', ret: '+50.0%' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-primary/5 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold">{row.name}</td>
                    <td className="px-6 py-4 text-xs">{row.cat}</td>
                    <td className="px-6 py-4 text-sm font-bold">{row.inv}</td>
                    <td className="px-6 py-4 text-sm font-bold">{row.curr}</td>
                    <td className="px-6 py-4 text-xs font-bold text-primary">{row.ret}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 rounded-xl p-6 text-white shadow-xl relative overflow-hidden">
            <h3 className="font-bold text-sm tracking-wide uppercase mb-4">AI Wealth Insights</h3>
            <div className="space-y-4">
              <div className="bg-white/10 p-4 rounded-lg border border-white/5">
                <h4 className="text-primary text-sm font-bold">FD Overweight Alert</h4>
                <p className="text-[11px] text-white/70 mt-1">Consider moving 10% to Large-cap Equity for inflation-beating growth.</p>
              </div>
              <div className="bg-white/10 p-4 rounded-lg border border-white/5">
                <h4 className="text-primary text-sm font-bold">80C Optimization</h4>
                <p className="text-[11px] text-white/70 mt-1">Investing ₹40,000 more in ELSS can save you ₹12,480 in tax.</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Portfolio;
