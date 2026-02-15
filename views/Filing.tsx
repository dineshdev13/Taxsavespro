
import React from 'react';

const Filing: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <nav className="flex text-sm text-slate-500 mb-2">
            <span>Dashboard</span><span className="mx-2">/</span><span className="font-medium text-slate-900 dark:text-white">ITR Helper</span>
          </nav>
          <h2 className="text-3xl font-extrabold">Tax Filing Summary</h2>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 rounded-lg border border-primary/20 bg-white dark:bg-slate-800 text-primary font-semibold flex items-center gap-2">
            <span className="material-icons-round text-lg">file_download</span> Computation
          </button>
          <button className="px-5 py-2.5 rounded-lg bg-primary-blue text-white font-semibold shadow-lg shadow-blue-500/20 flex items-center gap-2">
            <span className="material-icons-round text-lg">rocket_launch</span> Export to e-Filing
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-primary/10 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2"><span className="material-icons-round text-primary">description</span> Select ITR Form</h3>
            <div className="space-y-3">
              {['ITR-1 (SAHAJ)', 'ITR-2', 'ITR-3'].map((form, i) => (
                <div key={form} className={`p-4 rounded-lg border-2 ${i===0 ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800'} cursor-pointer`}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold">{form}</span>
                    {i===0 && <span className="material-icons-round text-primary text-sm">check_circle</span>}
                  </div>
                  <p className="text-[10px] text-slate-500">Form for individual taxpayers based on income type.</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-primary/10 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold flex items-center gap-2"><span className="material-icons-round text-primary">assignment_turned_in</span> Document Checklist</h3>
              <span className="text-[10px] font-bold text-slate-400">4 of 5 Done</span>
            </div>
            <div className="space-y-4">
              {['Form 16', 'AIS/TIS Data', 'Form 26AS', '80C Proofs'].map(doc => (
                <div key={doc} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="material-icons-round text-green-500 text-sm">check_circle</span>
                    <span className="text-sm font-medium">{doc}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 bg-green-500/10 text-green-500 rounded uppercase">Verified</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-primary/10 shadow-sm overflow-hidden">
            <div className="bg-primary/5 p-6 border-b border-primary/10">
              <h3 className="text-lg font-bold flex items-center gap-2"><span className="material-icons-round text-primary">account_balance</span> Tax Summary</h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="p-4 border border-slate-100 dark:border-slate-800 rounded-lg">
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Gross Total Income</p>
                  <p className="text-xl font-bold">₹18,45,000</p>
                </div>
                <div className="p-4 border border-slate-100 dark:border-slate-800 rounded-lg">
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Total Deductions</p>
                  <p className="text-xl font-bold text-primary">- ₹2,15,000</p>
                </div>
              </div>
              <div className="relative overflow-hidden p-6 rounded-xl bg-gradient-to-br from-green-500/10 to-transparent border-2 border-green-500/20 text-center flex flex-col justify-center">
                <p className="text-sm font-bold text-green-600 uppercase tracking-widest mb-2">Final Tax Status</p>
                <h4 className="text-4xl font-extrabold text-green-600 mb-1">₹12,450</h4>
                <p className="text-lg font-bold text-green-600/80">Refund Due</p>
              </div>
            </div>
          </div>

          <section className="bg-white dark:bg-slate-900 p-8 rounded-xl border border-primary/10 shadow-sm flex flex-col md:flex-row items-center gap-8">
            <div className="relative flex items-center justify-center">
               <svg className="w-32 h-32 transform -rotate-90">
                <circle className="text-slate-100 dark:text-slate-800" cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" />
                <circle className="text-primary" cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" strokeDasharray="364.4" strokeDashoffset="72.8" fill="transparent" />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-black">85%</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Ready</span>
              </div>
            </div>
            <div className="flex-1 space-y-4 text-center md:text-left">
              <h3 className="text-xl font-bold">Filing Verification</h3>
              <p className="text-slate-500 text-sm">Review your computation summary and ensure all data matches your Form 26AS.</p>
              <button className="px-8 py-4 bg-primary text-background-dark font-bold rounded-xl shadow-xl hover:-translate-y-0.5 transition-all">
                Proceed to Filing
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Filing;
