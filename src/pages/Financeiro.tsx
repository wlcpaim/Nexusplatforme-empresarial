import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Wallet } from 'lucide-react';
import { Transaction } from '../types';
import { getTransactions, createTransaction, deleteTransaction } from '../services/finance';

export const Financeiro: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [type, setType] = useState<'income' | 'expense'>('income');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const loadData = () => {
    getTransactions('c1').then(setTransactions);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createTransaction({
      type,
      amount: Number(amount),
      category,
      date: new Date().toISOString().split('T')[0],
      company_id: 'c1'
    });
    setAmount('');
    setCategory('');
    setIsModalOpen(false);
    loadData();
  };

  const handleDelete = async (id: string) => {
    await deleteTransaction(id);
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Gestão Financeira</h2>
          <p className="text-sm text-zinc-400">Controle de receitas, despesas e fluxo de caixa</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" /> Nova Transação
        </button>
      </div>

      <div className="bg-[#18181b] border border-zinc-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-xs font-semibold text-zinc-400">
                <th className="p-4">Tipo</th>
                <th className="p-4">Categoria</th>
                <th className="p-4">Data</th>
                <th className="p-4">Valor</th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 text-sm">
              {transactions.map(t => (
                <tr key={t.id} className="hover:bg-zinc-800/50">
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                      {t.type === 'income' ? 'Receita' : 'Despesa'}
                    </span>
                  </td>
                  <td className="p-4 text-white font-medium">{t.category}</td>
                  <td className="p-4 text-zinc-400">{t.date}</td>
                  <td className={`p-4 font-mono font-bold ${t.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {t.type === 'income' ? '+' : '-'} R$ {t.amount.toLocaleString()}
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => handleDelete(t.id)} className="text-zinc-500 hover:text-red-400 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-[#18181b] border border-zinc-800 rounded-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-bold text-white mb-4">Nova Transação</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Tipo</label>
                <select
                  value={type}
                  onChange={e => setType(e.target.value as 'income' | 'expense')}
                  className="w-full bg-[#09090b] border border-zinc-800 rounded-lg px-3 py-2 text-white text-sm"
                >
                  <option value="income">Receita</option>
                  <option value="expense">Despesa</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Categoria</label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  placeholder="Ex: Vendas, Servidores..."
                  className="w-full bg-[#09090b] border border-zinc-800 rounded-lg px-3 py-2 text-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Valor (R$)</label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  placeholder="1500"
                  className="w-full bg-[#09090b] border border-zinc-800 rounded-lg px-3 py-2 text-white text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm text-zinc-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg"
                >
                  Salvar Transação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
