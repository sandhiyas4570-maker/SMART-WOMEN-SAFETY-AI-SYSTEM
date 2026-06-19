const fs = require('fs');
const file = 'd:/SMART WOMEN AI SYSTEM/client/src/pages/Dashboard.jsx';
let content = fs.readFileSync(file, 'utf8');

if (!content.includes('Timer')) {
  content = content.replace('Settings\n} from \'lucide-react\';', 'Settings,\n  Timer,\n  Video,\n  Map\n} from \'lucide-react\';');
}

const timerStates = `
  // Safe Check Timer States
  const isTimerModalOpen = activeModal === 'timer';
  const [timerValue, setTimerValue] = useState(10);
  const [safeTimerSeconds, setSafeTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const safeTimerIntervalRef = useRef(null);

  useEffect(() => {
    if (isTimerRunning && safeTimerSeconds > 0) {
      safeTimerIntervalRef.current = setInterval(() => {
        setSafeTimerSeconds(prev => prev - 1);
      }, 1000);
    } else if (isTimerRunning && safeTimerSeconds === 0) {
      clearInterval(safeTimerIntervalRef.current);
      setIsTimerRunning(false);
      triggerSOS(); 
      toast.error('Safe Check Timer expired! Auto-triggering SOS!');
    }
    return () => clearInterval(safeTimerIntervalRef.current);
  }, [isTimerRunning, safeTimerSeconds]);

  const startSafeTimer = () => {
    setSafeTimerSeconds(timerValue * 60);
    setIsTimerRunning(true);
    closeModal();
    toast.success(\`Safe Timer started for \${timerValue} minutes.\`);
  };

  const cancelSafeTimer = () => {
    clearInterval(safeTimerIntervalRef.current);
    setIsTimerRunning(false);
    setSafeTimerSeconds(0);
    toast.success('Safe Timer cancelled. Glad you are safe!');
  };
`;

if (!content.includes('// Safe Check Timer States')) {
  content = content.replace('// Guardians State', timerStates + '\n  // Guardians State');
}

const timerButton = `
            <button onClick={() => openModal('timer')} className="group flex flex-col p-6 bg-white border border-slate-200 hover:border-blue-400 rounded-3xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                <Timer className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">Safe Timer</h3>
              <p className="text-sm font-medium text-slate-500">Auto-trigger SOS if time expires</p>
            </button>
`;

if (!content.includes('Safe Timer</h3>')) {
  content = content.replace('Police Station</h3>\n              <p className="text-sm font-medium text-slate-500">{t(\'actions.policeDesc\')}</p>\n            </button>', 'Police Station</h3>\n              <p className="text-sm font-medium text-slate-500">{t(\'actions.policeDesc\')}</p>\n            </button>\n' + timerButton);
}

const timerUI = `
      {/* FLOATING TIMER WIDGET */}
      {isTimerRunning && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-40 bg-slate-900/90 backdrop-blur-xl border border-white/10 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 animate-in slide-in-from-top-4">
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5 text-emerald-400 animate-pulse" />
            <span className="font-mono text-xl font-bold tracking-widest text-emerald-400">
              {Math.floor(safeTimerSeconds / 60).toString().padStart(2, '0')}:{(safeTimerSeconds % 60).toString().padStart(2, '0')}
            </span>
          </div>
          <div className="w-px h-6 bg-white/20"></div>
          <button onClick={cancelSafeTimer} className="text-sm font-bold bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-full transition-colors active:scale-95">I'm Safe</button>
        </div>
      )}

      {/* TIMER SETUP MODAL */}
      {isTimerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={closeModal}></div>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 relative z-10 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-extrabold text-slate-800 flex items-center gap-2"><Timer className="w-6 h-6 text-blue-600" /> Safe Check Timer</h3>
              <button onClick={closeModal} className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-slate-500 mb-6 font-medium">Set a countdown timer. If you do not click "I'm Safe" before the timer runs out, the system will automatically send an SOS to your guardians.</p>
            
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[5, 10, 15, 30, 45, 60].map(mins => (
                <button 
                  key={mins}
                  onClick={() => setTimerValue(mins)}
                  className={\`py-3 rounded-xl font-bold text-sm border-2 transition-all \${timerValue === mins ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-100 hover:border-blue-200 text-slate-600'}\`}
                >
                  {mins} min
                </button>
              ))}
            </div>

            <button onClick={startSafeTimer} className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm shadow-sm shadow-blue-600/30 transition-all active:scale-[0.98]">
              Start Timer
            </button>
          </div>
        </div>
      )}
`;

if (!content.includes('TIMER SETUP MODAL')) {
  content = content.replace('{/* FAKE CALL UI */}', timerUI + '\n      {/* FAKE CALL UI */}');
}

fs.writeFileSync(file, content);
console.log('Timer script done');
