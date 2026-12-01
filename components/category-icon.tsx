import {
  CookingPot,
  Layers,
  ShowerHead,
  SoapDispenserDroplet,
  Tag,
  TowelRack,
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
};

const labels: Record<string, string> = {
  laundry: "Laundry",
  paper: "Paper goods",
  soap: "Soap",
  shampoo: "Shampoo",
  towels: "Towels",
  cookware: "Cookware",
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
