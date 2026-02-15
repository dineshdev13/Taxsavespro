
import React, { useState } from 'react';
import { AppView } from './types';
import Dashboard from './views/Dashboard';
import Optimization from './views/Optimization';
import Transactions from './views/Transactions';
import Portfolio from './views/Portfolio';
import AIAssistant from './views/AIAssistant';
import NetWorth from './views/NetWorth';
import Filing from './views/Filing';

const SidebarItem: React.FC<{
  view: AppView;
  currentView: AppView;
  icon: string;
  label: string;
  onClick: (v: AppView) => void;
}> = ({ view, currentView, icon, label, onClick }) => {
  const active = currentView === view;
  return (
    <button
      onClick={() => onClick(view)}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all w-full text-left ${
        active
          ? 'sidebar-item-active text-primary bg-primary/10'
          : 'text-slate-400 hover:text-primary hover:bg-primary/5'
      }`}
    >
      <span className="material-icons-round">{icon}</span>
      <span className="font-semibold text-sm hidden lg:inline">{label}</span>
    </button>
  );
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD: return <Dashboard />;
      case AppView.OPTIMIZATION: return <Optimization />;
      case AppView.TRANSACTIONS: return <Transactions />;
      case AppView.PORTFOLIO: return <Portfolio />;
      case AppView.AI_ASSISTANT: return <AIAssistant />;
      case AppView.NET_WORTH: return <NetWorth />;
      case AppView.FILING: return <Filing />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 border-r border-primary/10 bg-white dark:bg-background-dark flex flex-col z-30">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shrink-0">
            <span className="material-icons-round text-background-dark font-bold text-2xl">account_balance_wallet</span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight hidden lg:block">
            TaxSavings<span className="text-primary">Pro</span>
          </h1>
        </div>

        <nav className="flex-1 px-4 mt-6 space-y-2">
          <SidebarItem view={AppView.DASHBOARD} currentView={currentView} icon="dashboard" label="Dashboard" onClick={setCurrentView} />
          <SidebarItem view={AppView.OPTIMIZATION} currentView={currentView} icon="analytics" label="Tax Planner" onClick={setCurrentView} />
          <SidebarItem view={AppView.PORTFOLIO} currentView={currentView} icon="trending_up" label="Portfolio" onClick={setCurrentView} />
          <SidebarItem view={AppView.TRANSACTIONS} currentView={currentView} icon="history_edu" label="Transactions" onClick={setCurrentView} />
          <SidebarItem view={AppView.AI_ASSISTANT} currentView={currentView} icon="smart_toy" label="AI Assistant" onClick={setCurrentView} />
          <SidebarItem view={AppView.NET_WORTH} currentView={currentView} icon="account_balance" label="Net Worth" onClick={setCurrentView} />
          <SidebarItem view={AppView.FILING} currentView={currentView} icon="description" label="ITR Filing" onClick={setCurrentView} />
        </nav>

        <div className="p-4 mt-auto">
          <div className="bg-primary/5 rounded-xl p-4 border border-primary/10 hidden lg:block">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-2">Pro Feature</p>
            <p className="text-xs font-medium mb-3">Optimize tax returns with AI insight.</p>
            <button className="w-full py-2 bg-primary text-background-dark font-bold rounded-lg text-xs hover:opacity-90 transition-all">Upgrade Now</button>
          </div>
          
          <div className="mt-6 flex items-center gap-3 px-2 border-t border-primary/10 pt-6">
            <div className="w-10 h-10 rounded-full bg-neutral-light overflow-hidden border border-primary/20 shrink-0">
              <img className="w-full h-full object-cover" src="https://picsum.photos/seed/user/100" alt="User" />
            </div>
            <div className="flex-1 hidden lg:block min-w-0">
              <p className="text-sm font-bold truncate">Arjun Sharma</p>
              <p className="text-xs text-slate-500 truncate">Premium Member</p>
            </div>
            <span className="material-icons-round text-slate-500 cursor-pointer hidden lg:block">settings</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative bg-background-light dark:bg-background-dark">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
