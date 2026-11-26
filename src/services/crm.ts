import { supabase } from '../lib/supabase';
import { Lead } from '../types';

const STORAGE_KEY = 'nexus_leads';

const defaultLeads: Lead[] = [
  { id: 'l1', name: 'Acme Corp', email: 'contato@acme.com', status: 'qualified', value: 12000, company_id: 'c1' },
  { id: 'l2', name: 'Globex Indústria', email: 'suporte@globex.com', status: 'lead', value: 8500, company_id: 'c1' },
  { id: 'l3', name: 'Stark Logistics', email: 'ops@stark.com', status: 'customer', value: 25000, company_id: 'c1' },
  { id: 'l4', name: 'Wayne Tech', email: 'bruce@wayne.com', status: 'lost', value: 15000, company_id: 'c1' }
];

export async function getLeads(companyId: string): Promise<Lead[]> {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultLeads));
    return defaultLeads;
  }
  try { return JSON.parse(raw); } catch { return defaultLeads; }
}

export async function createLead(lead: Omit<Lead, 'id'>): Promise<Lead> {
  const leads = await getLeads(lead.company_id);
  const newLead: Lead = { ...lead, id: 'l_' + Math.random().toString(36).substring(2, 9) };
  leads.unshift(newLead);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  return newLead;
}

export async function deleteLead(id: string): Promise<void> {
  const leads = await getLeads('c1');
  const filtered = leads.filter(l => l.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
