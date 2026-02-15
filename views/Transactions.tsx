
import React, { useState } from 'react';

const mockTransactions = [
  { id: '1', date: '10 Oct 2023', category: 'Salary', source: 'TCS Ltd - Monthly Pay', status: 'Taxable', amount: 120000, type: 'income', icon: 'work', color: 'bg-blue-100 text-blue-600' },
  { id: '2', date: '12 Oct 2023', category: 'Investment', source: 'Mirae Asset ELSS Fund', status: '80C Deductible', amount: 15000, type: 'expense', icon: 'savings', color: 'bg-purple-100 text-purple-600' },
  { id: '3', date: '14 Oct 2023', category: 'Rent Income', source: '3BHK - Skyline Residency', status: 'Std Deduction', amount: 45000, type: 'income', icon: 'home', color: 'bg-orange-100 text-orange-600' },
  { id: '4', date: '15 Oct 2023', category: 'Groceries', source: 'Blinkit - Weekly Grocery', status: 'Exempt', amount: 4200, type: 'expense', icon: 'shopping_bag', color: 'bg-emerald-100 text-emerald-600' },
  { id: '5', date: '18 Oct 2023', category: 'Insurance', source: 'HDFC ERGO Health Policy', status: '80D Deductible', amount: 12500, type: 'expense', icon: 'medical_services', color: 'bg-red-100 text-red-600' },
];

const Transactions: React.FC = () => {
  const [filter, setFilter] = useState('All');

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-right duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="p-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-lg material-icons-round">trending_up</span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded">+12% vs last month</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Total Monthly Income</h3>
          <p className="text-3xl font-bold mt-1">₹ 2,45,000</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <span className="p-2 bg-rose-50 dark:bg-rose-900/20 text-rose-600 rounded-lg material-icons-round">trending_down</span>
            <span className="text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-900/20 px-2 py-1 rounded">-5% vs last month</span>
          </div>
          <h3 className="text-slate-500 text-sm font-medium">Total Monthly Expenses</h3>
          <p className="text-3xl font-bold mt-1">₹ 82,400</p>
        </div>
        <div className="bg-primary-blue p-6 rounded-xl shadow-lg shadow-blue-500/20 text-white">
          <div className="flex justify-between items-start mb-4">
            <span className="p-2 bg-white/20 text-white rounded-lg material-icons-round">account_balance</span>
            <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded">Surplus</span>
          </div>
          <h3 className="text-white/80 text-sm font-medium">Net Cash Flow</h3>
          <p className="text-3xl font-bold mt-1">₹ 1,62,600</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-9">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="border-b border-slate-200 dark:border-slate-800 px-6 pt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex gap-8 overflow-x-auto">
                {['All Transactions', 'Income Sources', 'Expenses', 'Tax Savings'].map(tab => (
                  <button key={tab} className={`pb-4 text-sm font-bold transition-all ${filter === tab ? 'text-primary border-b-2 border-primary' : 'text-slate-500 hover:text-primary'}`} onClick={() => setFilter(tab)}>
                    {tab}
                  </button>
                ))}
              </div>
              <div className="pb-4 flex items-center gap-3">
                <div className="relative">
                  <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                  <input className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary w-64" placeholder="Search transactions..." type="text"/>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800">
                  <span className="material-icons-round text-lg">filter_list</span>
                  Filters
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Source / Merchant</th>
                    <th className="px-6 py-4">Tax Status</th>
                    <th className="px-6 py-4 text-right">Amount (₹)</th>
                    <th className="px-6 py-4 text-center">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {mockTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium">{tx.date}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${tx.color} flex items-center justify-center`}>
                            <span className="material-icons-round text-sm">{tx.icon}</span>
                          </div>
                          <span className="text-sm font-semibold">{tx.category}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">{tx.source}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {tx.status}
                        </span>
                      </td>
                      <td className={`px-6 py-4 text-right text-sm font-bold ${tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        ₹ {tx.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="text-slate-400 hover:text-primary"><span className="material-icons-round text-lg">description</span></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <aside className="col-span-12 lg:col-span-3 space-y-8">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="material-icons-round text-primary">add_circle</span>
              Quick Add
            </h2>
            <form className="space-y-4">
              <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <button className="flex-1 py-1.5 text-xs font-bold bg-white dark:bg-slate-700 shadow-sm rounded-md" type="button">Income</button>
                <button className="flex-1 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-700" type="button">Expense</button>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Amount (₹)</label>
                <input className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg focus:ring-primary focus:border-primary" placeholder="0.00" type="number"/>
              </div>
              <button className="w-full bg-primary-blue hover:opacity-90 text-white font-bold py-3 rounded-lg transition-all transform active:scale-[0.98] shadow-md">
                Add Transaction
              </button>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Transactions;
