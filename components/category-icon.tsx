import {
  Battery,
  CookingPot,
  Cpu,
  Layers,
  Microwave,
  ShowerHead,
  SprayCan,
  SoapDispenserDroplet,
  Sparkles,
  Sprout,
  Tag,
  TowelRack,
  Utensils,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  laundry: WashingMachine,
  paper: Layers,
  soap: SoapDispenserDroplet,
  shampoo: ShowerHead,
  towels: TowelRack,
  cookware: CookingPot,
  dish: Utensils,
  batteries: Battery,
  personal_care: Sparkles,
  lawn: Sprout,
  electronics: Cpu,
  kitchen: Microwave,
  haircare: SprayCan,
};

const labels: Record<string, string> = {
  laundry: "Laundry",
  paper: "Paper goods",
  soap: "Soap",
  shampoo: "Shampoo",
  towels: "Towels",
  cookware: "Cookware",
  dish: "Dish",
  batteries: "Batteries",
  personal_care: "Personal care",
  lawn: "Lawn",
  electronics: "Electronics",
  kitchen: "Kitchen",
  haircare: "Hair care",
};

export function categoryLabel(category: string): string {
  return labels[category] ?? category;
}

export function CategoryIcon({ category }: { category: string }) {
  const Icon = icons[category] ?? Tag;
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#5bd12e]/15 text-[#5bd12e]">
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}
