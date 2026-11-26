import { supabase } from '../lib/supabase';

export async function getDashboardMetrics(companyId: string) {
  if (supabase) {
    // query supabase
  }
  return {
    mrr: 48900,
    cashFlow: 124500,
    activeLeads: 38,
    aiInsights: [
      "Aumento de 14% na conversão de leads Enterprise nos últimos 7 dias.",
      "Projeção de fluxo de caixa positiva para os próximos 3 meses.",
      "Oportunidade de upsell identificada em 5 contas do plano Starter."
    ]
  };
}
