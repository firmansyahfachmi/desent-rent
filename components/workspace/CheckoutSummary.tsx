"use client";

import { Desk, Chair, Accessory, ExtraItem } from "@/data/workspace";

type CheckoutSummaryProps = {
  selectedDesk: Desk | null;
  selectedChair: Chair | null;
  selectedAccessories: Accessory[];
  selectedExtras?: ExtraItem[];
};

export function CheckoutSummary({
  selectedDesk,
  selectedChair,
  selectedAccessories,
  selectedExtras = [],
}: CheckoutSummaryProps) {
  const totalCost = 
    (selectedDesk?.price || 0) + 
    (selectedChair?.price || 0) + 
    selectedAccessories.reduce((acc, curr) => acc + curr.price, 0) +
    selectedExtras.reduce((acc, curr) => acc + curr.price, 0);

  const isReady = selectedDesk && selectedChair;

  return (
    <div className="p-8 bg-white/80 backdrop-blur-sm rounded-3xl text-zinc-900 flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-bold tracking-tight mb-6">Order Summary</h3>
        <div className="space-y-4 text-sm font-medium">
          <div className="flex justify-between items-center border-b border-zinc-100/80 pb-3">
            <span className="text-zinc-500">Desk</span>
            <span className="text-right">
              {selectedDesk ? selectedDesk.name : "None selected"}
              {selectedDesk && <span className="block text-xs font-normal text-zinc-400">+${selectedDesk.price}/mo</span>}
            </span>
          </div>
          <div className="flex justify-between items-center border-b border-zinc-100/80 pb-3">
            <span className="text-zinc-500">Chair</span>
            <span className="text-right">
              {selectedChair ? selectedChair.name : "None selected"}
              {selectedChair && <span className="block text-xs font-normal text-zinc-400">+${selectedChair.price}/mo</span>}
            </span>
          </div>
          {selectedAccessories.length > 0 && (
            <div className="flex justify-between items-start border-b border-zinc-100/80 pb-3">
              <span className="text-zinc-500">Accessories</span>
              <div className="text-right flex flex-col gap-1 items-end">
                {selectedAccessories.map((acc) => (
                  <span key={acc.id} className="flex items-center gap-2">
                    {acc.name} <span className="text-xs font-normal text-zinc-400">+${acc.price}/mo</span>
                  </span>
                ))}
              </div>
            </div>
          )}
          {selectedExtras.length > 0 && (
            <div className="flex justify-between items-start border-b border-zinc-100/80 pb-3">
              <span className="text-zinc-500">Zone Extras</span>
              <div className="text-right flex flex-col gap-1 items-end">
                {selectedExtras.map((ext) => (
                  <span key={ext.id} className="flex items-center gap-2">
                    {ext.name} <span className="text-xs font-normal text-zinc-400">+${ext.price}/mo</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-8">
        <div className="flex justify-between items-end mb-6 bg-zinc-50 p-4 rounded-xl border border-zinc-100">
          <span className="text-zinc-600 font-semibold uppercase tracking-wider text-xs">Estimated monthly</span>
          <span className="text-4xl font-extrabold tracking-tighter text-zinc-900">${totalCost}</span>
        </div>
        {!isReady && (
          <p className="text-center text-xs text-red-500 font-semibold mt-2">
            * Please select a Desk and Chair first.
          </p>
        )}
      </div>
    </div>
  );
}
