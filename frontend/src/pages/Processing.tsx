import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileUp, FileSearch, BrainCircuit, Sparkles, CheckCircle2 } from 'lucide-react';

const STAGES = [
  { id: 1, text: 'Uploading document...', icon: FileUp, duration: 1500 },
  { id: 2, text: 'Extracting medical data...', icon: FileSearch, duration: 2000 },
  { id: 3, text: 'Analyzing report...', icon: BrainCircuit, duration: 2500 },
  { id: 4, text: 'Generating AI insights...', icon: Sparkles, duration: 2000 },
  { id: 5, text: 'Preparing results...', icon: CheckCircle2, duration: 1500 },
];

export default function Processing() {
  const navigate = useNavigate();
  const location = useLocation();
  const taskId = location.state?.taskId;
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    if (!taskId) {
      // If no task ID, something went wrong or direct navigation, go back
      navigate('/');
      return;
    }

    let isMounted = true;
    let pollInterval: ReturnType<typeof setInterval>;

    const pollTask = async () => {
      try {
        const res = await fetch(`http://localhost:8000/task/${taskId}`);
        if (!res.ok) throw new Error('Failed to fetch task status');
        const data = await res.json();
        
        if (!isMounted) return;

        if (data.status === 'completed') {
           clearInterval(pollInterval);
           setCurrentStage(STAGES.length - 1);
           setTimeout(() => {
             navigate('/results', { state: { extractedText: data.text, extractedData: data.data, taskId: taskId } });
           }, 1000);
        } else if (data.status === 'error') {
           clearInterval(pollInterval);
           alert('Error processing file: ' + data.error);
           navigate('/');
        } else {
           // Still processing, visually increment stage but stop before the last one
           setCurrentStage(prev => Math.min(prev + 1, STAGES.length - 2));
        }
      } catch (err) {
        console.error(err);
      }
    };

    pollInterval = setInterval(pollTask, 2000);
    pollTask(); // initial check

    return () => {
      isMounted = false;
      clearInterval(pollInterval);
    };
  }, [taskId, navigate]);

  const CurrentIcon = STAGES[currentStage].icon;

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 bg-transparent min-h-[calc(100vh-64px)]">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center justify-center mb-12 relative h-32">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage}
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="absolute flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-primary-600 mb-6 relative">
                <CurrentIcon className="w-10 h-10" />
                {currentStage < STAGES.length - 1 && (
                  <span className="absolute -bottom-2 -right-2 flex h-6 w-6">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-6 w-6 bg-primary-500 border-2 border-white"></span>
                  </span>
                )}
              </div>
              <h2 className="text-2xl font-bold text-slate-800 text-center">
                {STAGES[currentStage].text}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="space-y-4">
            {STAGES.map((stage, index) => {
              const StageIcon = stage.icon;
              const isPast = index < currentStage;
              const isCurrent = index === currentStage;
              const isFuture = index > currentStage;

              return (
                <div key={stage.id} className="flex items-center">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center mr-4 shrink-0 transition-colors duration-300
                    ${isPast ? 'bg-emerald-100 text-emerald-600' : ''}
                    ${isCurrent ? 'bg-primary-100 text-primary-600' : ''}
                    ${isFuture ? 'bg-slate-100 text-slate-400' : ''}
                  `}>
                    {isPast ? <CheckCircle2 className="w-5 h-5" /> : <StageIcon className="w-4 h-4" />}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium transition-colors duration-300 ${
                      isPast ? 'text-slate-900' : isCurrent ? 'text-primary-700' : 'text-slate-400'
                    }`}>
                      {stage.text}
                    </p>
                  </div>
                  {isCurrent && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex space-x-1"
                    >
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
