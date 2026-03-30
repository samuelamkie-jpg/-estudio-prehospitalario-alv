import { Link } from 'react-router-dom';
import { modules } from '../data/modules';
import { useProgress } from '../hooks/useProgress';
import { motion } from 'motion/react';
import { PlayCircle, CheckCircle, Award, TrendingUp } from 'lucide-react';

export default function Home() {
  const { progress } = useProgress();

  const completedModules = Object.values(progress.modules).filter((m: any) => m.completed).length;
  const totalModules = modules.length;
  const progressPercentage = Math.round((completedModules / totalModules) * 100) || 0;

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white shadow-xl mb-12"
      >
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Aprende atención prehospitalaria de forma práctica
          </h1>
          <p className="text-blue-100 text-lg md:text-xl mb-8">
            Domina las habilidades vitales de campo a través de protocolos claros, casos clínicos interactivos y evaluaciones.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              to={`/module/${modules[0].id}`}
              className="bg-white text-blue-700 hover:bg-blue-50 px-6 py-3 rounded-full font-semibold flex items-center gap-2 transition-colors"
            >
              <PlayCircle size={20} />
              Comenzar Curso
            </Link>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4"
        >
          <div className="p-4 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Progreso General</p>
            <p className="text-2xl font-bold">{progressPercentage}%</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4"
        >
          <div className="p-4 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Módulos Completados</p>
            <p className="text-2xl font-bold">{completedModules} / {totalModules}</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4"
        >
          <div className="p-4 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-xl">
            <Award size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Nivel Actual</p>
            <p className="text-2xl font-bold">Nivel {progress.level}</p>
          </div>
        </motion.div>
      </div>

      <h2 className="text-2xl font-bold mb-6">Módulos de Aprendizaje</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module, index) => {
          const Icon = module.icon;
          const isCompleted = progress.modules[module.id]?.completed;
          const score = progress.modules[module.id]?.quizScore;

          return (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link 
                to={`/module/${module.id}`}
                className="block h-full bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl text-white ${module.color}`}>
                    <Icon size={24} />
                  </div>
                  {isCompleted && (
                    <div className="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
                      <CheckCircle size={14} />
                      Completado
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {module.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                  {module.description}
                </p>
                {score !== undefined && score !== null && (
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Último Quiz: {score}/5
                  </div>
                )}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
