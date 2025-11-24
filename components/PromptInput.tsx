import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon, Video, Mic, ArrowUp, Plus, Zap } from 'lucide-react';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
  currentPrompt: string;
  setPrompt: (p: string) => void;
}

const PromptInput: React.FC<PromptInputProps> = ({ onGenerate, isGenerating, currentPrompt, setPrompt }) => {
  
  const handleSend = () => {
    if (currentPrompt.trim()) {
      onGenerate(currentPrompt);
    }
  };

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-3xl z-40 px-4">
      <div className="glass-input rounded-3xl p-2 flex flex-col gap-3 shadow-2xl animate-fade-in-up">
        
        {/* Top Section: Thumbnails or Context Indicators */}
        <div className="flex items-center gap-2 px-2 pt-2">
           <div className="w-12 h-12 rounded-lg bg-zinc-800 overflow-hidden border border-white/10 relative group cursor-pointer">
              <img src="https://picsum.photos/id/103/100/100" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" alt="shoe context" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] text-white font-bold">Edit</span>
              </div>
           </div>
           <div className="w-12 h-12 rounded-lg bg-zinc-800 overflow-hidden border border-white/10 flex items-center justify-center cursor-pointer hover:bg-zinc-700 transition-colors">
              <img src="https://picsum.photos/id/21/100/100" className="w-full h-full object-cover opacity-70" alt="shoe context 2" />
           </div>
           <button className="w-8 h-8 rounded-full bg-zinc-800/50 flex items-center justify-center hover:bg-zinc-700 text-white/50 hover:text-white transition-colors">
             <Plus size={14} />
           </button>
        </div>

        {/* Input Area */}
        <div className="relative">
            <textarea 
              className="w-full bg-transparent border-none text-white text-sm placeholder-gray-400 focus:ring-0 resize-none px-3 py-2 min-h-[60px] leading-relaxed" 
              placeholder="Describe what you want to change..."
              value={currentPrompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-between px-2 pb-1">
           <div className="flex items-center gap-2">
              <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                 <Plus size={16} />
              </button>
              <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-blue-400 hover:text-blue-300 transition-colors">
                 <Zap size={16} />
              </button>
              <div className="h-6 w-px bg-white/10 mx-1"></div>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-xs text-gray-300 hover:text-white transition-colors border border-transparent hover:border-white/10">
                 <ImageIcon size={14} />
                 <span>Image</span>
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-xs text-gray-300 hover:text-white transition-colors border border-transparent hover:border-white/10">
                 <Video size={14} />
                 <span>Video</span>
              </button>
           </div>

           <div className="flex items-center gap-2">
              <button className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                 <Mic size={18} />
              </button>
              <button 
                onClick={handleSend}
                disabled={isGenerating}
                className={`p-3 rounded-full ${isGenerating ? 'bg-zinc-700' : 'bg-white text-black hover:scale-105'} transition-all shadow-lg flex items-center justify-center`}
              >
                 {isGenerating ? (
                   <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                 ) : (
                   <ArrowUp size={18} strokeWidth={3} />
                 )}
              </button>
           </div>
        </div>

      </div>
      
      {/* Helper text below */}
      <div className="text-center mt-2">
         <p className="text-[10px] text-gray-500">AI can make mistakes. Please review generated content.</p>
      </div>
    </div>
  );
};

export default PromptInput;