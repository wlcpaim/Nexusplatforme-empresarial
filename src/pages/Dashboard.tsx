import React, { useEffect, useState } from 'react';
import { DollarSign, TrendingUp, Users, Sparkles } from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { getDashboardMetrics } from '../services/dashboard';

export const Dashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<{ mrr: number; cashFlow: number; activeLeads: number; aiInsights: string[] } | null>(null);

  useEffect(() => {
    getDashboardMetrics('c1').then(setMetrics);
  }, []);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="MRR (Receita Recorrente)"
          value={metrics ? `R$ ${metrics.mrr.toLocaleString()}` : 'Carregando...'}
          change="+12%"
          icon={DollarSign}
          trend="up"
        />
        <MetricCard
          title="Fluxo de Caixa Operacional"
          value={metrics ? `R$ ${metrics.cashFlow.toLocaleString()}` : 'Carregando...'}
          change="+8%"
          icon={TrendingUp}
          trend="up"
        />
        <MetricCard
          title="Leads Ativos no Pipeline"
          value={metrics ? metrics.activeLeads : '...'}
          change="+15%"
          icon={Users}
          trend="up"
        />
      </div>

      <div className="bg-[#18181b] border border-zinc-800 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4 text-emerald-400 font-semibold">
          <Sparkles className="w-5 h-5" /> Insights em Tempo Real por IA
        </div>
        <div className="space-y-3">
          {metrics?.aiInsights.map((insight, idx) => (
            <div key={idx} className="bg-[#09090b] border border-zinc-800 p-4 rounded-lg text-sm text-zinc-300">
              {insight}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
