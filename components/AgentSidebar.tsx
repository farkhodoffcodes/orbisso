import React from 'react';
import { AgentType } from '../types';

interface AgentSidebarProps {
  selectedAgent: AgentType;
  onSelect: (agent: AgentType) => void;
}

const AgentSidebar: React.FC<AgentSidebarProps> = ({ selectedAgent, onSelect }) => {
  const agents = [
    { id: AgentType.STORYBOARDER, color: 'from-green-400/20 to-emerald-600/20', border: 'border-emerald-500/30' },
    { id: AgentType.OPTIMIZER, color: 'from-blue-400/20 to-cyan-600/20', border: 'border-blue-500/30' },
    { id: AgentType.VISUALIZER, color: 'from-gray-400/20 to-zinc-600/20', border: 'border-gray-500/30' },
    { id: AgentType.COPYWRITER, color: 'from-orange-400/20 to-amber-600/20', border: 'border-orange-500/30' },
  ];

  return (
    <div className="fixed left-6 bottom-8 z-50">
      <div className="glass-panel p-3 rounded-[32px] flex flex-col gap-4 shadow-2xl">
         <h3 className="text-[10px] uppercase tracking-wider text-gray-500 font-bold pl-2">AI Agent</h3>
         
         <div className="grid grid-cols-2 gap-2 w-56">
           {agents.map((agent) => (
             <button
               key={agent.id}
               onClick={() => onSelect(agent.id)}
               className={`
                 relative overflow-hidden h-16 rounded-2xl text-left p-3 transition-all duration-300 border
                 ${selectedAgent === agent.id 
                   ? `bg-gradient-to-br ${agent.color} ${agent.border} text-white shadow-[0_0_20px_rgba(0,0,0,0.3)]` 
                   : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-white'
                 }
               `}
             >
               <span className="relative z-10 text-xs font-medium block mt-auto">{agent.id}</span>
               {selectedAgent === agent.id && (
                 <div className="absolute inset-0 bg-white/5 blur-xl"></div>
               )}
             </button>
           ))}
         </div>
      </div>
    </div>
  );
};

export default AgentSidebar;