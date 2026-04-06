"use client";

import { useState } from "react";
import { DESKS, CHAIRS, ACCESSORIES, EXTRAS } from "@/data/workspace";
import { CheckoutSummary } from "./CheckoutSummary";
import { WorkspacePreview } from "./WorkspacePreview";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Check, Plus, X } from "lucide-react";

export function WorkspaceDesigner() {
  const [selectedDeskId, setSelectedDeskId] = useState<string | null>(null);
  const [selectedChairId, setSelectedChairId] = useState<string | null>(null);
  const [selectedAccessoriesIds, setSelectedAccessoriesIds] = useState<string[]>([]);
  const [selectedExtrasIds, setSelectedExtrasIds] = useState<string[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);

  const selectedDesk = DESKS.find((d) => d.id === selectedDeskId) || null;
  const selectedChair = CHAIRS.find((c) => c.id === selectedChairId) || null;
  const selectedAccessories = ACCESSORIES.filter((a) => selectedAccessoriesIds.includes(a.id));
  const selectedExtras = EXTRAS.filter((e) => selectedExtrasIds.includes(e.id));

  const toggleAccessory = (id: string) => {
    setSelectedAccessoriesIds((prev) =>
      prev.includes(id) ? prev.filter((accId) => accId !== id) : [...prev, id]
    );
  };

  const toggleExtra = (id: string) => {
    setSelectedExtrasIds((prev) =>
      prev.includes(id) ? prev.filter((extId) => extId !== id) : [...prev, id]
    );
  };

  const extraZones = ["Coffee Station", "Outdoor Gear", "Relax Zone", "Garage Space"];

  return (
    <div className="w-full flex flex-col items-center animate-fade-in relative pb-32">
      
      {/* Title */}
      <div className="text-center mb-10 z-20">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900 drop-shadow-sm">
          Design Your Workspace!
        </h1>
        <p className="mt-4 text-lg text-zinc-500 font-medium tracking-wide flex items-center justify-center gap-4">
          <span className="w-8 h-px bg-zinc-300"></span>
          Create Your Perfect Setup!
          <span className="w-8 h-px bg-zinc-300"></span>
        </p>
      </div>

      {/* Main Stage Area */}
      <div className="relative w-full max-w-6xl h-[600px] flex items-center justify-center mb-8 z-10">
        
        {/* The Curved Floor / Stage */}
        <div className="absolute bottom-0 w-full md:w-[120%] h-[300px] bg-white border border-zinc-200 rounded-[50%] shadow-[0px_20px_40px_-20px_rgba(0,0,0,0.1)] -z-10 translate-y-16" />

        {/* Floating Left Panel: Chairs & Desks */}
        <div className="absolute left-0 md:-left-8 top-10 w-72 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-zinc-200 p-4 z-30">
          <Tabs defaultValue="chairs" className="w-full">
            <TabsList className="w-full justify-start p-1 bg-zinc-100 rounded-lg mb-4">
              <TabsTrigger value="chairs" className="flex-1 rounded-md text-xs">Chairs</TabsTrigger>
              <TabsTrigger value="desks" className="flex-1 rounded-md text-xs">Desks</TabsTrigger>
            </TabsList>
            
            <TabsContent value="chairs" className="grid grid-cols-2 gap-3 min-h-[140px]">
              {CHAIRS.map((chair) => (
                <Card 
                  key={chair.id}
                  className={cn(
                    "p-3 cursor-pointer transition-all hover:border-zinc-400 hover:shadow-md flex flex-col items-center text-center justify-center gap-2",
                    selectedChairId === chair.id ? "border-zinc-900 bg-zinc-50 shadow-sm" : "border-zinc-200"
                  )}
                  onClick={() => setSelectedChairId(chair.id)}
                >
                  {selectedChairId === chair.id && <Check className="absolute top-2 right-2 w-3 h-3 text-zinc-900" />}
                  <div className="w-10 h-10 bg-zinc-200 mask-chair rounded-md opacity-50" />
                  <span className="text-[10px] font-semibold text-zinc-700 leading-tight">{chair.name}</span>
                </Card>
              ))}
            </TabsContent>
            
            <TabsContent value="desks" className="grid grid-cols-2 gap-3 min-h-[140px]">
              {DESKS.map((desk) => (
                <Card 
                  key={desk.id}
                  className={cn(
                    "p-3 cursor-pointer transition-all hover:border-zinc-400 hover:shadow-md flex flex-col items-center text-center justify-center gap-2",
                    selectedDeskId === desk.id ? "border-zinc-900 bg-zinc-50 shadow-sm" : "border-zinc-200"
                  )}
                  onClick={() => setSelectedDeskId(desk.id)}
                >
                  {selectedDeskId === desk.id && <Check className="absolute top-2 right-2 w-3 h-3 text-zinc-900" />}
                  <div className="w-12 h-6 border-t-4 border-l-4 border-r-4 border-zinc-300 rounded-sm opacity-60" />
                  <span className="text-[10px] font-semibold text-zinc-700 leading-tight">{desk.name}</span>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* Center: The Preview Stage */}
        <div className="relative w-[500px] h-[400px] z-20">
          <WorkspacePreview 
            selectedDesk={selectedDesk}
            selectedChair={selectedChair}
            selectedAccessories={selectedAccessories}
          />
        </div>

        {/* Floating Right Panel: Accessories */}
        <div className="absolute right-0 md:-right-8 top-16 w-64 grid grid-cols-1 gap-3 z-30">
          {ACCESSORIES.map((acc) => {
            const isSelected = selectedAccessoriesIds.includes(acc.id);
            const Icon = acc.icon;
            return (
              <Button
                key={acc.id}
                variant={isSelected ? "default" : "outline"}
                className={cn(
                  "h-auto py-3 px-4 justify-start gap-4 rounded-xl shadow-md transition-all border",
                  isSelected ? "bg-zinc-900 hover:bg-zinc-800" : "bg-white/90 backdrop-blur-md hover:bg-zinc-50 border-zinc-200"
                )}
                onClick={() => toggleAccessory(acc.id)}
              >
                <div className={cn("p-2 rounded-lg", isSelected ? "bg-white/20" : "bg-zinc-100")}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left flex-1">
                  <div className={cn("text-sm font-bold", isSelected ? "text-white" : "text-zinc-900")}>
                    {isSelected ? "Added" : "Add"} {acc.name}!
                  </div>
                </div>
                {!isSelected && <Plus className="w-4 h-4 text-zinc-400" />}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Ready to Rent Button */}
      <div className="relative z-30 flex flex-col items-center mt-8 mb-16">
        <div className="bg-white px-8 py-2 border-t border-l border-r border-zinc-200 rounded-t-2xl shadow-[0_-4px_10px_-2px_rgba(0,0,0,0.05)] text-zinc-500 font-semibold tracking-widest uppercase text-xs">
          {(!selectedDesk || !selectedChair) ? "Setup Incomplete" : "Ready to Rent?"}
        </div>
        <Button 
          size="lg" 
          disabled={!selectedDesk || !selectedChair}
          className={cn(
            "h-14 px-12 text-lg rounded-full font-bold shadow-xl border-2 transition-all duration-300",
            (!selectedDesk || !selectedChair) 
              ? "bg-zinc-200 text-zinc-400 border-zinc-300 shadow-none hover:scale-100" 
              : "border-zinc-900 shadow-zinc-200 hover:scale-105 bg-zinc-900 text-white"
          )}
          onClick={() => setShowCheckout(!showCheckout)}
        >
          {(!selectedDesk || !selectedChair) ? "Select Desk & Chair" : "Rent Your Setup!"}
        </Button>
      </div>

      {showCheckout && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowCheckout(false)}
        >
          <div 
            className="w-full max-w-xl bg-white p-2 rounded-3xl shadow-2xl border border-zinc-200 relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              variant="outline"
              size="icon"
              className="absolute -top-3 -right-3 rounded-full bg-white shadow-md border-zinc-200 z-50 text-zinc-500 hover:text-zinc-900 h-8 w-8 p-0! flex items-center justify-center"
              onClick={() => setShowCheckout(false)}
            >
              <X className="w-4 h-4" />
            </Button>
            <CheckoutSummary 
              selectedDesk={selectedDesk}
              selectedChair={selectedChair}
              selectedAccessories={selectedAccessories}
              selectedExtras={selectedExtras}
            />
          </div>
        </div>
      )}

      {/* Extras Grid (Zones) */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-6 px-4 z-20">
        {extraZones.map((zone) => {
          const zoneItems = EXTRAS.filter(e => e.zone === zone);
          return (
            <div key={zone} className="flex flex-col border border-zinc-200 rounded-2xl bg-white/50 backdrop-blur-sm overflow-hidden border-dashed">
              <div className="bg-white/80 py-3 text-center border-b border-zinc-200/50">
                <h3 className="font-bold text-zinc-800 text-sm">{zone}</h3>
              </div>
              <div className="p-4 grid grid-cols-1 gap-3 h-full">
                {zoneItems.map(item => {
                  const isSelected = selectedExtrasIds.includes(item.id);
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleExtra(item.id)}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-xl border text-left transition-all hover:shadow-md",
                        isSelected 
                          ? "bg-zinc-900 text-white border-zinc-900 shadow-md" 
                          : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
                      )}
                    >
                      <Icon className={cn("w-5 h-5", isSelected ? "text-zinc-300" : "text-zinc-400")} />
                      <span className="text-xs font-semibold flex-1 tracking-tight">
                        + Add {item.name}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

    </div>
  );
}
