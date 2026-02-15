
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

const data = [
  { name: 'Jan', income: 210000, expenses: 75000 },
  { name: 'Feb', income: 220000, expenses: 80000 },
  { name: 'Mar', income: 245000, expenses: 85200 },
  { name: 'Apr', income: 230000, expenses: 78000 },
  { name: 'May', income: 250000, expenses: 82000 },
  { name: 'Jun', income: 260000, expenses: 88000 },
];

const assetData = [
  { name: 'Stocks', value: 45, color: '#30e87a' },
  { name: 'FDs / Debt', value: 20, color: '#3b82f6' },
  { name: 'Real Estate', value: 15, color: '#f59e0b' },
  { name: 'Cash / EPF', value: 20, color: '#ef4444' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <header className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-8 py-6 flex flex-wrap items-center justify-between gap-4 border-b border-primary/5">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Financial Overview</h2>
          <p className="text-slate-500 text-sm">Assessment Year 2024-25</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="bg-surface-dark border border-primary/10 rounded-xl px-5 py-3 flex flex-col items-end">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Net Worth</span>
            <span className="text-lg font-bold">₹42,50,000</span>
          </div>
          <div className="bg-surface-dark border border-primary/10 rounded-xl px-5 py-3 flex flex-col items-end">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Income</span>
            <span className="text-lg font-bold text-primary">₹2,45,000<span className="text-xs font-normal text-slate-500 ml-1">/mo</span></span>
          </div>
          <div className="bg-surface-dark border border-primary/10 rounded-xl px-5 py-3 flex flex-col items-end">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Expenses</span>
            <span className="text-lg font-bold text-red-400">₹85,200<span className="text-xs font-normal text-slate-500 ml-1">/mo</span></span>
          </div>
          <div className="bg-primary/20 border border-primary/30 rounded-xl px-5 py-3 flex flex-col items-end">
            <span className="text-[10px] text-primary/80 uppercase tracking-widest font-bold">Est. Tax</span>
            <span className="text-lg font-bold text-primary">₹3,12,000</span>
          </div>
        </div>
      </header>

      <div className="p-8 grid grid-cols-12 gap-6">
        {/* Tax Comparison Card */}
        <section className="col-span-12 lg:col-span-8">
          <div className="bg-surface-dark border border-primary/10 rounded-xl p-6 h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <span className="bg-primary text-background-dark text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">Recommended</span>
            </div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="material-icons-round text-primary">compare_arrows</span>
              Tax Regime Comparison
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-background-dark/50 border border-primary/5 rounded-xl p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-slate-400">Old Regime</span>
                  <span className="text-xs font-medium text-slate-500 underline cursor-pointer">View Deductions</span>
                </div>
                <div className="text-3xl font-bold">₹4,28,400</div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-slate-600 h-full w-[85%]"></div>
                </div>
                <p className="text-xs text-slate-500">Includes 80C, 80D, HRA, and LTA deductions.</p>
              </div>
              <div className="bg-primary/5 border-2 border-primary/40 rounded-xl p-5 space-y-4 relative">
                <div className="flex justify-between items-center text-primary">
                  <span className="text-sm font-semibold">New Regime (FY 24-25)</span>
                  <span className="material-icons-round text-sm">check_circle</span>
                </div>
                <div className="text-3xl font-bold text-primary">₹3,12,000</div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[60%] shadow-[0_0_10px_rgba(48,232,122,0.5)]"></div>
                </div>
                <p className="text-xs text-slate-400 font-medium">Simplified slabs with standard deduction only.</p>
              </div>
            </div>
            <div className="mt-8 bg-primary/20 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between border border-primary/20 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center animate-pulse">
                  <span className="material-icons-round text-background-dark text-2xl font-bold">savings</span>
                </div>
                <div>
                  <p className="text-primary font-bold text-lg">Total Savings: ₹1,16,400</p>
                  <p className="text-xs text-slate-400">Switching to the New Regime is highly recommended for your income bracket.</p>
                </div>
              </div>
              <button className="bg-primary px-6 py-3 rounded-lg text-background-dark font-extrabold text-sm hover:scale-105 transition-transform w-full md:w-auto">
                Switch Regime Now
              </button>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-surface-dark border border-primary/10 rounded-xl p-6">
            <h3 className="text-sm font-bold mb-4 text-slate-400 uppercase tracking-widest">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Add Income', icon: 'receipt_long', color: 'text-primary' },
                { label: 'Add Expense', icon: 'shopping_cart', color: 'text-red-400' },
                { label: 'Invest 80C', icon: 'shield', color: 'text-blue-400' },
                { label: 'Upload Form 16', icon: 'file_upload', color: 'text-amber-400' },
              ].map((action) => (
                <button key={action.label} className="flex flex-col items-center justify-center p-4 bg-background-dark/40 border border-primary/10 rounded-xl hover:border-primary/40 transition-all group">
                  <span className={`material-icons-round ${action.color} mb-2 text-3xl group-hover:scale-110 transition-transform`}>{action.icon}</span>
                  <span className="text-xs font-bold">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="bg-primary rounded-xl p-6 text-background-dark relative overflow-hidden group">
            <span className="material-icons-round absolute -right-4 -bottom-4 text-8xl opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-500">lightbulb</span>
            <h3 className="font-extrabold text-lg mb-2">Optimization Tip</h3>
            <p className="text-sm font-medium leading-relaxed opacity-90">You can save an additional ₹46,800 by maximizing your NPS contribution under Section 80CCD(1B).</p>
            <button className="mt-4 bg-background-dark text-primary px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2">
              Explore NPS <span className="material-icons-round text-sm">arrow_forward</span>
            </button>
          </div>
        </section>

        {/* Cash Flow Chart */}
        <section className="col-span-12 lg:col-span-7">
          <div className="bg-surface-dark border border-primary/10 rounded-xl p-6 h-full">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">Cash Flow (6M)</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary"></span>
                  <span className="text-xs font-medium text-slate-400">Income</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-400"></span>
                  <span className="text-xs font-medium text-slate-400">Expenses</span>
                </div>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#112117', border: '1px solid rgba(48, 232, 122, 0.1)', borderRadius: '8px' }}
                    itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="income" fill="#30e87a" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Asset Allocation */}
        <section className="col-span-12 lg:col-span-5">
          <div className="bg-surface-dark border border-primary/10 rounded-xl p-6 h-full">
            <h3 className="text-xl font-bold mb-8">Asset Allocation</h3>
            <div className="flex items-center gap-8">
              <div className="relative w-40 h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={assetData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {assetData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                  <span className="text-[10px] text-slate-500 font-bold">TOTAL</span>
                  <span className="text-lg font-extrabold">₹42.5L</span>
                </div>
              </div>
              <div className="flex-1 space-y-4">
                {assetData.map((asset) => (
                  <div key={asset.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: asset.color}}></div>
                      <span className="text-xs font-semibold text-slate-300">{asset.name}</span>
                    </div>
                    <span className="text-xs font-bold">{asset.value}%</span>
                  </div>
                ))}
                <button className="w-full py-2 mt-2 border border-primary/20 rounded-lg text-[10px] font-extrabold text-primary hover:bg-primary/5 transition-colors uppercase tracking-widest">
                  View Full Portfolio
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
