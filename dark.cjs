const fs = require('fs');
const file = 'd:/SMART WOMEN AI SYSTEM/client/src/pages/Dashboard.jsx';
let content = fs.readFileSync(file, 'utf8');

// Colors replacement map for Dark Mode
const replacements = [
  // Backgrounds
  { search: /bg-\\[#f8fafc\\]/g, replace: 'bg-slate-950' },
  { search: /bg-slate-50(?!0)/g, replace: 'bg-slate-900' }, 
  { search: /bg-slate-100/g, replace: 'bg-slate-800' },
  { search: /bg-white\/60/g, replace: 'bg-slate-900/60' },
  { search: /bg-white\/70/g, replace: 'bg-slate-900/70' },
  { search: /bg-white\/80/g, replace: 'bg-slate-900/80' },
  { search: /bg-white\/90/g, replace: 'bg-slate-900/90' },
  { search: /bg-white\/95/g, replace: 'bg-slate-900/95' },
  { search: /bg-white(?!\/)/g, replace: 'bg-slate-900' }, 
  
  // Text colors
  { search: /text-slate-800/g, replace: 'text-white' },
  { search: /text-slate-700/g, replace: 'text-slate-200' },
  { search: /text-slate-600/g, replace: 'text-slate-300' },
  { search: /text-slate-500/g, replace: 'text-slate-400' },
  { search: /text-slate-400/g, replace: 'text-slate-500' },
  { search: /text-slate-300/g, replace: 'text-slate-400' },

  // Borders
  { search: /border-white\/80/g, replace: 'border-white/5' },
  { search: /border-white\/50/g, replace: 'border-white/5' },
  { search: /border-slate-100/g, replace: 'border-slate-800' },
  { search: /border-slate-200/g, replace: 'border-slate-800' },
  { search: /border-white(?!\/)/g, replace: 'border-slate-800' },

  // Shadows
  { search: /shadow-slate-200\/50/g, replace: 'shadow-none' },
  { search: /shadow-slate-200\/40/g, replace: 'shadow-none' },
  { search: /shadow-slate-200/g, replace: 'shadow-none' },
  { search: /shadow-sm/g, replace: 'shadow-none' },
  { search: /shadow-lg/g, replace: 'shadow-none' },
  { search: /shadow-xl/g, replace: 'shadow-none' },
  { search: /shadow-2xl/g, replace: 'shadow-2xl shadow-black/80' },

  // Accents & specific tweaks
  { search: /bg-blue-50(?!0)/g, replace: 'bg-blue-900/30' },
  { search: /bg-blue-100/g, replace: 'bg-blue-900/50' },
  { search: /bg-rose-50(?!0)/g, replace: 'bg-rose-900/30' },
  { search: /bg-rose-100/g, replace: 'bg-rose-900/50' },
  { search: /bg-amber-100/g, replace: 'bg-amber-900/40' },
  { search: /bg-emerald-50(?!0)/g, replace: 'bg-emerald-900/30' },
  { search: /text-blue-700/g, replace: 'text-blue-400' },
  { search: /text-rose-700/g, replace: 'text-rose-400' },
  
  // Specific fix for the top mesh background to make it darker
  { search: /bg-blue-300\/40/g, replace: 'bg-blue-600/10' },
  { search: /bg-rose-300\/40/g, replace: 'bg-rose-600/10' }
];

let newContent = content;
replacements.forEach(r => {
  newContent = newContent.replace(r.search, r.replace);
});

fs.writeFileSync(file, newContent);
console.log('Successfully converted Dashboard to an attractive Dark theme.');
