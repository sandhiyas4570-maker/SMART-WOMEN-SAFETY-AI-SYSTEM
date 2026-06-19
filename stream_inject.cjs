const fs = require('fs');
const file = 'd:/SMART WOMEN AI SYSTEM/client/src/pages/Dashboard.jsx';
let content = fs.readFileSync(file, 'utf8');

const streamStates = `
  // Live Streaming States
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
`;
if (!content.includes('// Live Streaming States')) {
  content = content.replace('// --- SOS LOGIC ---', streamStates + '\n  // --- SOS LOGIC ---');
}

const newTriggerSOS = `
  const triggerSOS = async () => {
    setSosActive(true);
    const now = new Date();
    setSosDetails({ status: 'Active', time: now.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'medium' }), location: 'Anna Nagar, Chennai (Accuracy: 5m)' });
    toast.error('🚨 SOS Alert Activated', { duration: 3000, style: { background: '#ef4444', color: '#fff', fontWeight: 'bold' } });
    
    // Start Live Stream
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      sosStreamRef.current = stream;
      // Since video ref might not be mounted instantly, we set it in an effect or timeout, or bind it directly.
      // But we can just use the video element's autoPlay and set srcObject immediately if it's rendered, 
      // or we just set the stream state and attach it when the video mounts.
      setIsSosStreaming(true);
      setTimeout(() => {
        if (sosVideoRef.current) sosVideoRef.current.srcObject = stream;
      }, 100);
      toast.success('Live Video Evidence Recording Started.');
    } catch (err) {
      toast.error('Camera access denied. Video streaming unavailable.');
    }

    setTimeout(() => {
      toast.success('Emergency Alert Sent Successfully');
      toast.success('Emergency Contacts Notified');
      logActivity('SOS Alert', 'Sent');
    }, 1000);
  };
  const closeSOS = () => { setSosActive(false); setSosDetails(null); stopSosStream(); };
`;

// Replace old triggerSOS and closeSOS
const oldSOSBlock = `  const triggerSOS = () => {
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
  content = content.replace(oldSOSBlock, newTriggerSOS.trim());
}

const streamUI = `
      {/* LIVE SOS STREAM WIDGET */}
      {isSosStreaming && (
        <div className="fixed bottom-24 left-6 z-[60] bg-slate-900 border-2 border-red-500 rounded-2xl overflow-hidden shadow-2xl shadow-red-500/20 animate-in slide-in-from-bottom-4 w-40 sm:w-48 aspect-[3/4]">
          <video ref={sosVideoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
          <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-white"></span> Live
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
            <p className="text-white text-[10px] sm:text-xs font-bold text-center leading-tight flex flex-col gap-1">
              <Video className="w-4 h-4 mx-auto text-red-500" />
              Streaming to Guardians
            </p>
          </div>
        </div>
      )}
`;

if (!content.includes('LIVE SOS STREAM WIDGET')) {
  content = content.replace('{/* FAKE CALL UI */}', streamUI + '\n      {/* FAKE CALL UI */}');
}

fs.writeFileSync(file, content);
console.log('Stream script done');
