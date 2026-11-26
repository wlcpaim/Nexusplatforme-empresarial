import { supabase } from '../lib/supabase';
import { Transaction } from '../types';

const STORAGE_KEY = 'nexus_transactions';

const defaultTransactions: Transaction[] = [
  { id: 't1', type: 'income', amount: 15000, category: 'Assinaturas SaaS', date: '2025-02-10', company_id: 'c1' },
  { id: 't2', type: 'expense', amount: 4500, category: 'Servidores & Cloud', date: '2025-02-12', company_id: 'c1' },
  { id: 't3', type: 'income', amount: 8900, category: 'Consultoria', date: '2025-02-14', company_id: 'c1' },
  { id: 't4', type: 'expense', amount: 2200, category: 'Ferramentas & API', date: '2025-02-15', company_id: 'c1' }
];

export async function getTransactions(companyId: string): Promise<Transaction[]> {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTransactions));
    return defaultTransactions;
  }
  try { return JSON.parse(raw); } catch { return defaultTransactions; }
}

export async function createTransaction(tx: Omit<Transaction, 'id'>): Promise<Transaction> {
  const txs = await getTransactions(tx.company_id);
  const newTx: Transaction = { ...tx, id: 't_' + Math.random().toString(36).substring(2, 9) };
  txs.unshift(newTx);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(txs));
  return newTx;
}

export async function deleteTransaction(id: string): Promise<void> {
  const txs = await getTransactions('c1');
  const filtered = txs.filter(t => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
