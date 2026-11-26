import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Zap, BarChart3, Users } from 'lucide-react';

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5]">
      {/* Navbar */}
      <header className="border-b border-zinc-800 bg-[#18181b]/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
              Nexus
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
              Entrar
            </Link>
            <Link
              to="/login"
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Criar Conta
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium mb-6 border border-emerald-500/20">
          <Sparkles className="w-3.5 h-3.5" /> Nova Geração de Inteligência Empresarial
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto mb-6">
          Decisões guiadas por IA e <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">Inteligência Financeira</span>
        </h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-10">
          Centralize seu CRM, fluxo de caixa e gestão de projetos em uma única plataforma B2B executiva com relatórios em tempo real.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/login"
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-8 py-3.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            Começar Gratuitamente <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-zinc-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#18181b] border border-zinc-800 p-8 rounded-xl">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-lg flex items-center justify-center mb-6">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Financeiro em Tempo Real</h3>
            <p className="text-zinc-400 text-sm">Simulador de fluxo de caixa e relatórios detalhados de receitas e despesas.</p>
          </div>
          <div className="bg-[#18181b] border border-zinc-800 p-8 rounded-xl">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-lg flex items-center justify-center mb-6">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">CRM Pipeline Avançado</h3>
            <p className="text-zinc-400 text-sm">Gerencie leads, conversões e o relacionamento com clientes sem esforço.</p>
          </div>
          <div className="bg-[#18181b] border border-zinc-800 p-8 rounded-xl">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-lg flex items-center justify-center mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Insights por Inteligência Artificial</h3>
            <p className="text-zinc-400 text-sm">Recomendações automáticas para otimizar margens e produtividade da equipe.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12 text-center text-xs text-zinc-500">
        <p>© 2025 Nexus SaaS. Todos os direitos reservados. · <Link to="/admin/login" className="hover:underline">Acesso Restrito</Link></p>
      </footer>
    </div>
  );
};
