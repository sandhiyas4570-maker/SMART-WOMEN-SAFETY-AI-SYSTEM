const fs = require('fs');
const file = 'd:/SMART WOMEN AI SYSTEM/client/src/pages/Dashboard.jsx';
let content = fs.readFileSync(file, 'utf8');

if (!content.includes('MapPin')) {
  // MapPin is already imported actually
}

const heatmapStates = `
  // Community Heatmap States
  const isHeatmapModalOpen = activeModal === 'heatmap';
  const [dangerPins, setDangerPins] = useState([
    { id: 1, x: 25, y: 35, type: 'Poor Lighting', intensity: 'high' },
    { id: 2, x: 65, y: 55, type: 'Suspicious Activity', intensity: 'extreme' },
    { id: 3, x: 45, y: 85, type: 'Deserted Area', intensity: 'medium' },
    { id: 4, x: 80, y: 20, type: 'Harassment Reported', intensity: 'extreme' },
  ]);

  const addDangerPin = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setDangerPins(prev => [...prev, {
      id: Date.now(), x, y, type: 'New User Report', intensity: 'high'
    }]);
    toast.success('Danger zone pinned to the community map.');
  };
`;

if (!content.includes('// Community Heatmap States')) {
  content = content.replace('// Police Locator States', heatmapStates + '\n  // Police Locator States');
}

const heatmapButton = `
            <button onClick={() => openModal('heatmap')} className="group flex flex-col p-6 bg-white border border-slate-200 hover:border-orange-400 rounded-3xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition-transform">
                <Map className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">Safety Heatmap</h3>
              <p className="text-sm font-medium text-slate-500">View community reported danger zones</p>
            </button>
`;

if (!content.includes('Safety Heatmap</h3>')) {
  content = content.replace('Auto-trigger SOS if time expires</p>\n            </button>', 'Auto-trigger SOS if time expires</p>\n            </button>\n' + heatmapButton);
}

const heatmapUI = `
      {/* HEATMAP MODAL */}
      {isHeatmapModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={closeModal}></div>
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col relative z-10 animate-in zoom-in-95 duration-200 overflow-hidden">
            
            {/* Header */}
            <div className="px-8 py-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                  <Map className="w-8 h-8 text-orange-500" /> Community Heatmap
                </h3>
                <p className="text-slate-500 mt-1 font-medium text-sm">Live AI Radar of community-reported danger zones. Click anywhere to drop a new pin.</p>
              </div>
              <button onClick={closeModal} className="p-3 bg-white border border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-2xl transition-all shadow-sm"><X className="w-6 h-6" /></button>
            </div>

            {/* Radar Map Container */}
            <div className="flex-1 p-8 bg-slate-900 relative overflow-hidden flex items-center justify-center">
              
              {/* Radar Sweeper & Grid */}
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-emerald-500/20 shadow-[0_0_100px_rgba(16,185,129,0.1)] pointer-events-none"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-emerald-500/30 pointer-events-none"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-emerald-500/40 pointer-events-none"></div>
              <div className="absolute top-1/2 left-1/2 w-1/2 h-[2px] origin-left bg-gradient-to-r from-emerald-400/80 to-transparent animate-[spin_4s_linear_infinite] pointer-events-none"></div>

              {/* Map Interaction Area */}
              <div className="relative w-full max-w-2xl aspect-[4/3] bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl overflow-hidden cursor-crosshair shadow-2xl" onClick={addDangerPin}>
                
                {/* Simulated Street Map Background */}
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>

                {/* Render Pins */}
                {dangerPins.map(pin => (
                  <div key={pin.id} className="absolute group" style={{ left: \`\${pin.x}%\`, top: \`\${pin.y}%\`, transform: 'translate(-50%, -50%)' }}>
                    <div className={\`w-12 h-12 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping opacity-40 \${pin.intensity === 'extreme' ? 'bg-red-500' : pin.intensity === 'high' ? 'bg-orange-500' : 'bg-yellow-500'}\`}></div>
                    <div className={\`relative w-6 h-6 rounded-full border-2 border-slate-900 shadow-lg flex items-center justify-center \${pin.intensity === 'extreme' ? 'bg-red-500' : pin.intensity === 'high' ? 'bg-orange-500' : 'bg-yellow-500'}\`}></div>
                    
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max bg-white px-3 py-2 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                      <p className="text-xs font-bold text-slate-800">{pin.type}</p>
                      <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">{pin.intensity} RISK</p>
                    </div>
                  </div>
                ))}
                
                {/* User Location Center */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-emerald-400 border-2 border-white rounded-full shadow-[0_0_20px_rgba(52,211,153,0.8)] z-10"></div>
              </div>
            </div>

          </div>
        </div>
      )}
`;

if (!content.includes('HEATMAP MODAL')) {
  content = content.replace('{/* TIMER SETUP MODAL */}', heatmapUI + '\n      {/* TIMER SETUP MODAL */}');
}

fs.writeFileSync(file, content);
console.log('Heatmap script done');
