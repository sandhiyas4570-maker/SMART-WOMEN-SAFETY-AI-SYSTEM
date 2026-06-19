const fs = require('fs');
const file = 'd:/SMART WOMEN AI SYSTEM/client/src/pages/Dashboard.jsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Add useSearchParams, ArrowLeft
content = content.replace("import { useNavigate } from 'react-router-dom';", "import { useNavigate, useSearchParams } from 'react-router-dom';");
content = content.replace("ArrowRight,", "ArrowRight,\n  ArrowLeft,");

// 2. Replace activeTab
content = content.replace("const [activeTab, setActiveTab] = useState('dashboard');", `const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'dashboard';
  const setActiveTab = (tab) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('tab', tab);
    setSearchParams(newParams);
  };

  const activeModal = searchParams.get('modal') || null;
  const openModal = (modalName) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('modal', modalName);
    setSearchParams(newParams);
  };
  const closeModal = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('modal');
      setSearchParams(newParams, { replace: true });
    }
  };

  const handleGoBack = () => {
    if (activeModal) {
      closeModal();
    } else if (activeTab !== 'dashboard') {
      if (window.history.length > 2) {
        navigate(-1);
      } else {
        setActiveTab('dashboard');
      }
    } else {
      // no previous screen
    }
  };`);

// 3. Replace Modal States
content = content.replace("const [isGuardianModalOpen, setIsGuardianModalOpen] = useState(false);", "const isGuardianModalOpen = activeModal === 'guardian';");
content = content.replace("const [isReportModalOpen, setIsReportModalOpen] = useState(false);", "const isReportModalOpen = activeModal === 'report';");
content = content.replace("const [isPoliceModalOpen, setIsPoliceModalOpen] = useState(false);", "const isPoliceModalOpen = activeModal === 'police';");
content = content.replace("const [isSafeRoutesModalOpen, setIsSafeRoutesModalOpen] = useState(false);", "const isSafeRoutesModalOpen = activeModal === 'safeRoutes';");
content = content.replace("const [isAudioModalOpen, setIsAudioModalOpen] = useState(false);", "const isAudioModalOpen = activeModal === 'audio';");

// 4. Replace setters
content = content.replace(/setIsGuardianModalOpen\(true\)/g, "openModal('guardian')");
content = content.replace(/setIsGuardianModalOpen\(false\)/g, "closeModal()");
content = content.replace(/setIsReportModalOpen\(true\)/g, "openModal('report')");
content = content.replace(/setIsReportModalOpen\(false\)/g, "closeModal()");
content = content.replace(/setIsPoliceModalOpen\(true\)/g, "openModal('police')");
content = content.replace(/setIsPoliceModalOpen\(false\)/g, "closeModal()");
content = content.replace(/setIsSafeRoutesModalOpen\(true\)/g, "openModal('safeRoutes')");
content = content.replace(/setIsSafeRoutesModalOpen\(false\)/g, "closeModal()");
content = content.replace(/setIsAudioModalOpen\(true\)/g, "openModal('audio')");
content = content.replace(/setIsAudioModalOpen\(false\)/g, "closeModal()");

// 5. Add Back Button to Main Header
content = content.replace(
  /<header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">\s*<div className="flex items-center gap-4">/g,
  `<header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              {(activeTab !== 'dashboard' || activeModal) && (
                <button onClick={handleGoBack} className="p-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl shadow-sm transition-all" title="Go Back">
                  <ArrowLeft className="w-6 h-6 text-slate-700" />
                </button>
              )}`
);

fs.writeFileSync(file, content);
console.log('done');
