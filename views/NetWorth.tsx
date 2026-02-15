
import React from 'react';

const NetWorth: React.FC = () => {
  return (
    <div className="p-8 max-w-[1600px] mx-auto animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Net Worth Dashboard</h1>
          <p className="text-slate-500 mt-1">Last updated: Oct 24, 2023 • 11:42 AM IST</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-semibold flex items-center gap-2 border border-primary/20">
            <span className="material-icons-round text-sm">cloud_download</span> Export Report
          </button>
          <button className="bg-primary text-white px-6 py-2 rounded-lg font-semibold flex items-center gap-2 shadow-lg shadow-primary/30">
            <span className="material-icons-round text-sm">add</span> Add Entry
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-xl border-l-4 border-emerald-500">
          <div className="flex justify-between items-start mb-4">
            <span className="text-slate-400 font-medium">Total Assets</span>
            <span className="bg-emerald-500/10 text-emerald-500 text-xs font-bold px-2 py-1 rounded-full flex items-center">
              <span className="material-icons-round text-xs mr-1">trending_up</span>+4.2%
            </span>
          </div>
          <div className="text-4xl font-extrabold mb-1 tracking-tight">₹1,42,85,000</div>
          <div className="text-xs text-slate-500">+ ₹5,70,000 from last month</div>
        </div>

        <div className="glass-panel p-6 rounded-xl border-l-4 border-rose-500">
          <div className="flex justify-between items-start mb-4">
            <span className="text-slate-400 font-medium">Total Liabilities</span>
            <span className="bg-rose-500/10 text-rose-500 text-xs font-bold px-2 py-1 rounded-full flex items-center">
              <span className="material-icons-round text-xs mr-1">trending_down</span>-2.1%
            </span>
          </div>
          <div className="text-4xl font-extrabold mb-1 tracking-tight">₹48,15,000</div>
          <div className="text-xs text-slate-500">Principal paid: ₹82,000 this month</div>
        </div>

        <div className="bg-primary-blue p-6 rounded-xl relative overflow-hidden group text-white">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <span className="material-icons-round text-8xl">account_balance</span>
          </div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <span className="text-blue-100 font-medium opacity-80">Current Net Worth</span>
            <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center backdrop-blur-md">
              <span className="material-icons-round text-xs mr-1">insights</span>Growing
            </span>
          </div>
          <div className="text-4xl font-extrabold mb-1 relative z-10 tracking-tight">₹94,70,000</div>
          <div className="text-xs text-blue-100/70 relative z-10">Debt-to-Asset Ratio: 33.7%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-xl">
             <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
              <span className="material-icons-round text-primary">show_chart</span> Wealth Progression
            </h3>
            <div className="h-64 w-full flex items-end justify-between gap-1">
              {[30, 35, 32, 40, 45, 50, 48, 55, 60, 65, 72, 70, 78, 82, 100].map((h, i) => (
                <div key={i} className="flex-1 bg-primary/20 hover:bg-primary/40 rounded-t transition-all cursor-help" style={{height: `${h}%`}}></div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <span>Oct 2021</span>
              <span>Current</span>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-xl flex flex-col items-center">
            <h3 className="text-lg font-bold mb-6 w-full">Financial Health</h3>
            <div className="relative w-48 h-48 rounded-full bg-gradient-to-tr from-emerald-500 to-primary-blue flex items-center justify-center p-4">
              <div className="bg-background-dark w-full h-full rounded-full flex flex-col items-center justify-center border-4 border-white/10">
                <span className="text-3xl font-extrabold text-emerald-500">33.7%</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Debt Ratio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetWorth;
