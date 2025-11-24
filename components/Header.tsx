import React from 'react';
import { ChevronLeft, MoreHorizontal, RotateCcw, Download, Upload, Undo, Redo, ZoomIn, ZoomOut, HelpCircle, Clock, Command } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 px-4 flex items-center justify-between z-50 pointer-events-none text-sm text-gray-300">
      {/* Left - Logo & Back */}
      <div className="flex items-center gap-6 pointer-events-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-white to-gray-400 flex items-center justify-center">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
               <circle cx="12" cy="12" r="10" />
               <path d="M12 8l4 8H8z" />
             </svg>
          </div>
          <span className="font-semibold text-white tracking-wide">ORRISO</span>
        </div>
        <button className="flex items-center gap-2 hover:text-white transition-colors group">
          <div className="p-1.5 rounded-full bg-white/5 group-hover:bg-white/10 border border-white/10">
             <ChevronLeft size={16} />
          </div>
          <div className="flex flex-col items-start leading-tight">
            <span className="text-[10px] uppercase text-gray-500 font-bold">Back</span>
            <span className="text-xs">Homebase</span>
          </div>
        </button>
      </div>

      {/* Center - Toolbar */}
      <div className="hidden md:flex items-center gap-1 bg-zinc-800/80 backdrop-blur-md rounded-full p-1 border border-white/5 shadow-lg pointer-events-auto">
        <div className="px-4 py-1.5 flex flex-col items-center border-r border-white/10 cursor-pointer hover:bg-white/5 rounded-l-full transition-colors">
           <span className="text-[10px] text-gray-500">Project</span>
           <span className="text-xs text-white font-medium flex items-center gap-1">
             Vireel marketing <ChevronLeft className="rotate-270 w-3 h-3 -rotate-90" />
           </span>
        </div>
        <button className="px-4 py-1.5 flex items-center gap-2 hover:bg-white/5 rounded-md transition-colors">
          <span className="text-xs text-gray-300">Create Framework</span>
          <span className="text-[10px] opacity-50">+</span>
        </button>
        <button className="px-4 py-1.5 flex items-center gap-2 hover:bg-white/5 rounded-md transition-colors">
           <span className="text-xs text-gray-300">Insert Generation</span>
           <ChevronLeft className="w-3 h-3 -rotate-90 opacity-50" />
        </button>
        <button className="px-4 py-1.5 flex items-center gap-2 hover:bg-white/5 rounded-md transition-colors">
           <span className="text-xs text-gray-300">Templates Vireel banner</span>
           <ChevronLeft className="w-3 h-3 -rotate-90 opacity-50" />
        </button>
        <div className="p-2 hover:bg-white/5 rounded-full cursor-pointer">
            <RotateCcw size={14} />
        </div>
      </div>

      {/* Right - Actions */}
      <div className="flex flex-col items-end gap-2 pointer-events-auto">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700 text-white text-xs font-medium hover:bg-zinc-800 transition-colors">
             <Upload size={14} /> Load <ChevronLeft className="w-3 h-3 -rotate-90" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-bold hover:bg-gray-200 transition-colors">
             <Download size={14} /> Save
          </button>
          <button className="p-2 text-gray-400 hover:text-white">
            <MoreHorizontal size={20} />
          </button>
        </div>
        
        {/* Sub-toolbar (Zoom etc) */}
        <div className="flex items-center gap-4 text-gray-500 text-xs">
           <div className="flex items-center gap-2 bg-zinc-900/50 p-1.5 rounded-full border border-white/5 backdrop-blur-sm">
              <button className="hover:text-white"><Undo size={14} /></button>
              <button className="hover:text-white"><Redo size={14} /></button>
              <div className="w-px h-3 bg-gray-700 mx-1"></div>
              <span className="text-white font-mono">14%</span>
           </div>
           <div className="flex items-center gap-3 px-2">
              <div className="w-px h-3 bg-gray-700"></div>
              <Clock size={14} className="hover:text-white cursor-pointer" />
              <HelpCircle size={14} className="hover:text-white cursor-pointer" />
           </div>
        </div>
      </div>
    </header>
  );
};

export default Header;