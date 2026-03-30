import { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { modules } from '../data/modules';
import { useProgress } from '../hooks/useProgress';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Stethoscope, HelpCircle, CheckSquare, ListOrdered, ArrowRight, ArrowLeft } from 'lucide-react';
import Quiz from '../components/Quiz';
import ClinicalCase from '../components/ClinicalCase';
import { cn } from '../lib/utils';

type Tab = 'theory' | 'case' | 'quiz';

export default function ModulePage() {
  const { moduleId } = useParams();
  const moduleData = modules.find(m => m.id === moduleId);
  const { progress, updateModuleProgress } = useProgress();
  const [activeTab, setActiveTab] = useState<Tab>('theory');

  // Reset tab when module changes
  useEffect(() => {
    setActiveTab('theory');
    window.scrollTo(0, 0);
  }, [moduleId]);

  if (!moduleData) {
    return <Navigate to="/" replace />;
  }

  const Icon = moduleData.icon;
  const moduleProgress = progress.modules[moduleData.id];

  const handleCaseComplete = () => {
    updateModuleProgress(moduleData.id, { caseCompleted: true });
  };

  const handleQuizComplete = (score: number) => {
    updateModuleProgress(moduleData.id, { quizScore: score });
  };

  const tabs = [
    { id: 'theory', label: 'Teoría y Protocolo', icon: BookOpen },
    { id: 'case', label: 'Caso Clínico', icon: Stethoscope },
    { id: 'quiz', label: 'Evaluación', icon: HelpCircle },
  ] as const;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 pb-24">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className={`p-4 rounded-2xl text-white ${moduleData.color} shadow-lg`}>
            <Icon size={32} />
          </div>
          <div>
            <h1 className="text-2xl md:text-4xl font-bold">{moduleData.title}</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">{moduleData.description}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-8 bg-slate-100 dark:bg-slate-800/50 p-1.5 rounded-xl">
        {tabs.map((tab) => {
          const TabIcon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm whitespace-nowrap transition-all flex-1 justify-center",
                isActive 
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm" 
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800"
              )}
            >
              <TabIcon size={18} />
              {tab.label}
              {tab.id === 'case' && moduleProgress?.caseCompleted && <CheckSquare size={14} className="text-green-500" />}
              {tab.id === 'quiz' && moduleProgress?.quizScore !== null && moduleProgress?.quizScore !== undefined && (
                <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 text-xs px-1.5 py-0.5 rounded-md">
                  {moduleProgress.quizScore}/5
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 md:p-8 min-h-[400px]">
        <AnimatePresence mode="wait">
          {activeTab === 'theory' && (
            <motion.div
              key="theory"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="prose dark:prose-invert max-w-none">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <BookOpen className="text-blue-500" /> Fundamentos
                </h3>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 mb-8">
                  {moduleData.content.explanation}
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-xl border border-blue-100 dark:border-blue-900/30">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-blue-800 dark:text-blue-300">
                      <CheckSquare className="text-blue-500" /> Puntos Clave
                    </h3>
                    <ul className="space-y-3">
                      {moduleData.content.checklist.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <ListOrdered className="text-slate-500" /> Algoritmo de Acción
                    </h3>
                    <div className="space-y-4">
                      {moduleData.content.algorithm.map((item, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-sm">
                              {i + 1}
                            </div>
                            {i < moduleData.content.algorithm.length - 1 && (
                              <div className="w-0.5 h-full bg-slate-200 dark:bg-slate-700 my-1" />
                            )}
                          </div>
                          <div className="pb-4">
                            <h4 className="font-bold text-slate-900 dark:text-slate-100">{item.step}</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.action}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <button 
                    onClick={() => setActiveTab('case')}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors"
                  >
                    Ir al Caso Clínico <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'case' && (
            <motion.div
              key="case"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ClinicalCase 
                data={moduleData.clinicalCase} 
                onComplete={handleCaseComplete}
                isCompleted={moduleProgress?.caseCompleted}
              />
              <div className="mt-8 flex justify-between border-t border-slate-100 dark:border-slate-800 pt-6">
                <button 
                  onClick={() => setActiveTab('theory')}
                  className="flex items-center gap-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-medium transition-colors"
                >
                  <ArrowLeft size={18} /> Repasar Teoría
                </button>
                <button 
                  onClick={() => setActiveTab('quiz')}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors"
                >
                  Ir a la Evaluación <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Quiz 
                questions={moduleData.quiz} 
                onComplete={handleQuizComplete}
                previousScore={moduleProgress?.quizScore}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
