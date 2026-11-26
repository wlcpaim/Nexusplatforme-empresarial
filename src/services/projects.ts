import { supabase } from '../lib/supabase';
import { Task } from '../types';

const STORAGE_KEY = 'nexus_tasks';

const defaultTasks: Task[] = [
  { id: 'tk1', title: 'Migração do Cluster Kubernetes', status: 'in_progress', assignee: 'Carlos DevOps', company_id: 'c1' },
  { id: 'tk2', title: 'Auditoria de Segurança SOC2', status: 'todo', assignee: 'Ana CISO', company_id: 'c1' },
  { id: 'tk3', title: 'Lançamento do Módulo IA 2.0', status: 'done', assignee: 'Marcos Dev', company_id: 'c1' },
  { id: 'tk4', title: 'Campanha de Marketing Q1', status: 'todo', assignee: 'Beatriz Growth', company_id: 'c1' }
];

export async function getTasks(companyId: string): Promise<Task[]> {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTasks));
    return defaultTasks;
  }
  try { return JSON.parse(raw); } catch { return defaultTasks; }
}

export async function createTask(task: Omit<Task, 'id'>): Promise<Task> {
  const tasks = await getTasks(task.company_id);
  const newTask: Task = { ...task, id: 'tk_' + Math.random().toString(36).substring(2, 9) };
  tasks.unshift(newTask);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  return newTask;
}

export async function deleteTask(id: string): Promise<void> {
  const tasks = await getTasks('c1');
  const filtered = tasks.filter(t => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
