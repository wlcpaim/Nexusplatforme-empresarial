import React, { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { Zap, Plus, Bell, CheckCircle2, ShieldAlert, Cpu, ToggleLeft, ToggleRight } from 'lucide-react';

interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  action: string;
  active: boolean;
  executions: number;
}

export const Automacoes: React.FC = () => {
  const [rules, setRules] = useState<AutomationRule[]>([
    { id: '1', name: 'Alerta de Lead Quente', trigger: 'Lead valor > R$ 10.000', action: 'Notificar Diretor via Slack/Email', active: true, executions: 142 },
    { id: '2', name: 'Cobrança Automática Fatura', trigger: 'Vencimento em 3 dias', action: 'Disparar WhatsApp de lembrete', active: true, executions: 58 },
    { id: '3', name: 'Backup Diário de Transações', trigger: 'Todo dia às 02:00', action: 'Exportar para Webhook seguro', active: false, executions: 12 },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRuleName, setNewRuleName] = useState('');
  const [newTrigger, setNewTrigger] = useState('Lead criado');
  const [newAction, setNewAction] = useState('Enviar notificação');

  const toggleRule = (id: string) => {
    setRules(rules.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName.trim()) return;
    const newR: AutomationRule = {
      id: Date.now().toString(),
      name: newRuleName,
      trigger: newTrigger,
      action: newAction,
      active: true,
      executions: 0,
    };
    setRules([newR, ...rules]);
    setNewRuleName('');
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Automações & IA" />
        <main className="p-6 space-y-6 flex-1 max-w-7xl w-full mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#18181b] p-6 rounded-xl border border-zinc-800">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Cpu className="w-6 h-6 text-emerald-500" />
                Motor de Regras Inteligentes
              </h2>
              <p className="text-sm text-zinc-400 mt-1">
                Automatize fluxos operacionais, alertas financeiros e disparos para o CRM em tempo real.
              </p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-lg font-medium transition cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              Nova Automação
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#18181b] p-5 rounded-xl border border-zinc-800">
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">Regras Ativas</span>
                <Zap className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold mt-2">
                {rules.filter(r => r.active).length} / {rules.length}
              </div>
              <span className="text-xs text-emerald-400 mt-1 block">Operando com 100% de uptime</span>
            </div>

            <div className="bg-[#18181b] p-5 rounded-xl border border-zinc-800">
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">Execuções (Mês)</span>
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold mt-2">
                {rules.reduce((acc, r) => acc + r.executions, 0)}
              </div>
              <span className="text-xs text-zinc-400 mt-1 block">Disparos bem-sucedidos</span>
            </div>

            <div className="bg-[#18181b] p-5 rounded-xl border border-zinc-800">
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">Latência Média</span>
                <ShieldAlert className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold mt-2">42ms</div>
              <span className="text-xs text-emerald-400 mt-1 block">Infraestrutura em nuvem otimizada</span>
            </div>
          </div>

          <div className="bg-[#18181b] rounded-xl border border-zinc-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-800 font-semibold">
              Regras Configuradas
            </div>
            <div className="divide-y divide-zinc-800">
              {rules.map(rule => (
                <div key={rule.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-zinc-900/50 transition">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-lg">{rule.name}</span>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${rule.active ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-zinc-800 text-zinc-400'}`}>
                        {rule.active ? 'Ativo' : 'Pausado'}
                      </span>
                    </div>
                    <div className="text-sm text-zinc-400 flex items-center gap-2">
                      <span className="text-zinc-300 font-mono bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">Se: {rule.trigger}</span>
                      <span>→</span>
                      <span className="text-zinc-300 font-mono bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">Então: {rule.action}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 justify-between md:justify-end">
                    <span className="text-xs text-zinc-500">{rule.executions} execuções</span>
                    <button
                      onClick={() => toggleRule(rule.id)}
                      className="text-emerald-500 hover:text-emerald-400 transition cursor-pointer"
                      title={rule.active ? 'Pausar regra' : 'Ativar regra'}
                    >
                      {rule.active ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-zinc-600" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {isModalOpen && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
              <div className="bg-[#18181b] border border-zinc-800 rounded-xl p-6 max-w-md w-full space-y-4">
                <h3 className="text-lg font-bold">Nova Regra de Automação</h3>
                <form onSubmit={handleCreateRule} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-400 mb-1">Nome da Regra</label>
                    <input
                      type="text"
                      value={newRuleName}
                      onChange={e => setNewRuleName(e.target.value)}
                      placeholder="Ex: Notificar sobrechurn iminente"
                      required
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-400 mb-1">Gatilho (Trigger)</label>
                    <select
                      value={newTrigger}
                      onChange={e => setNewTrigger(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="Lead criado">Lead criado no CRM</option>
                      <option value="Transação de despesa alta">Despesa maior que R$ 5.000</option>
                      <option value="Tarefa concluída">Tarefa concluída no projeto</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-400 mb-1">Ação Executada</label>
                    <select
                      value={newAction}
                      onChange={e => setNewAction(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="Enviar notificação">Enviar Alerta no Dashboard</option>
                      <option value="Disparar Webhook externo">Disparar Webhook para API</option>
                      <option value="Enviar Email executivo">Enviar Relatório por Email</option>
                    </select>
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 rounded-lg text-sm text-zinc-400 hover:bg-zinc-800 transition cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition cursor-pointer"
                    >
                      Criar Regra
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
