import React from 'react';
import { FileText, Image } from 'lucide-react';

const FilesSidebar: React.FC = () => {
  return (
    <div className="fixed right-6 bottom-8 z-50 hidden xl:block">
      <div className="glass-panel p-3 rounded-[32px] flex flex-col gap-4 shadow-2xl w-64">
         <div className="flex items-center justify-between pl-2 pr-1">
            <h3 className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Files Vireel</h3>
         </div>
         
         <div className="flex gap-2">
            <div className="flex-1 h-24 bg-white/5 rounded-2xl p-3 border border-white/5 flex flex-col justify-between hover:bg-white/10 transition-colors cursor-pointer group">
               <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-400 group-hover:text-white group-hover:scale-110 transition-all">
                  <FileText size={14} />
               </div>
               <div>
                  <span className="block text-xs font-medium text-gray-200">Documents</span>
                  <span className="text-[10px] text-gray-500">3 files</span>
               </div>
            </div>

            <div className="flex-1 h-24 bg-white/5 rounded-2xl p-1 border border-white/5 relative overflow-hidden group cursor-pointer">
               <img src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=100&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity" alt="recent" />
               <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                  <span className="block text-xs font-medium text-white">Recent</span>
                  <span className="text-[10px] text-gray-300">6 files</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default FilesSidebar;