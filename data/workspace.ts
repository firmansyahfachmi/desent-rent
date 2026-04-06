import { Monitor, Lamp, Leaf, Coffee, Waves, Bike, Sofa, Wrench, type LucideIcon } from "lucide-react";

export type Desk = {
  id: string;
  name: string;
  price: number;
  description: string;
};

export type Chair = {
  id: string;
  name: string;
  price: number;
  description: string;
};

export type Accessory = {
  id: string;
  name: string;
  price: number;
  icon: LucideIcon; // Using React components
  category: "electronics" | "decor" | "comfort";
};

export type ExtraItem = {
  id: string;
  name: string;
  price: number;
  icon: LucideIcon;
  zone: "Coffee Station" | "Outdoor Gear" | "Relax Zone" | "Garage Space";
};

export const DESKS: Desk[] = [
  { id: "desk-wood", name: "Premium Oak Desk", price: 150, description: "Minimalist Scandinavian design wood." },
  { id: "desk-stand", name: "Ergo Standing Desk", price: 299, description: "Motorized height-adjustable." },
  { id: "desk-glass", name: "Tempered Glass Desk", price: 199, description: "Modern, sleek, and easy to clean." },
  { id: "desk-l-shape", name: "L-Shaped Corner Desk", price: 250, description: "Maximized surface area." },
  { id: "desk-compact", name: "Compact Floating Desk", price: 95, description: "Space-saving wall-mounted." },
];

export const CHAIRS: Chair[] = [
  { id: "chair-ergo", name: "Lumina Ergo Chair", price: 120, description: "Breathable mesh and lumbar support." },
  { id: "chair-lounge", name: "Executive Leather", price: 210, description: "Premium leather comfort." },
  { id: "chair-stool", name: "Active Balance Stool", price: 85, description: "Encourages core engagement." },
];

export const ACCESSORIES: Accessory[] = [
  { id: "acc-monitor", name: "4K Monitor", price: 50, icon: Monitor, category: "electronics" },
  { id: "acc-lamp", name: "Desk Lamp", price: 15, icon: Lamp, category: "decor" },
  { id: "acc-plant", name: "Potted Plant", price: 10, icon: Leaf, category: "decor" },
];

export const EXTRAS: ExtraItem[] = [
  { id: "ext-coffee", name: "Espresso Machine", price: 45, icon: Coffee, zone: "Coffee Station" },
  { id: "ext-surf", name: "Surfboard", price: 30, icon: Waves, zone: "Outdoor Gear" },
  { id: "ext-moto", name: "E-Bike", price: 199, icon: Bike, zone: "Outdoor Gear" },
  { id: "ext-bean", name: "Bean Bag", price: 25, icon: Sofa, zone: "Relax Zone" },
  { id: "ext-tools", name: "Tool Shelf", price: 80, icon: Wrench, zone: "Garage Space" },
];
