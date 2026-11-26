import React, { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { getTasks, createTask, deleteTask } from '../services/projects';
import { Task } from '../types';
import { CheckSquare, Plus, Trash2, User } from 'lucide-react';
import { getSession } from '../services/auth';

export function Projetos() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [status, setStatus] = useState<Task['status']>('todo');

  const session = getSession();
  const companyId = session?.company_id || 'c1';

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    setLoading(true);
    const data = await getTasks(companyId);
    setTasks(data);
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !assignee) return;
    await createTask({
      title,
      assignee,
      status,
      company_id: companyId,
    });
    setTitle('');
    setAssignee('');
    loadTasks();
  }

  async function handleDelete(id: string) {
    await deleteTask(id);
    loadTasks();
  }

  const columns: { key: Task['status']; label: string }[] = [
    { key: 'todo', label: 'Para Fazer' },
    { key: 'in_progress', label: 'Em Andamento' },
    { key: 'done', label: 'Concluído' },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title="Gestão de Projetos e Tarefas" />
        <main className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto w-full">
          {/* Formulário Nova Tarefa */}
          <div className="bg-[#18181b] border border-zinc-800 rounded-xl p-4 md:p-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <CheckSquare className="text-emerald-500" /> Criar Nova Tarefa
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Título da Tarefa"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-[#09090b] border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
                required
              />
              <input
                type="text"
                placeholder="Responsável"
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="bg-[#09090b] border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
                required
              />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Task['status'])}
                className="bg-[#09090b] border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
              >
                <option value="todo">Para Fazer</option>
                <option value="in_progress">Em Andamento</option>
                <option value="done">Concluído</option>
              </select>
              <button
                type="submit"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg px-4 py-2 text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Plus size={16} /> Adicionar Tarefa
              </button>
            </form>
          </div>

          {/* Kanban Tarefas */}
          {loading ? (
            <div className="text-center py-12 text-[#a1a1aa]">Carregando tarefas...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {columns.map((col) => {
                const colTasks = tasks.filter((t) => t.status === col.key);
                return (
                  <div key={col.key} className="bg-[#18181b] border border-zinc-800 rounded-xl p-4 flex flex-col min-h-[400px]">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-semibold text-sm text-[#f4f4f5]">{col.label}</h3>
                      <span className="bg-zinc-800 text-[#a1a1aa] text-xs px-2 py-0.5 rounded-full">
                        {colTasks.length}
                      </span>
                    </div>
                    <div className="space-y-3 flex-1">
                      {colTasks.map((task) => (
                        <div key={task.id} className="bg-[#09090b] border border-zinc-800/80 rounded-lg p-3 space-y-2 hover:border-zinc-700 transition-colors">
                          <div className="flex justify-between items-start">
                            <span className="font-medium text-sm text-[#f4f4f5]">{task.title}</span>
                            <button
                              onClick={() => handleDelete(task.id)}
                              className="text-[#a1a1aa] hover:text-red-400 p-1"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                            <User size={12} /> {task.assignee}
                          </div>
                        </div>
                      ))}
                      {colTasks.length === 0 && (
                        <div className="text-center py-8 text-xs text-[#a1a1aa] border border-dashed border-zinc-800 rounded-lg">
                          Nenhuma tarefa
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