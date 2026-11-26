import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { getLeads, createLead, deleteLead } from '../services/crm';
import { Lead } from '../types';
import { Users, Plus, Trash2, DollarSign, Mail } from 'lucide-react';
import { getSession } from '../services/auth';

export function Crm() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<Lead['status']>('lead');

  const session = getSession();
  const companyId = session?.company_id || 'c1';

  useEffect(() => {
    loadLeads();
  }, []);

  async function loadLeads() {
    setLoading(true);
    const data = await getLeads(companyId);
    setLeads(data);
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email) return;
    await createLead({
      name,
      email,
      value: parseFloat(value) || 0,
      status,
      company_id: companyId,
    });
    setName('');
    setEmail('');
    setValue('');
    loadLeads();
  }

  async function handleDelete(id: string) {
    await deleteLead(id);
    loadLeads();
  }

  const columns: { key: Lead['status']; label: string; bg: string }[] = [
    { key: 'lead', label: 'Novos Leads', bg: 'border-blue-500/30' },
    { key: 'qualified', label: 'Qualificados', bg: 'border-amber-500/30' },
    { key: 'customer', label: 'Clientes Fechados', bg: 'border-emerald-500/30' },
    { key: 'lost', label: 'Perdidos', bg: 'border-zinc-700' },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title="CRM & Pipeline de Vendas" />
        <main className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto w-full">
          {/* Formulário Novo Lead */}
          <div className="bg-[#18181b] border border-zinc-800 rounded-xl p-4 md:p-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Users className="text-emerald-500" /> Adicionar Novo Lead
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <input
                type="text"
                placeholder="Nome do Lead / Empresa"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-[#09090b] border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
                required
              />
              <input
                type="email"
                placeholder="E-mail de Contato"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#09090b] border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
                required
              />
              <input
                type="number"
                placeholder="Valor Potencial (R$)"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="bg-[#09090b] border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
              />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Lead['status'])}
                className="bg-[#09090b] border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
              >
                <option value="lead">Lead</option>
                <option value="qualified">Qualificado</option>
                <option value="customer">Cliente</option>
                <option value="lost">Perdido</option>
              </select>
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg px-4 py-2 text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Plus size={16} /> Salvar Lead
              </button>
            </form>
          </div>

          {/* Kanban Board */}
          {loading ? (
            <div className="text-center py-12 text-[#a1a1aa]">Carregando CRM...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {columns.map((col) => {
                const colLeads = leads.filter((l) => l.status === col.key);
                return (
                  <div key={col.key} className={`bg-[#18181b] border ${col.bg} rounded-xl p-4 flex flex-col min-h-[400px]`}>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-semibold text-sm text-[#f4f4f5]">{col.label}</h3>
                      <span className="bg-zinc-800 text-[#a1a1aa] text-xs px-2 py-0.5 rounded-full">
                        {colLeads.length}
                      </span>
                    </div>
                    <div className="space-y-3 flex-1">
                      {colLeads.map((lead) => (
                        <div key={lead.id} className="bg-[#09090b] border border-zinc-800/80 rounded-lg p-3 space-y-2 hover:border-zinc-700 transition-colors">
                          <div className="flex justify-between items-start">
                            <span className="font-medium text-sm text-[#f4f4f5]">{lead.name}</span>
                            <button
                              onClick={() => handleDelete(lead.id)}
                              className="text-[#a1a1aa] hover:text-red-400 p-1"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                            <Mail size={12} /> {lead.email}
                          </div>
                          <div className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
                            <DollarSign size={12} /> {lead.value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </div>
                        </div>
                      ))}
                      {colLeads.length === 0 && (
                        <div className="text-center py-8 text-xs text-[#a1a1aa] border border-dashed border-zinc-800 rounded-lg">
                          Nenhum lead
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}