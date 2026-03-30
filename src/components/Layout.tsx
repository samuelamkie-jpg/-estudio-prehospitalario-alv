import { Outlet, Link, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import { useProgress } from '../hooks/useProgress';
import { HeartPulse, Moon, Sun, Menu, X, Home as HomeIcon, Award } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { modules } from '../data/modules';

export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const { progress } = useProgress();
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const completedCount = Object.values(progress.modules).filter((m: any) => m.completed).length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col md:flex-row transition-colors duration-300">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xl">
          <HeartPulse size={28} />
          <span>PreHosp Edu</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2">
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 flex flex-col",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="hidden md:flex items-center gap-2 p-6 text-blue-600 dark:text-blue-400 font-bold text-2xl border-b border-slate-200 dark:border-slate-800">
          <HeartPulse size={32} />
          <span>PreHosp Edu</span>
        </div>

        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
              L{progress.level}
            </div>
            <div>
              <p className="font-semibold text-sm">Estudiante</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{progress.xp} XP</p>
            </div>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${(progress.xp % 300) / 3}%` }}
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            <li>
              <Link 
                to="/" 
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                  location.pathname === '/' 
                    ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium" 
                    : "hover:bg-slate-100 dark:hover:bg-slate-800"
                )}
              >
                <HomeIcon size={20} />
                Inicio
              </Link>
            </li>
            <li className="pt-4 pb-2 px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Módulos ({completedCount}/{modules.length})
            </li>
            {modules.map((m) => {
              const isCompleted = progress.modules[m.id]?.completed;
              const isActive = location.pathname === `/module/${m.id}`;
              const Icon = m.icon;
              return (
                <li key={m.id}>
                  <Link
                    to={`/module/${m.id}`}
                    onClick={() => setSidebarOpen(false)}
                    className={cn(
                      "flex items-center justify-between px-3 py-2 rounded-lg transition-colors group",
                      isActive 
                        ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium" 
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                    )}
                  >
                    <div className="flex items-center gap-3 truncate">
                      <Icon size={18} className={cn(
                        isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                      )} />
                      <span className="truncate text-sm">{m.title}</span>
                    </div>
                    {isCompleted && <Award size={16} className="text-yellow-500 flex-shrink-0" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden md:flex p-4 border-t border-slate-200 dark:border-slate-800">
          <button 
            onClick={toggleTheme} 
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            <span>{theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
