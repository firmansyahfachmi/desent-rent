"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export function Tabs({ defaultValue, onValueChange, children, className }: { 
  defaultValue: string;
  onValueChange?: (v: string) => void;
  children: React.ReactNode;
  className?: string;
}) {
  const [value, setValue] = React.useState(defaultValue);
  
  const handleValueChange = (newValue: string) => {
    setValue(newValue);
    if (onValueChange) onValueChange(newValue);
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;
        return React.cloneElement(child as React.ReactElement, {
          // @ts-expect-error adding props to cloned element
          selectedValue: value,
          onValueChange: handleValueChange,
        })
      })}
    </div>
  )
}

export type TabsListProps = {
  children: React.ReactNode;
  className?: string;
  selectedValue?: string;
  onValueChange?: (v: string) => void;
};

export function TabsList({ children, className, selectedValue, onValueChange }: TabsListProps) {
  return (
    <div className={cn("inline-flex h-10 items-center justify-center rounded-lg bg-zinc-100 p-1 text-zinc-500", className)}>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;
        return React.cloneElement(child as React.ReactElement, {
          // @ts-expect-error adding props to cloned element
          selectedValue,
          onValueChange,
        })
      })}
    </div>
  )
}

export type TabsTriggerProps = {
  value: string;
  selectedValue?: string;
  onValueChange?: (v: string) => void;
  children: React.ReactNode;
  className?: string;
};

export function TabsTrigger({ value, selectedValue, onValueChange, children, className }: TabsTriggerProps) {
  const isSelected = selectedValue === value;
  return (
    <button
      type="button"
      onClick={() => onValueChange && onValueChange(value)}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2",
        isSelected ? "bg-white text-zinc-950 shadow-sm" : "hover:text-zinc-900",
        className
      )}
    >
      {children}
    </button>
  )
}

export type TabsContentProps = {
  value: string;
  selectedValue?: string;
  children: React.ReactNode;
  className?: string;
};

export function TabsContent({ value, selectedValue, children, className }: TabsContentProps) {
  if (value !== selectedValue) return null;
  return (
    <div className={cn("mt-2 ring-offset-white focus-visible:outline-none", className)}>
      {children}
    </div>
  )
}
