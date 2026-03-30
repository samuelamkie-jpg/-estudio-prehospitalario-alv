import { useState, useEffect } from 'react';

export type ModuleProgress = {
  id: string;
  completed: boolean;
  quizScore: number | null;
  caseCompleted: boolean;
};

export type UserProgress = {
  modules: Record<string, ModuleProgress>;
  level: number;
  xp: number;
};

const INITIAL_PROGRESS: UserProgress = {
  modules: {},
  level: 1,
  xp: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('paramedic-progress');
    return saved ? JSON.parse(saved) : INITIAL_PROGRESS;
  });

  useEffect(() => {
    localStorage.setItem('paramedic-progress', JSON.stringify(progress));
  }, [progress]);

  const updateModuleProgress = (moduleId: string, updates: Partial<ModuleProgress>) => {
    setProgress((prev) => {
      const currentModule = prev.modules[moduleId] || { id: moduleId, completed: false, quizScore: null, caseCompleted: false };
      const updatedModule = { ...currentModule, ...updates };
      
      // Check if newly completed
      const wasCompleted = currentModule.completed;
      const isNowCompleted = updatedModule.quizScore !== null && updatedModule.caseCompleted;
      
      if (!wasCompleted && isNowCompleted) {
         updatedModule.completed = true;
      }

      let newXp = prev.xp;
      if (!wasCompleted && isNowCompleted) {
        newXp += 100; // 100 XP for completing a module
      }

      const newLevel = Math.floor(newXp / 300) + 1;

      return {
        ...prev,
        modules: {
          ...prev.modules,
          [moduleId]: updatedModule,
        },
        xp: newXp,
        level: newLevel,
      };
    });
  };

  const resetProgress = () => setProgress(INITIAL_PROGRESS);

  return { progress, updateModuleProgress, resetProgress };
}
