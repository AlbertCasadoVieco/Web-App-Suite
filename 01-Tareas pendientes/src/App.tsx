/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trash2, Edit3, Check, Plus, X, Search, Calendar, 
  ListTodo, User, Bell, Camera, Link as LinkIcon, Globe, Languages 
} from 'lucide-react';

// Translations Dictionary
const translations = {
  es: {
    tasks: 'Tareas',
    profile: 'Perfil',
    settings: 'Configuración',
    calendar: 'Calendario',
    myTasks: 'Mis Tareas',
    personalInfo: 'Información Personal',
    greeting: '¡Hola',
    subGreeting: 'Aquí tienes tus tareas para hoy.',
    subProfile: 'Actualiza tus datos de contacto y foto de perfil.',
    statsTotal: 'Total',
    statsPending: 'Pendientes',
    inputPlaceholder: '¿Qué necesitas hacer hoy?',
    addButton: 'Añadir',
    filterAll: 'Todas',
    filterPending: 'Pendientes',
    filterCompleted: 'Completadas',
    noTasksTitle: 'No hay tareas',
    noTasksSub: 'Empieza añadiendo algo a tu lista.',
    noTasksPending: '¡Increíble! No tienes tareas pendientes.',
    noTasksCompleted: 'Aún no has completado ninguna tarea.',
    avatarTitle: 'Tu Avatar',
    avatarSub: 'Recomendado: JPG o PNG de al menos 400x400px.',
    uploadButton: 'Subir nueva imagen',
    deleteButton: 'Eliminar',
    firstName: 'Nombre',
    lastName: 'Apellido',
    avatarUrl: 'URL de Imagen de Perfil',
    cancel: 'Cancelar',
    saveChanges: 'Guardar Cambios',
    madeWith: 'Hecho con ❤️ para tu productividad',
    copyright: '© 2026 Tareas Pendientes Pro. Todos los derechos reservados.',
    langEs: 'Español',
    langEn: 'Inglés'
  },
  en: {
    tasks: 'Tasks',
    profile: 'Profile',
    settings: 'Settings',
    calendar: 'Calendar',
    myTasks: 'My Tasks',
    personalInfo: 'Personal Information',
    greeting: 'Hello',
    subGreeting: 'Here are your tasks for today.',
    subProfile: 'Update your contact details and profile picture.',
    statsTotal: 'Total',
    statsPending: 'Pending',
    inputPlaceholder: 'What do you need to do today?',
    addButton: 'Add',
    filterAll: 'All',
    filterPending: 'Pending',
    filterCompleted: 'Completed',
    noTasksTitle: 'No tasks found',
    noTasksSub: 'Start by adding something to your list.',
    noTasksPending: 'Amazing! You have no pending tasks.',
    noTasksCompleted: 'You haven\'t completed any tasks yet.',
    avatarTitle: 'Your Avatar',
    avatarSub: 'Recommended: JPG or PNG of at least 400x400px.',
    uploadButton: 'Upload new image',
    deleteButton: 'Delete',
    firstName: 'First Name',
    lastName: 'Last Name',
    avatarUrl: 'Profile Image URL',
    cancel: 'Cancel',
    saveChanges: 'Save Changes',
    madeWith: 'Made with ❤️ for your productivity',
    copyright: '© 2026 Pending Tasks Pro. All rights reserved.',
    langEs: 'Spanish',
    langEn: 'English'
  }
};

interface TaskItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

interface UserProfile {
  firstName: string;
  lastName: string;
  avatarUrl: string;
  plan: string;
}

type FilterType = 'all' | 'pending' | 'completed';
type ViewType = 'tasks' | 'profile';
type LangType = 'es' | 'en';

export default function App() {
  const [view, setView] = useState<ViewType>('tasks');
  const [lang, setLang] = useState<LangType>(() => {
    return (localStorage.getItem('app_lang') as LangType) || 'es';
  });
  
  const t = translations[lang];

  // Tasks State
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const saved = localStorage.getItem('tareas_pendientes');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Profile State
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('perfil_usuario');
      return saved ? JSON.parse(saved) : {
        firstName: 'Juan',
        lastName: 'Pérez',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfaNjMitQ-p8EydbmGemPu9wuAz6T1CqQMcO4En7KUPbDnpIKidE51bCCZEkv9JlHaToB_4Ks54-kPUGYXuaXEYIfY-76tvIprbiUa3ucIluiqFSamZPlARjRVmtqzwPjcOoKk4simFYb0HEF6fvKWarkLGwpzYxfjCWbX0pVRPSSNQO8c-Je451bw60x_63zoDopX-JbBayUeK1R3WVdoxg6oPcTl_qWzVHKnFxKmx2-VTE_r1am-_2ffhZScDXfZqR84iTxs_Ao',
        plan: 'Premium'
      };
    } catch (e) {
      return { firstName: 'Juan', lastName: 'Pérez', avatarUrl: '', plan: 'Premium' };
    }
  });

  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  // Persistencia
  useEffect(() => {
    localStorage.setItem('tareas_pendientes', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('perfil_usuario', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('app_lang', lang);
  }, [lang]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;
    const newTask: TaskItem = {
      id: crypto.randomUUID(),
      text: trimmedValue,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks(prev => [newTask, ...prev]);
    setInputValue('');
  };

  const toggleLanguage = () => {
    setLang(prev => prev === 'es' ? 'en' : 'es');
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const startEditing = (task: TaskItem) => {
    setEditingId(task.id);
    setEditValue(task.text);
  };

  const saveEdit = () => {
    const trimmedEditValue = editValue.trim();
    if (!trimmedEditValue) {
      setEditingId(null);
      return;
    }
    setTasks(prev => prev.map(t => t.id === editingId ? { ...t, text: trimmedEditValue } : t));
    setEditingId(null);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(t => {
      if (filter === 'pending') return !t.completed;
      if (filter === 'completed') return t.completed;
      return true;
    });
  }, [tasks, filter]);

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  };

  return (
    <div className="min-h-screen bg-app-bg transition-colors duration-500 flex flex-col items-center p-0 font-sans selection:bg-primary/20">
      {/* Navigation Bar */}
      <header className="w-full border-b border-app-border bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
          <div 
            className="flex items-center gap-3 text-primary cursor-pointer active:scale-95 transition-transform"
            onClick={() => setView('tasks')}
          >
            <div className="p-1.5 bg-primary/10 rounded-lg">
              <ListTodo size={24} strokeWidth={2.5} />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 hidden sm:block">
              {view === 'tasks' ? t.myTasks : t.settings}
            </h2>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
              title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
            >
              <Languages size={18} />
              <span className="text-xs font-bold uppercase tracking-wider">{lang}</span>
            </button>
            <button className="flex items-center justify-center rounded-xl h-10 w-10 bg-primary/5 text-primary hover:bg-primary/10 transition-colors">
              <Bell size={20} />
            </button>
            <button 
              onClick={() => setView(view === 'tasks' ? 'profile' : 'tasks')}
              className={`flex items-center justify-center rounded-xl h-10 w-10 transition-colors ${
                view === 'profile' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <User size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="w-full max-w-5xl flex flex-col md:flex-row gap-8 p-6 md:p-10 flex-1">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex flex-col gap-2">
          <div className="flex items-center gap-4 px-4 py-6 mb-4 border-b border-app-border">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary overflow-hidden border-2 border-white shadow-sm">
              <img 
                className="w-full h-full object-cover" 
                src={profile.avatarUrl || "https://ui-avatars.com/api/?name=" + profile.firstName} 
                alt="Avatar"
              />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-800">{profile.firstName} {profile.lastName}</h3>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">{profile.plan}</p>
            </div>
          </div>
          <nav className="flex flex-col gap-1">
            <button 
              onClick={() => setView('tasks')}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all ${
                view === 'tasks' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-white text-slate-600'
              }`}
            >
              <ListTodo size={20} />
              <span>{t.tasks}</span>
            </button>
            <button 
              onClick={() => setView('profile')}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all ${
                view === 'profile' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-white text-slate-600'
              }`}
            >
              <User size={20} />
              <span>{t.profile}</span>
            </button>
            <button className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white text-slate-400 font-medium transition-all cursor-not-allowed opacity-50">
              <Calendar size={20} />
              <span>{t.calendar}</span>
            </button>
          </nav>
        </aside>

        {/* Content Area */}
        <section className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {view === 'tasks' ? (
              <motion.div
                key="tasks-view"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
                  <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 mb-1">{t.greeting}, {profile.firstName}! 👋</h1>
                    <p className="text-slate-500 text-lg">{t.subGreeting}</p>
                  </div>
                  <div className="flex gap-4 bg-white p-1 rounded-2xl shadow-sm border border-app-border self-start">
                    <div className="px-4 py-2 text-center">
                      <span className="block text-xl font-bold text-primary">{stats.total}</span>
                      <span className="text-[10px] uppercase font-bold text-slate-400">{t.statsTotal}</span>
                    </div>
                    <div className="w-px bg-app-border h-8 self-center" />
                    <div className="px-4 py-2 text-center">
                      <span className="block text-xl font-bold text-secondary">{stats.pending}</span>
                      <span className="text-[10px] uppercase font-bold text-slate-400">{t.statsPending}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl shadow-xl shadow-primary/5 p-6 md:p-8 border border-white relative overflow-hidden">
                  <form onSubmit={addTask} className="flex flex-col sm:flex-row gap-3 mb-8">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder={t.inputPlaceholder}
                      className="flex-1 bg-slate-50 px-6 py-4 rounded-xl border-2 border-transparent focus:bg-white focus:border-secondary transition-all outline-none text-lg"
                    />
                    <button
                      type="submit"
                      disabled={!inputValue.trim()}
                      className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-primary/20"
                    >
                      <Plus size={20} strokeWidth={3} />
                      {t.addButton}
                    </button>
                  </form>

                  <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                    {(['all', 'pending', 'completed'] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-6 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                          filter === f ? 'bg-primary text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {f === 'all' ? t.filterAll : f === 'pending' ? t.filterPending : t.filterCompleted}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3 min-h-[300px]">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {filteredTasks.length > 0 ? (
                        filteredTasks.map((task) => (
                          <motion.div
                            key={task.id}
                            layout
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className={`group flex items-center p-4 rounded-2xl border-2 transition-all ${
                              task.completed ? 'bg-slate-50 border-transparent opacity-60' : 'bg-white border-slate-50 hover:border-secondary/20 hover:shadow-lg'
                            }`}
                          >
                            <button
                              onClick={() => toggleTask(task.id)}
                              className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${
                                task.completed ? 'bg-secondary border-secondary text-white' : 'border-secondary/30 bg-white hover:border-secondary'
                              }`}
                            >
                              {task.completed && <Check size={18} strokeWidth={3} />}
                            </button>
                            <div className="flex-1 mx-4">
                              {editingId === task.id ? (
                                <input
                                  autoFocus
                                  value={editValue}
                                  onChange={(e) => setEditValue(e.target.value)}
                                  onBlur={saveEdit}
                                  onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                                  className="w-full bg-transparent border-b border-primary outline-none py-0.5 text-lg font-medium"
                                />
                              ) : (
                                <div>
                                  <p className={`text-lg font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                                    {task.text}
                                  </p>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">
                                    {new Date(task.createdAt).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', { day: 'numeric', month: 'short' })}
                                  </p>
                                </div>
                              )}
                            </div>
                            <div className="flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                              {!task.completed && (
                                <button onClick={() => startEditing(task)} className="p-2 text-slate-400 hover:text-secondary hover:bg-secondary/10 rounded-lg transition-colors">
                                  <Edit3 size={18} />
                                </button>
                              )}
                              <button onClick={() => deleteTask(task.id)} className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </motion.div>
                        ))
                      ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center text-slate-300">
                          <Search size={48} className="mb-4 opacity-20" />
                          <p className="text-xl font-bold">{t.noTasksTitle}</p>
                          <p className="text-sm">
                            {filter === 'all' ? t.noTasksSub : filter === 'pending' ? t.noTasksPending : t.noTasksCompleted}
                          </p>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="profile-view"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl shadow-xl shadow-primary/5 p-8 border border-white"
              >
                <div className="mb-10">
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{t.personalInfo}</h1>
                  <p className="text-slate-500">{t.subProfile}</p>
                </div>
                
                <div className="space-y-10">
                  {/* Avatar Section */}
                  <div className="flex flex-col sm:flex-row items-center gap-8 bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-slate-100">
                    <div className="relative group">
                      <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl ring-2 ring-primary">
                        <img 
                          className="w-full h-full object-cover" 
                          src={profile.avatarUrl || "https://ui-avatars.com/api/?name=" + profile.firstName} 
                          alt="Profile picture"
                        />
                      </div>
                      <button className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
                        <Camera size={20} />
                      </button>
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <h4 className="font-bold text-lg text-slate-800 mb-1">{t.avatarTitle}</h4>
                      <p className="text-slate-500 text-sm mb-4">{t.avatarSub}</p>
                      <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                        <button className="px-4 py-2 bg-primary text-white font-bold rounded-lg text-sm transition-opacity hover:opacity-90">{t.uploadButton}</button>
                        <button 
                          onClick={() => setProfile({...profile, avatarUrl: ''})}
                          className="px-4 py-2 text-slate-500 font-bold rounded-lg text-sm hover:text-red-500 transition-colors"
                        >
                          {t.deleteButton}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">{t.firstName}</label>
                      <input 
                        type="text" 
                        value={profile.firstName}
                        onChange={(e) => setProfile({...profile, firstName: e.target.value})}
                        className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-100 focus:border-primary focus:bg-white outline-none transition-all text-lg font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">{t.lastName}</label>
                      <input 
                        type="text" 
                        value={profile.lastName}
                        onChange={(e) => setProfile({...profile, lastName: e.target.value})}
                        className="w-full px-5 py-3.5 rounded-xl border-2 border-slate-100 focus:border-primary focus:bg-white outline-none transition-all text-lg font-medium"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-2">
                      <label className="text-sm font-bold text-slate-700">{t.avatarUrl}</label>
                      <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                          <LinkIcon size={20} />
                        </div>
                        <input 
                          type="text" 
                          value={profile.avatarUrl}
                          onChange={(e) => setProfile({...profile, avatarUrl: e.target.value})}
                          placeholder="https://example.com/photo.jpg"
                          className="w-full pl-12 pr-5 py-3.5 rounded-xl border-2 border-slate-100 focus:border-primary focus:bg-white outline-none transition-all text-lg font-medium"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
                    <button 
                      onClick={() => setView('tasks')}
                      className="px-8 py-3.5 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors"
                    >
                      {t.cancel}
                    </button>
                    <button 
                      onClick={() => setView('tasks')}
                      className="px-10 py-3.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all"
                    >
                      {t.saveChanges}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <footer className="w-full py-12 text-center text-slate-400 text-xs font-semibold tracking-widest uppercase">
        <p>{t.copyright}</p>
      </footer>
    </div>
  );
}
