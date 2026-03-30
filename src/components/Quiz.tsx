import { useState } from 'react';
import { QuizQuestion } from '../data/modules';
import { motion } from 'motion/react';
import { CheckCircle, XCircle, Award, RotateCcw } from 'lucide-react';
import { cn } from '../lib/utils';

interface Props {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
  previousScore?: number | null;
}

export default function Quiz({ questions, onComplete, previousScore }: Props) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    
    if (index === questions[currentQuestion].correctAnswerIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(c => c + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
      const finalScore = selectedAnswer === questions[currentQuestion].correctAnswerIndex ? score + 1 : score;
      onComplete(finalScore);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const percentage = (score / questions.length) * 100;
    const passed = percentage >= 80;

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-6">
          <Award size={48} />
        </div>
        <h2 className="text-3xl font-bold mb-2">Evaluación Completada</h2>
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
          Tu puntuación: <span className="font-bold text-slate-900 dark:text-white">{score} / {questions.length}</span> ({percentage}%)
        </p>
        
        {passed ? (
          <div className="bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300 p-4 rounded-xl inline-block mb-8">
            <p className="font-semibold flex items-center gap-2 justify-center">
              <CheckCircle /> ¡Excelente trabajo! Has superado el módulo.
            </p>
          </div>
        ) : (
          <div className="bg-orange-50 dark:bg-orange-900/20 text-orange-800 dark:text-orange-300 p-4 rounded-xl inline-block mb-8">
            <p className="font-semibold flex items-center gap-2 justify-center">
              <XCircle /> Te sugerimos repasar la teoría e intentarlo de nuevo.
            </p>
          </div>
        )}

        <div>
          <button 
            onClick={handleRestart}
            className="flex items-center gap-2 mx-auto bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 px-6 py-3 rounded-xl font-medium transition-colors"
          >
            <RotateCcw size={18} /> Reintentar Quiz
          </button>
        </div>
      </motion.div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto">
      {previousScore !== null && previousScore !== undefined && currentQuestion === 0 && !showExplanation && (
        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded-xl text-sm flex items-center justify-between">
          <span>Ya has completado este quiz anteriormente.</span>
          <span className="font-bold">Puntuación previa: {previousScore}/{questions.length}</span>
        </div>
      )}

      <div className="flex justify-between items-center mb-6 text-sm font-medium text-slate-500 dark:text-slate-400">
        <span>Pregunta {currentQuestion + 1} de {questions.length}</span>
        <span>Puntuación actual: {score}</span>
      </div>

      <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 mb-8">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
          style={{ width: `${((currentQuestion) / questions.length) * 100}%` }}
        />
      </div>

      <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-slate-100">
        {q.question}
      </h3>

      <div className="space-y-3 mb-8">
        {q.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = index === q.correctAnswerIndex;
          
          let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all ";
          
          if (!showExplanation) {
            btnClass += "border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 bg-white dark:bg-slate-900";
          } else if (isSelected && isCorrect) {
            btnClass += "border-green-500 bg-green-50 dark:bg-green-900/20";
          } else if (isSelected && !isCorrect) {
            btnClass += "border-red-500 bg-red-50 dark:bg-red-900/20";
          } else if (isCorrect) {
            btnClass += "border-green-500/50 bg-white dark:bg-slate-900 opacity-70";
          } else {
            btnClass += "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 opacity-50";
          }

          return (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={showExplanation}
              className={btnClass}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                  showExplanation && isSelected && isCorrect ? "border-green-500 bg-green-500 text-white" :
                  showExplanation && isSelected && !isCorrect ? "border-red-500 bg-red-500 text-white" :
                  "border-slate-300 dark:border-slate-600"
                )}>
                  {showExplanation && isSelected && isCorrect && <CheckCircle size={16} />}
                  {showExplanation && isSelected && !isCorrect && <XCircle size={16} />}
                </div>
                <span className="text-slate-800 dark:text-slate-200 font-medium">{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {showExplanation && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
        >
          <h4 className="font-bold text-lg mb-2 text-slate-900 dark:text-slate-100">Explicación</h4>
          <p className="text-slate-700 dark:text-slate-300">{q.explanation}</p>
        </motion.div>
      )}

      {showExplanation && (
        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-colors"
          >
            {currentQuestion < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
          </button>
        </div>
      )}
    </div>
  );
}
