
import React from 'react';

const Optimization: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in zoom-in duration-500">
      <header className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Tax Optimization Center</h1>
          <p className="text-slate-500 mt-1">FY 2024-25 • Assessment Year 2025-26</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-dark border border-primary/20 text-primary text-sm font-semibold">
            <span className="material-icons-round text-sm">download</span> Export Report
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8 space-y-6">
          <section className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-primary/10 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 dark:border-primary/5 flex justify-between items-center">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <span className="material-icons-round text-primary">compare_arrows</span>
                Regime Comparison
              </h2>
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">Best Option: <span className="text-primary font-bold">New Tax Regime</span></span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 border-r border-slate-100 dark:border-primary/5">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-slate-100 dark:bg-neutral-light text-slate-500 text-xs font-bold rounded-full uppercase">Old Regime</span>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Marginal Rate</p>
                    <p className="text-lg font-bold">30%</p>
                  </div>
                </div>
                <p className="text-slate-400 text-sm mb-1">Net Tax Payable</p>
                <h3 className="text-4xl font-black mb-6">₹1,84,200</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm"><span className="text-slate-400">Gross Income</span><span className="font-medium">₹24,00,000</span></div>
                  <div className="flex justify-between text-sm"><span className="text-slate-400">Total Deductions</span><span className="font-medium text-primary">- ₹4,25,000</span></div>
                  <div className="flex justify-between text-sm pt-2 border-t border-slate-100 dark:border-primary/5"><span className="text-slate-400">Taxable Income</span><span className="font-medium">₹19,75,000</span></div>
                </div>
              </div>
              <div className="p-8 bg-primary/5 relative">
                <div className="absolute top-4 right-4 text-primary"><span className="material-icons-round">verified</span></div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-primary text-background-dark text-xs font-bold rounded-full uppercase">New Regime</span>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Marginal Rate</p>
                    <p className="text-lg font-bold">25%</p>
                  </div>
                </div>
                <p className="text-slate-400 text-sm mb-1 text-right">Net Tax Payable</p>
                <h3 className="text-4xl font-black mb-6 text-right text-primary">₹1,56,400</h3>
                <div className="space-y-3 text-right">
                  <div className="flex justify-between text-sm"><span className="text-slate-400">Gross Income</span><span className="font-medium">₹24,00,000</span></div>
                  <div className="flex justify-between text-sm"><span className="text-slate-400">Standard Deduction</span><span className="font-medium text-primary">- ₹75,000</span></div>
                  <div className="flex justify-between text-sm pt-2 border-t border-primary/10"><span className="text-slate-400 font-bold">Annual Savings</span><span className="font-bold text-primary">₹27,800</span></div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'Section 80C', subtitle: 'ELSS, PPF, LIC, EPF', value: '1.2L / 1.5L', progress: 80 },
              { title: 'Section 80D', subtitle: 'Health Insurance Premium', value: '22K / 25K', progress: 88 },
              { title: 'Section 24(b)', subtitle: 'Home Loan Interest', value: '1.8L / 2L', progress: 90 },
              { title: 'NPS (80CCD 1B)', subtitle: 'Tier 1 Contributions', value: '0 / 50K', progress: 5, special: 'Add investment +' }
            ].map(card => (
              <div key={card.title} className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-primary/10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200">{card.title}</h4>
                    <p className="text-xs text-slate-400 italic">{card.subtitle}</p>
                  </div>
                  <span className="text-primary font-bold">{card.value}</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-neutral-light h-2 rounded-full mb-2">
                  <div className="bg-primary h-2 rounded-full transition-all duration-1000" style={{ width: `${card.progress}%` }}></div>
                </div>
                <p className={`text-[10px] ${card.special ? 'text-primary font-semibold cursor-pointer underline' : 'text-slate-400'} text-right`}>
                  {card.special || `${card.progress}% of limit utilized`}
                </p>
              </div>
            ))}
          </section>
        </div>

        <aside className="col-span-12 xl:col-span-4 space-y-6">
          <section className="bg-gradient-to-br from-primary/10 to-transparent dark:from-primary/5 border border-primary/20 rounded-xl overflow-hidden flex flex-col h-[500px]">
            <div className="p-6 border-b border-primary/10 flex items-center justify-between bg-primary/5">
              <div className="flex items-center gap-2"><span className="material-icons-round text-primary">auto_awesome</span><h2 className="text-lg font-bold">AI Insights</h2></div>
              <span className="px-2 py-0.5 bg-primary text-background-dark text-[10px] font-bold rounded">LIVE</span>
            </div>
            <div className="p-4 flex-grow overflow-y-auto space-y-4">
              <div className="bg-white dark:bg-surface-dark p-4 rounded-lg border-l-4 border-primary shadow-sm">
                <p className="text-sm font-bold mb-1">Maximize 80C Savings</p>
                <p className="text-xs text-slate-500 leading-relaxed">Invest <span className="text-primary font-bold">₹30,000</span> more in ELSS to save <span className="font-bold">₹9,360</span> in tax.</p>
                <button className="mt-3 text-xs font-bold text-primary flex items-center gap-1">View ELSS Funds <span className="material-icons-round text-xs">arrow_forward</span></button>
              </div>
              <div className="bg-white dark:bg-surface-dark p-4 rounded-lg border-l-4 border-amber-400 shadow-sm">
                <p className="text-sm font-bold mb-1">80CCD(1B) Opportunity</p>
                <p className="text-xs text-slate-500 leading-relaxed">You haven't contributed to NPS yet. An investment of <span className="text-primary font-bold">₹50,000</span> can save you <span className="font-bold">₹15,600</span>.</p>
              </div>
            </div>
            <div className="p-4 bg-white/50 dark:bg-neutral-light/30 border-t border-primary/10">
              <button className="w-full py-3 bg-primary text-background-dark font-bold rounded-lg flex items-center justify-center gap-2">
                <span className="material-icons-round text-sm">bolt</span> Optimize My Tax Now
              </button>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Optimization;
