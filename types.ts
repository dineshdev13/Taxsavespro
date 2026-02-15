
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  OPTIMIZATION = 'OPTIMIZATION',
  TRANSACTIONS = 'TRANSACTIONS',
  PORTFOLIO = 'PORTFOLIO',
  AI_ASSISTANT = 'AI_ASSISTANT',
  NET_WORTH = 'NET_WORTH',
  FILING = 'FILING'
}

export interface Transaction {
  id: string;
  date: string;
  category: string;
  source: string;
  taxStatus: 'Taxable' | 'Exempt' | '80C Deductible' | '80D Deductible' | 'Std Deduction';
  amount: number;
  type: 'income' | 'expense';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}
