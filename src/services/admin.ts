import { supabase } from '../lib/supabase';
import { Company, Plan } from '../types';

const COMPANIES_KEY = 'nexus_admin_companies';
const PLANS_KEY = 'nexus_admin_plans';

const defaultCompanies: Company[] = [
  { id: 'c1', name: 'Nexus Corp Global', plan_id: 'p2', status: 'active', created_at: '2025-01-10' },
  { id: 'c2', name: 'InovaTech Soluções', plan_id: 'p1', status: 'active', created_at: '2025-01-15' },
  { id: 'c3', name: 'Alpha Logistics', plan_id: 'p3', status: 'suspended', created_at: '2025-02-01' }
];

const defaultPlans: Plan[] = [
  { id: 'p1', name: 'Starter', price: 97, max_users: 5, max_storage: '50GB' },
  { id: 'p2', name: 'Professional', price: 297, max_users: 20, max_storage: '250GB' },
  { id: 'p3', name: 'Enterprise', price: 797, max_users: 999, max_storage: '2TB' }
];

export async function getAdminMetrics() {
  return {
    mrr: 184500,
    churn: '1.2%',
    totalCompanies: 3,
    activeSubscriptions: 2
  };
}

export async function getCompanies(): Promise<Company[]> {
  const raw = localStorage.getItem(COMPANIES_KEY);
  if (!raw) {
    localStorage.setItem(COMPANIES_KEY, JSON.stringify(defaultCompanies));
    return defaultCompanies;
  }
  try { return JSON.parse(raw); } catch { return defaultCompanies; }
}

export async function toggleCompanyStatus(id: string): Promise<void> {
  const companies = await getCompanies();
  const updated = companies.map(c => c.id === id ? { ...c, status: c.status === 'active' ? ('suspended' as const) : ('active' as const) } : c);
  localStorage.setItem(COMPANIES_KEY, JSON.stringify(updated));
}

export async function getPlans(): Promise<Plan[]> {
  const raw = localStorage.getItem(PLANS_KEY);
  if (!raw) {
    localStorage.setItem(PLANS_KEY, JSON.stringify(defaultPlans));
    return defaultPlans;
  }
  try { return JSON.parse(raw); } catch { return defaultPlans; }
}
