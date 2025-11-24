import React, { useState, useEffect } from 'react';
import { Type, PenTool, Grid, MoreHorizontal, Bold, Underline, Italic } from 'lucide-react';

interface MainCanvasProps {
  generatedImage: string | null;
  generatedText: string | null;
}

const MainCanvas: React.FC<MainCanvasProps> = ({ generatedImage, generatedText }) => {
  const [selectedText, setSelectedText] = useState(false);
  
  const bgImage = generatedImage || "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?q=80&w=2074&auto=format&fit=crop";

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      
      {/* Floating Background Cards (Left/Right Context) */}
      <div className="absolute left-20 top-1/2 -translate-y-1/2 flex flex-col gap-4 opacity-40 scale-90 pointer-events-auto transition-all hover:opacity-80 hover:scale-95 duration-500">
         <div className="w-48 h-32 rounded-xl bg-zinc-800 border border-white/10 overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="red shoe" />
         </div>
         <div className="w-48 h-48 rounded-xl bg-[#4a7c2a] border border-white/10 flex items-center justify-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <span className="font-bold text-5xl text-white/20 italic">S</span>
         </div>
         <button className="px-4 py-2 rounded-full bg-zinc-800 border border-white/10 text-xs text-gray-300 flex items-center gap-2 w-fit hover:bg-zinc-700">
           Add image <span className="text-[10px] text-gray-500">↗</span>
         </button>
      </div>

      <div className="absolute right-20 top-1/2 -translate-y-1/2 flex flex-col gap-4 opacity-40 scale-90 pointer-events-auto transition-all hover:opacity-80 hover:scale-95 duration-500">
         <div className="w-48 h-32 rounded-xl bg-zinc-800 border border-white/10 overflow-hidden shadow-2xl">
             <img src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1964&auto=format&fit=crop" className="w-full h-full object-cover" alt="runner" />
         </div>
         <div className="w-48 h-48 rounded-xl bg-zinc-800 border border-white/10 flex items-center justify-center shadow-2xl">
             <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/50">+</div>
         </div>
      </div>

      {/* Main Center Stage */}
      <div className="relative z-10 pointer-events-auto group perspective-1000">
        
        {/* Floating Tools above Main Card */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
           {/* Top isolated tool */}
           <div className="flex items-center gap-2 bg-zinc-800/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 shadow-xl mb-2">
              <Type size={14} className="text-white" />
              <span className="text-xs text-white font-medium">Typography</span>
              <span className="text-[10px] text-gray-500 bg-white/10 px-1 rounded">T</span>
           </div>

           {/* Row of tools */}
           <div className="flex items-center gap-1 bg-zinc-900/80 backdrop-blur-md p-1 rounded-full border border-white/10 shadow-2xl">
              <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-white/10 rounded-full transition-colors">
                 <div className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-400 to-blue-500"></div>
                 <span className="text-xs text-gray-300">Color</span>
                 <span className="text-[10px] text-gray-600 ml-1">C</span>
              </button>
              <div className="w-px h-4 bg-white/10 mx-1"></div>
              <button className="p-2 hover:bg-white/10 rounded-full text-gray-300 hover:text-white transition-colors">
                 <Grid size={14} />
              </button>
              <div className="w-px h-4 bg-white/10 mx-1"></div>
              <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-white/10 rounded-full transition-colors">
                 <PenTool size={14} className="text-gray-300" />
                 <span className="text-xs text-gray-300">Pen Tool</span>
                 <span className="text-[10px] text-gray-600 ml-1">P</span>
              </button>
           </div>
        </div>

        {/* The Card Itself */}
        <div className="w-[700px] h-[400px] rounded-3xl overflow-hidden relative shadow-2xl border border-white/10 bg-black group">
           <img 
             src={bgImage} 
             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
             alt="Main design" 
           />
           
           {/* Overlay Text */}
           <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
              <div className="absolute top-6 left-6 flex items-center gap-2">
                 <span className="text-[10px] tracking-widest uppercase text-white/70">Vireel</span>
              </div>
              <div className="absolute top-6 right-6">
                  <span className="text-[10px] tracking-widest uppercase text-white/70">Vireel</span>
              </div>

              <div className="mt-auto mb-auto">
                 <p className="text-xs uppercase tracking-[0.2em] text-gray-300 mb-4">AI AGENT APP</p>
                 <h1 className="text-4xl md:text-5xl text-white font-serif leading-tight drop-shadow-lg cursor-text select-none" onClick={() => setSelectedText(!selectedText)}>
                   {generatedText || (
                     <>
                       Engineered Comfort,<br />
                       Maximum <span className={`relative inline-block transition-all duration-300 ${selectedText ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white px-1' : ''}`}>
                         Running
                         {selectedText && (
                            <div className="absolute -inset-1 bg-blue-500/20 border border-blue-400/30 rounded flex items-center justify-center pointer-events-none">
                               {/* Selection Highlight Box */}
                            </div>
                         )}
                       </span> Speed
                     </>
                   )}
                 </h1>
              </div>
           </div>

           {/* Context Menu on Text Selection (Mocked for 'Running') */}
           {selectedText && !generatedText && (
              <div className="absolute top-1/2 left-1/2 translate-x-8 translate-y-8 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-xl p-1.5 shadow-2xl flex items-center gap-1 z-30 animate-in fade-in zoom-in duration-200">
                 <button className="w-8 h-8 flex items-center justify-center bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                 </button>
                 <div className="h-6 w-px bg-white/10 mx-1"></div>
                 <div className="flex items-center gap-2 px-2 cursor-pointer hover:bg-white/5 rounded-md py-1">
                    <span className="text-xs text-white font-medium">Alex Brush</span>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="gray" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                 </div>
                 <div className="flex items-center gap-2 px-2 cursor-pointer hover:bg-white/5 rounded-md py-1">
                    <span className="text-xs text-gray-400">16px</span>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="gray" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                 </div>
                 <div className="flex items-center gap-2 px-2 cursor-pointer hover:bg-white/5 rounded-md py-1">
                    <div className="w-3 h-3 rounded-full bg-white border border-gray-500"></div>
                    <span className="text-xs text-gray-400 font-mono uppercase">#FFFFFF</span>
                 </div>
                 <div className="h-6 w-px bg-white/10 mx-1"></div>
                 <button className="p-1.5 hover:text-white text-gray-400 transition-colors"><Bold size={12}/></button>
                 <button className="p-1.5 hover:text-white text-gray-400 transition-colors"><Underline size={12}/></button>
                 <button className="p-1.5 hover:text-white text-gray-400 transition-colors"><Italic size={12}/></button>
              </div>
           )}
        </div>

        {/* Card Glow Effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-br from-white/20 to-transparent rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity -z-10"></div>
      </div>
    </div>
  );
};

export default MainCanvas;