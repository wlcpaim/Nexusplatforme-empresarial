import { supabase, AUTH_STORAGE_KEY } from '../lib/supabase';
import { Profile } from '../types';

const defaultUser: Profile = {
  id: 'u1',
  name: 'Alexandre Gestor',
  email: 'admin@nexus.com',
  role: 'owner',
  company_id: 'c1'
};

export async function signIn(email: string, pass: string): Promise<{ user: Profile | null; error: string | null }> {
  if (supabase) {
    // Supabase auth attempt
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
    if (error) return { user: null, error: error.message };
    // fetch profile
    const { data: prof } = await supabase.from('profiles').select('*').eq('email', email).single();
    const user = prof || defaultUser;
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    return { user, error: null };
  }

  // Fallback local
  const user = { ...defaultUser, email: email || defaultUser.email };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  return { user, error: null };
}

export async function signUp(name: string, email: string, companyName: string): Promise<{ user: Profile | null; error: string | null }> {
  const user: Profile = {
    id: 'u_' + Math.random().toString(36).substring(2, 9),
    name,
    email,
    role: 'owner',
    company_id: 'c_' + Math.random().toString(36).substring(2, 9)
  };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  return { user, error: null };
}

export async function signOut(): Promise<void> {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  if (supabase) {
    await supabase.auth.signOut();
  }
}

export function getSession(): Profile | null {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY);
  if (!raw) return defaultUser; // auto login for ease of demo
  try {
    return JSON.parse(raw);
  } catch {
    return defaultUser;
  }
}
