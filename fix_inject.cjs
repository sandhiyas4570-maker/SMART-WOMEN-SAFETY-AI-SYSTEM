const fs = require('fs');
let content = fs.readFileSync('d:/SMART WOMEN AI SYSTEM/client/src/pages/Dashboard.jsx', 'utf8');

if (!content.includes('Timer')) {
  content = content.replace('Settings\n} from \'lucide-react\';', 'Settings,\n  Timer,\n  Video,\n  Map\n} from \'lucide-react\';');
}

const timerStates = `
  // New Features States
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
      toast.error('Timer expired! SOS Auto-triggered!');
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
    toast.success('Safe Timer cancelled.');
  };

  // Live Stream States
  const [isSosStreaming, setIsSosStreaming] = useState(false);
  const sosVideoRef = useRef(null);
  const sosStreamRef = useRef(null);

  const stopSosStream = () => {
    if (sosStreamRef.current) {
      sosStreamRef.current.getTracks().forEach(track => track.stop());
      sosStreamRef.current = null;
    }
    setIsSosStreaming(false);
  };

  // Heatmap States
  const isHeatmapModalOpen = activeModal === 'heatmap';
  const [dangerPins, setDangerPins] = useState([
    { id: 1, x: 25, y: 35, type: 'Poor Lighting', intensity: 'high' },
    { id: 2, x: 65, y: 55, type: 'Suspicious Activity', intensity: 'extreme' }
  ]);

  const addDangerPin = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setDangerPins(prev => [...prev, { id: Date.now(), x, y, type: 'User Report', intensity: 'high' }]);
    toast.success('Danger zone pinned.');
  };
`;

if (!content.includes('const startSafeTimer')) {
  content = content.replace('// Guardians State', timerStates + '\n  // Guardians State');
}

const newTriggerSOS = `  const triggerSOS = async () => {
    setSosActive(true);
    const now = new Date();
    setSosDetails({ status: 'Active', time: now.toLocaleString(), location: 'Anna Nagar' });
    toast.error('🚨 SOS Alert Activated');
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      sosStreamRef.current = stream;
      setIsSosStreaming(true);
      setTimeout(() => { if (sosVideoRef.current) sosVideoRef.current.srcObject = stream; }, 100);
      toast.success('Live Video Evidence Recording Started.');
    } catch (err) {
      toast.error('Camera access denied.');
    }

    setTimeout(() => {
      toast.success('Emergency Contacts Notified');
      logActivity('SOS Alert', 'Sent');
    }, 1000);
  };
  const closeSOS = () => { setSosActive(false); setSosDetails(null); stopSosStream(); };`;

const oldSOS = `  const triggerSOS = () => {
    setSosActive(true);
    const now = new Date();
    setSosDetails({ status: 'Active', time: now.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'medium' }), location: 'Anna Nagar, Chennai (Accuracy: 5m)' });
    toast.error('🚨 SOS Alert Activated', { duration: 3000, style: { background: '#ef4444', color: '#fff', fontWeight: 'bold' } });
    setTimeout(() => {
      toast.success('Emergency Alert Sent Successfully');
      toast.success('Emergency Contacts Notified');
      logActivity('SOS Alert', 'Sent');
    }, 1000);
  };
  const closeSOS = () => { setSosActive(false); setSosDetails(null); };`;

if (content.includes('const triggerSOS = () => {')) {
  content = content.replace(oldSOS, newTriggerSOS);
}

if (!content.includes('Safe Timer')) {
  content = content.replace(
    /action: openPoliceModal \},\n\s+\]\.map/,
    `action: openPoliceModal },
                  { title: 'Safe Timer', desc: 'Auto SOS countdown', icon: Timer, color: 'text-blue-500', bg: 'bg-blue-100', action: () => openModal('timer') },
                  { title: 'Safety Heatmap', desc: 'View danger zones', icon: Map, color: 'text-orange-500', bg: 'bg-orange-100', action: () => openModal('heatmap') }
                ].map`
  );
  content = content.replace('lg:grid-cols-4 gap-6', 'lg:grid-cols-3 xl:grid-cols-6 gap-6');
}

const modals = `
      {/* FLOATING TIMER WIDGET */}
      {isTimerRunning && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-40 bg-slate-900/90 text-emerald-400 px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 border border-white/10">
          <Timer className="w-5 h-5 animate-pulse" />
          <span className="font-mono text-xl font-bold">{Math.floor(safeTimerSeconds / 60).toString().padStart(2, '0')}:{(safeTimerSeconds % 60).toString().padStart(2, '0')}</span>
          <button onClick={cancelSafeTimer} className="text-white text-sm font-bold bg-white/20 px-3 py-1 rounded-full">I'm Safe</button>
        </div>
      )}

      {/* LIVE SOS WIDGET */}
      {isSosStreaming && (
        <div className="fixed bottom-24 left-6 z-[60] bg-slate-900 border-2 border-red-500 rounded-2xl overflow-hidden w-40 aspect-[3/4] shadow-2xl">
          <video ref={sosVideoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
          <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] px-2 py-1 rounded-full animate-pulse">LIVE</div>
        </div>
      )}

      {/* TIMER MODAL */}
      {isTimerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={closeModal}></div>
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 relative z-10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Timer className="text-blue-600" /> Set Safe Timer</h3>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[5, 10, 15, 30].map(m => (
                <button key={m} onClick={() => setTimerValue(m)} className={\`py-2 rounded-xl font-bold \${timerValue===m?'bg-blue-100 text-blue-700':'bg-slate-50'}\`}>{m} min</button>
              ))}
            </div>
            <button onClick={startSafeTimer} className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold">Start</button>
          </div>
        </div>
      )}

      {/* HEATMAP MODAL */}
      {isHeatmapModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={closeModal}></div>
          <div className="bg-slate-900 rounded-3xl w-full max-w-2xl h-[60vh] relative z-10 overflow-hidden flex flex-col p-6">
            <div className="flex justify-between items-center mb-4"><h3 className="text-white text-xl font-bold">Safety Heatmap</h3><button onClick={closeModal} className="text-white"><X/></button></div>
            <div className="flex-1 bg-slate-800 rounded-2xl relative cursor-crosshair border border-slate-700 overflow-hidden" onClick={addDangerPin}>
              {dangerPins.map(p => (
                <div key={p.id} className="absolute w-4 h-4 rounded-full bg-red-500 border-2 border-white -translate-x-1/2 -translate-y-1/2" style={{left: \`\${p.x}%\`, top: \`\${p.y}%\`}}></div>
              ))}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-20 pointer-events-none"></div>
              <div className="absolute top-1/2 left-1/2 w-1/2 h-1 bg-emerald-500/50 origin-left animate-[spin_4s_linear_infinite] pointer-events-none"></div>
            </div>
          </div>
        </div>
      )}
`;

if (!content.includes('LIVE SOS WIDGET')) {
  content = content.replace('{/* FAKE CALL UI */}', modals + '\n      {/* FAKE CALL UI */}');
}

fs.writeFileSync('d:/SMART WOMEN AI SYSTEM/client/src/pages/Dashboard.jsx', content);
console.log('Fixed Injection Done!');
