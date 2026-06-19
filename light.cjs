const fs = require('fs');
const file = 'd:/SMART WOMEN AI SYSTEM/client/src/pages/Dashboard.jsx';
let content = fs.readFileSync(file, 'utf8');

// Reverse Blue/Cyan back to Purple/Indigo
// But preserve native blues: "bg-blue-100", "text-blue-500", "text-blue-600", "border-blue-200"
content = content.replace(/blue/g, 'purple');
content = content.replace(/cyan/g, 'indigo');

// Now, fix the native blues that got purpled
content = content.replace(/bg-purple-100 text-purple-500/g, 'bg-blue-100 text-blue-500'); // Police/Tracking
content = content.replace(/border-purple-200 border-t-purple-500/g, 'border-blue-200 border-t-blue-500'); // Police loading
content = content.replace(/text-purple-600 flex items-center gap-1\.5/g, 'text-blue-600 flex items-center gap-1.5'); // Distance text

// Revert Backgrounds
content = content.replace(/bg-slate-950/g, 'bg-[#f8fafc]');
content = content.replace(/bg-slate-900\/60/g, 'bg-white/60');
content = content.replace(/bg-slate-900\/70/g, 'bg-white/70');
content = content.replace(/bg-slate-900\/80/g, 'bg-white/80');
content = content.replace(/bg-slate-900\/90/g, 'bg-white/90');
content = content.replace(/bg-slate-900\/95/g, 'bg-white/95');
content = content.replace(/bg-slate-900/g, 'bg-white'); // We fallback to white. It works for cards.
content = content.replace(/bg-slate-800/g, 'bg-slate-50'); // Mostly used for nested inputs/boxes now

// Revert Text
// Only revert slate texts, do not blindly revert white text!
content = content.replace(/text-slate-200/g, 'text-slate-700');
content = content.replace(/text-slate-300/g, 'text-slate-600');
content = content.replace(/text-slate-400/g, 'text-slate-500');
content = content.replace(/text-slate-500/g, 'text-slate-400');
content = content.replace(/text-white/g, 'text-slate-800');

// BUT WAIT: The buttons that were text-white originally (like SOS, Action buttons) will now be text-slate-800!
// We can fix primary buttons by targeting 'bg-purple-600 text-slate-800', 'bg-rose-500 text-slate-800', 'bg-emerald-500 text-slate-800' etc.
const coloredBgs = ['bg-purple-600', 'bg-rose-500', 'bg-rose-600', 'bg-emerald-500', 'bg-red-600', 'bg-slate-800', 'bg-slate-900', 'bg-gradient-to-r', 'bg-gradient-to-br', 'from-purple-500'];
coloredBgs.forEach(bg => {
    content = content.replace(new RegExp(bg + '(.*?)text-slate-800', 'g'), bg + '$1text-white');
});
// also 'text-slate-800 font-bold' inside active tab
content = content.replace(/bg-purple-600(.*?)(text-slate-800)/g, 'bg-purple-600$1text-white');

// Revert Borders
content = content.replace(/border-white\/5/g, 'border-white/50');
content = content.replace(/border-slate-800/g, 'border-slate-200');

// Shadows
content = content.replace(/shadow-none/g, 'shadow-sm'); 
content = content.replace(/shadow-2xl shadow-black\/80/g, 'shadow-2xl');

// Accents
content = content.replace(/bg-purple-900\/30/g, 'bg-purple-50');
content = content.replace(/bg-purple-900\/50/g, 'bg-purple-100');
content = content.replace(/bg-rose-900\/30/g, 'bg-rose-50');
content = content.replace(/bg-rose-900\/50/g, 'bg-rose-100');
content = content.replace(/bg-amber-900\/40/g, 'bg-amber-100');
content = content.replace(/bg-emerald-900\/30/g, 'bg-emerald-50');
content = content.replace(/text-purple-400/g, 'text-purple-700');
content = content.replace(/text-rose-400/g, 'text-rose-700');

// Top mesh background
content = content.replace(/bg-purple-600\/10/g, 'bg-purple-200/40');
content = content.replace(/bg-rose-600\/10/g, 'bg-rose-200/30');

// Fix specific text-white that got reverted incorrectly
content = content.replace(/text-slate-800 text-white/g, 'text-white'); // duplicate fix
content = content.replace(/<ShieldAlert className="w-5 h-5 text-slate-800"/g, '<ShieldAlert className="w-5 h-5 text-white"');
content = content.replace(/<ArrowRight className="w-5 h-5 text-slate-800"/g, '<ArrowRight className="w-5 h-5 text-white"');

fs.writeFileSync(file, content);
console.log('Successfully reverted Dashboard to the original Light Purple Glass theme.');
