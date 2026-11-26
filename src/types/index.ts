export type UserRole = 'owner' | 'admin' | 'member';

export interface Profile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  company_id: string;
}

export interface Company {
  id: string;
  name: string;
  plan_id: string;
  status: 'active' | 'suspended';
  created_at: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  status: 'lead' | 'qualified' | 'customer' | 'lost';
  value: number;
  company_id: string;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  company_id: string;
}

export interface Task {
  id: string;
  title: string;
  status: 'todo' | 'in_progress' | 'done';
  assignee: string;
  company_id: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  max_users: number;
  max_storage: string;
}
