import { useState } from 'react';
import { ClinicalCase as ClinicalCaseType } from '../data/modules';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

interface Props {
  data: ClinicalCaseType;
  onComplete: () => void;
  isCompleted?: boolean;
}

export default function ClinicalCase({ data, onComplete, isCompleted }: Props) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedOption(index);
    setShowFeedback(true);
    
    if (data.options[index].isCorrect) {
      onComplete();
    }
  };

  const handleRetry = () => {
    setSelectedOption(null);
    setShowFeedback(false);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6 text-orange-600 dark:text-orange-400">
        <AlertTriangle size={28} />
        <h2 className="text-2xl font-bold">Simulación de Escenario</h2>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 mb-8">
        <p className="text-lg leading-relaxed text-slate-800 dark:text-slate-200">
          {data.scenario}
        </p>
      </div>

      <h3 className="font-semibold text-lg mb-4">¿Cuál es tu decisión?</h3>
      
      <div className="space-y-3">
        {data.options.map((option, index) => {
          const isSelected = selectedOption === index;
          const isCorrect = option.isCorrect;
          
          let buttonClass = "w-full text-left p-4 rounded-xl border-2 transition-all ";
          
          if (!showFeedback) {
            buttonClass += "border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 bg-white dark:bg-slate-900";
          } else if (isSelected && isCorrect) {
            buttonClass += "border-green-500 bg-green-50 dark:bg-green-900/20";
          } else if (isSelected && !isCorrect) {
            buttonClass += "border-red-500 bg-red-50 dark:bg-red-900/20";
          } else if (isCorrect) {
            buttonClass += "border-green-500/50 bg-white dark:bg-slate-900 opacity-70";
          } else {
            buttonClass += "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 opacity-50";
          }

          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={showFeedback}
              className={buttonClass}
            >
              <div className="flex items-start gap-3">
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5",
                  showFeedback && isSelected && isCorrect ? "border-green-500 bg-green-500 text-white" :
                  showFeedback && isSelected && !isCorrect ? "border-red-500 bg-red-500 text-white" :
                  "border-slate-300 dark:border-slate-600"
                )}>
                  {showFeedback && isSelected && isCorrect && <CheckCircle size={16} />}
                  {showFeedback && isSelected && !isCorrect && <XCircle size={16} />}
                </div>
                <span className="text-slate-800 dark:text-slate-200 font-medium">{option.text}</span>
              </div>
            </button>
          );
        })}
      </div>

      {showFeedback && selectedOption !== null && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "mt-6 p-6 rounded-xl border",
            data.options[selectedOption].isCorrect 
              ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800" 
              : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
          )}
        >
          <div className="flex items-start gap-3">
            {data.options[selectedOption].isCorrect ? (
              <CheckCircle className="text-green-600 dark:text-green-400 mt-1 flex-shrink-0" />
            ) : (
              <XCircle className="text-red-600 dark:text-red-400 mt-1 flex-shrink-0" />
            )}
            <div>
              <h4 className={cn(
                "font-bold text-lg mb-1",
                data.options[selectedOption].isCorrect ? "text-green-800 dark:text-green-300" : "text-red-800 dark:text-red-300"
              )}>
                {data.options[selectedOption].isCorrect ? '¡Decisión Correcta!' : 'Decisión Incorrecta'}
              </h4>
              <p className="text-slate-700 dark:text-slate-300">
                {data.options[selectedOption].feedback}
              </p>
              
              {!data.options[selectedOption].isCorrect && (
                <button 
                  onClick={handleRetry}
                  className="mt-4 flex items-center gap-2 text-sm font-semibold text-red-700 dark:text-red-400 hover:underline"
                >
                  <RefreshCw size={16} /> Intentar de nuevo
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
