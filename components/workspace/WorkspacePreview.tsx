"use client";

import { Desk, Chair, Accessory } from "@/data/workspace";
import { cn } from "@/lib/utils";

type WorkspacePreviewProps = {
  selectedDesk: Desk | null;
  selectedChair: Chair | null;
  selectedAccessories: Accessory[];
};

export function WorkspacePreview({
  selectedDesk,
  selectedChair,
  selectedAccessories,
}: WorkspacePreviewProps) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-end pb-8 group">
      
      {/* Background shadow glow */}
      <div className="absolute inset-0 bg-blue-500/5 blur-[100px] rounded-full -z-10 opacity-50" />

      {/* Accessories Layer */}
      <div className="absolute bottom-[180px] flex items-end justify-center w-full gap-4 px-20 z-10 transition-all duration-500">
        {selectedAccessories.map((acc, index) => {
          const Icon = acc.icon;
          // Dynamically position them above the desk height
          const offsets = ["-translate-x-32", "translate-x-32", "-translate-x-12", "translate-x-12"];
          const posClass = offsets[index % offsets.length];
          return (
            <div 
              key={acc.id} 
              className={cn("absolute bottom-0 text-zinc-800 drop-shadow-md", posClass)}
            >
              <Icon size={40} strokeWidth={1.5} />
            </div>
          );
        })}
      </div>

      {/* Desk Layer */}
      {selectedDesk ? (
        <div className="relative w-[240px] sm:w-[300px] h-6 bg-white border-t border-l border-r border-zinc-200 rounded-t-sm shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.1)] z-10 flex justify-between px-8">
          {/* Desk shadow on floor */}
          <div className="absolute -bottom-16 left-1/2 w-[110%] h-12 bg-black/5 -translate-x-1/2 blur-lg rounded-full -z-10" />
          
          {/* Desk Legs */}
          <div className="w-3 h-[140px] bg-zinc-300 translate-y-6 rounded-b-sm border-r border-zinc-400" />
          <div className="w-3 h-[140px] bg-zinc-300 translate-y-6 rounded-b-sm border-l border-zinc-400" />
          
          {/* Badge */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-900 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-md z-30 whitespace-nowrap">
            {selectedDesk.name}
          </div>
        </div>
      ) : (
        <div className="w-[240px] sm:w-[300px] h-6 bg-white/20 rounded-lg border-2 border-dashed border-zinc-300 z-10 mx-auto flex flex-col items-center justify-center text-zinc-400 opacity-50 relative">
          <div className="absolute -bottom-8 text-xs font-medium">Place a Desk</div>
        </div>
      )}

      {/* Chair Layer */}
      {selectedChair ? (
        <div className="absolute bottom-4 right-0 md:right-4 z-20 flex flex-col items-center">
          {/* Badge */}
          <div className="absolute top-1/2 -right-4 translate-x-full -translate-y-1/2 bg-zinc-900 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-md z-30 whitespace-nowrap">
            {selectedChair.name}
          </div>
          {/* Chair Shadow */}
          <div className="absolute -bottom-4 left-1/2 w-16 h-4 bg-black/10 -translate-x-1/2 blur-md rounded-full -z-10" />
          
          {/* Chair Body */}
          <div className="w-14 h-[90px] bg-zinc-800 rounded-t-xl opacity-95 shadow-2xl border border-zinc-700 relative overflow-hidden">
            <div className="absolute top-2 left-2 right-2 h-1/2 border-2 border-zinc-700 rounded-lg opacity-40" />
          </div>
          <div className="w-20 h-5 bg-zinc-900 rounded-md shadow-xl -mt-2 z-10 relative">
            <div className="absolute top-0 right-0 w-2 h-full bg-white/10" />
          </div>
          <div className="w-2 h-12 bg-zinc-400 mt-1" />
          <div className="w-16 h-2 bg-zinc-900 rounded-full mt-1 relative flex justify-between px-1">
             {/* Wheels */}
             <div className="w-2 h-2 rounded-full bg-zinc-700 translate-y-1" />
             <div className="w-2 h-2 rounded-full bg-zinc-700 translate-y-1" />
          </div>
        </div>
      ) : (
        <div className="absolute bottom-10 right-0 md:right-4 z-20 w-16 h-24 border-2 border-dashed border-zinc-300 rounded-xl flex items-center justify-center text-zinc-400 opacity-50 bg-white/30 backdrop-blur-sm">
           <span className="text-[10px] uppercase font-bold tracking-widest text-center mt-20">Chair</span>
        </div>
      )}

    </div>
  );
}
