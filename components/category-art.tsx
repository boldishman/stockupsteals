import type { ReactElement } from "react";

function LaundryArt() {
  return (
    <g>
      <ellipse cx="80" cy="138" rx="58" ry="8" fill="#dddcd8" />
      <path d="M34 62h92c4 0 8 4 8 9v46c0 16-22 28-54 28S26 133 26 117V71c0-5 4-9 8-9z" fill="#f7f7f4" />
      <path d="M34 86h92v16H34z" fill="#5bd12e" />
      <rect x="42" y="90" width="28" height="8" rx="2" fill="#fff" />
      <ellipse cx="80" cy="62" rx="46" ry="14" fill="#ffffff" />
      <ellipse cx="80" cy="62" rx="34" ry="9" fill="#e7e7e3" />
      <circle cx="62" cy="58" r="9" fill="#ff7a1a" />
      <circle cx="80" cy="54" r="9" fill="#3aa0ff" />
      <circle cx="96" cy="60" r="8" fill="#ffc400" />
      <circle cx="72" cy="68" r="7" fill="#5bd12e" />
      <circle cx="88" cy="70" r="6" fill="#fff" stroke="#e4e4e0" />
      <circle cx="48" cy="112" r="8" fill="#ff7a1a" />
      <circle cx="112" cy="114" r="7" fill="#3aa0ff" />
    </g>
  );
}

function Roll({ left, top, tall }: { left: number; top: number; tall: number }) {
  return (
    <g transform={`translate(${left} ${top})`}>
      <rect x="0" y="10" width="36" height={tall} rx="18" fill="#f7f7f4" />
      <ellipse cx="18" cy="10" rx="18" ry="7" fill="#ffffff" />
      <ellipse cx="18" cy={10 + tall} rx="18" ry="7" fill="#e3e3df" />
      <rect x="12" y="22" width="12" height={tall - 24} rx="6" fill="#e8d3b4" />
      <ellipse cx="18" cy={10 + tall / 2} rx="4" ry="7" fill="#c9a27a" />
    </g>
  );
}

function PaperArt() {
  return (
    <g>
      <ellipse cx="80" cy="140" rx="58" ry="8" fill="#dddcd8" />
      <Roll left={14} top={36} tall={78} />
      <Roll left={110} top={36} tall={78} />
      <g>
        <rect x="58" y="28" width="44" height="96" rx="22" fill="#ffffff" />
        <ellipse cx="80" cy="28" rx="22" ry="8" fill="#ffffff" />
        <ellipse cx="80" cy="124" rx="22" ry="8" fill="#e3e3df" />
        <rect x="70" y="42" width="20" height="64" rx="10" fill="#ead8bc" />
        <ellipse cx="80" cy="74" rx="6" ry="10" fill="#c9a27a" />
        <path d="M62 52h36M62 68h36M62 84h36M62 100h36" stroke="#ecece8" strokeWidth="2" />
        <rect x="60" y="88" width="40" height="12" rx="2" fill="#5bd12e" />
      </g>
    </g>
  );
}

function SoapArt() {
  return (
    <g>
      <ellipse cx="80" cy="142" rx="36" ry="7" fill="#dddcd8" />
      <rect x="58" y="48" width="44" height="86" rx="18" fill="#178a9c" />
      <rect x="66" y="62" width="28" height="58" rx="12" fill="#3ec4d4" />
      <path d="M72 78c6 10 12 10 18 0" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.55" />
      <rect x="70" y="36" width="20" height="16" rx="3" fill="#dededb" />
      <rect x="76" y="20" width="8" height="20" rx="3" fill="#c8c8c4" />
      <path d="M84 20c10-12 22-6 20 6" fill="none" stroke="#8e8e8a" strokeWidth="5" strokeLinecap="round" />
      <rect x="64" y="108" width="32" height="14" rx="3" fill="#0e6874" />
    </g>
  );
}

function ShampooArt() {
  return (
    <g>
      <ellipse cx="80" cy="142" rx="34" ry="7" fill="#dddcd8" />
      <path d="M58 52c0-10 10-18 22-18s22 8 22 18v68c0 14-10 24-22 24s-22-10-22-24z" fill="#f6f3ec" />
      <path d="M68 68h24v42c0 10-5 16-12 16s-12-6-12-16z" fill="#ffc400" />
      <path d="M74 80c5 8 10 8 14 0" fill="none" stroke="#fff" strokeWidth="3" opacity="0.55" />
      <rect x="68" y="36" width="24" height="18" rx="4" fill="#5bd12e" />
      <path d="M72 36h16l3-10H69z" fill="#3ea31d" />
      <rect x="66" y="116" width="28" height="10" rx="2" fill="#eceae4" />
    </g>
  );
}

function TowelArt() {
  return (
    <g>
      <ellipse cx="80" cy="140" rx="56" ry="8" fill="#dddcd8" />
      <rect x="36" y="104" width="88" height="22" rx="4" fill="#d5e6f6" />
      <rect x="36" y="104" width="14" height="22" fill="#5bd12e" />
      <rect x="40" y="78" width="80" height="22" rx="4" fill="#f7f7f4" />
      <rect x="40" y="78" width="14" height="22" fill="#1f4f86" />
      <rect x="44" y="52" width="72" height="22" rx="4" fill="#ffffff" />
      <rect x="44" y="52" width="14" height="22" fill="#ffc400" />
      <path d="M58 58h48M54 86h56M50 112h60" stroke="#e6e6e2" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function PotArt() {
  return (
    <g>
      <ellipse cx="80" cy="140" rx="54" ry="8" fill="#dddcd8" />
      <path d="M22 78h16v14c-10 2-16-2-16-7s0-7 0-7z" fill="#3f3f3d" />
      <path d="M122 78h16s0 2 0 7-6 9-16 7z" fill="#3f3f3d" />
      <path d="M42 70h76c8 0 14 6 14 16v26c0 16-18 28-52 28S28 128 28 112V86c0-10 6-16 14-16z" fill="#ececeb" />
      <path d="M42 70h76c8 0 14 6 14 16H28c0-10 6-16 14-16z" fill="#cfcfcd" />
      <ellipse cx="80" cy="70" rx="38" ry="12" fill="#f7f7f5" />
      <ellipse cx="80" cy="70" rx="24" ry="7" fill="#dededd" />
      <circle cx="80" cy="60" r="6" fill="#ffc400" />
      <path d="M52 98c10-12 18-12 28 0" fill="none" stroke="#fff" strokeWidth="5" opacity="0.75" />
    </g>
  );
}

function TagArt() {
  return (
    <g>
      <ellipse cx="80" cy="138" rx="48" ry="8" fill="#dddcd8" />
      <path d="M52 40h58c10 0 16 8 16 16v46c0 10-8 16-16 16H52c-10 0-22-8-22-20V58c0-12 8-18 22-18z" fill="#5bd12e" />
      <circle cx="46" cy="78" r="8" fill="#fff" />
      <circle cx="46" cy="78" r="3.5" fill="#161616" />
      <path d="M66 64h40M66 82h30M66 100h36" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

function DishArt() {
  return (
    <g>
      <ellipse cx="80" cy="140" rx="54" ry="8" fill="#dddcd8" />
      <ellipse cx="80" cy="96" rx="48" ry="16" fill="#d9dde2" />
      <ellipse cx="80" cy="90" rx="46" ry="18" fill="#f7f7f4" />
      <ellipse cx="80" cy="88" rx="28" ry="10" fill="#e7e7e3" />
      <circle cx="62" cy="62" r="10" fill="#3aa0ff" />
      <circle cx="80" cy="54" r="11" fill="#5bd12e" />
      <circle cx="98" cy="64" r="9" fill="#ffc400" />
      <rect x="74" y="28" width="12" height="18" rx="3" fill="#c8c8c4" />
    </g>
  );
}

function BatteryArt() {
  return (
    <g>
      <ellipse cx="80" cy="140" rx="40" ry="7" fill="#dddcd8" />
      <rect x="48" y="36" width="28" height="92" rx="8" fill="#1f4f86" />
      <rect x="54" y="24" width="16" height="16" rx="3" fill="#c8c8c4" />
      <rect x="54" y="70" width="16" height="46" rx="3" fill="#5bd12e" />
      <rect x="88" y="48" width="28" height="80" rx="8" fill="#ffc400" />
      <rect x="94" y="36" width="16" height="16" rx="3" fill="#c8c8c4" />
      <rect x="96" y="78" width="12" height="8" rx="2" fill="#161616" />
      <rect x="100" y="74" width="4" height="16" rx="1" fill="#161616" />
    </g>
  );
}

function PersonalCareArt() {
  return (
    <g>
      <ellipse cx="80" cy="140" rx="48" ry="8" fill="#dddcd8" />
      <rect x="46" y="78" width="68" height="36" rx="8" fill="#f7f7f4" />
      <rect x="46" y="78" width="68" height="12" fill="#5bd12e" />
      <path d="M58 78c8-28 14-40 22-40s14 12 22 40" fill="#ffffff" stroke="#e4e4e0" />
      <circle cx="80" cy="36" r="8" fill="#ffc400" />
      <rect x="76" y="44" width="8" height="34" rx="3" fill="#dededb" />
    </g>
  );
}

function LawnArt() {
  return (
    <g>
      <ellipse cx="80" cy="140" rx="54" ry="8" fill="#dddcd8" />
      <path d="M28 118h104v10c0 6-20 12-52 12s-52-6-52-12z" fill="#5bd12e" />
      <path d="M48 118c0-28 8-52 14-70 6 18 10 42 10 70" fill="#3ea31d" />
      <path d="M70 118c0-36 8-64 16-82 8 18 12 46 12 82" fill="#5bd12e" />
      <path d="M98 118c0-26 6-48 12-64 6 16 8 38 8 64" fill="#2f9a16" />
      <rect x="74" y="36" width="12" height="28" rx="3" fill="#c8c8c4" />
      <circle cx="80" cy="32" r="8" fill="#ffc400" />
    </g>
  );
}

function ElectronicsArt() {
  return (
    <g>
      <ellipse cx="80" cy="140" rx="50" ry="8" fill="#dddcd8" />
      <rect x="36" y="42" width="88" height="62" rx="8" fill="#161616" />
      <rect x="42" y="48" width="76" height="46" rx="4" fill="#1f4f86" />
      <circle cx="80" cy="71" r="10" fill="#5bd12e" />
      <rect x="68" y="104" width="24" height="8" rx="2" fill="#3f3f3d" />
      <rect x="58" y="112" width="44" height="6" rx="2" fill="#c8c8c4" />
    </g>
  );
}

function KitchenArt() {
  return (
    <g>
      <ellipse cx="80" cy="140" rx="52" ry="8" fill="#dddcd8" />
      <rect x="42" y="48" width="76" height="72" rx="12" fill="#ececeb" />
      <rect x="42" y="48" width="76" height="18" rx="8" fill="#3f3f3d" />
      <circle cx="58" cy="57" r="3" fill="#ffc400" />
      <rect x="52" y="78" width="56" height="28" rx="6" fill="#161616" />
      <path d="M64 88h32" stroke="#5bd12e" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function HairArt() {
  return (
    <g>
      <ellipse cx="80" cy="140" rx="40" ry="7" fill="#dddcd8" />
      <path d="M62 48c0-14 8-24 18-24s18 10 18 24v62c0 12-8 20-18 20s-18-8-18-20z" fill="#f6f3ec" />
      <path d="M70 70h20v36c0 8-4 14-10 14s-10-6-10-14z" fill="#3ea31d" />
      <rect x="70" y="34" width="20" height="16" rx="3" fill="#5bd12e" />
      <path d="M74 34h12l2-8h-16z" fill="#2f9a16" />
      <rect x="68" y="112" width="24" height="8" rx="2" fill="#eceae4" />
    </g>
  );
}

const arts: Record<string, () => ReactElement> = {
  laundry: LaundryArt,
  paper: PaperArt,
  soap: SoapArt,
  shampoo: ShampooArt,
  towels: TowelArt,
  cookware: PotArt,
  dish: DishArt,
  batteries: BatteryArt,
  personal_care: PersonalCareArt,
  lawn: LawnArt,
  electronics: ElectronicsArt,
  kitchen: KitchenArt,
  haircare: HairArt,
};

export function CategoryArt({ category }: { category: string }) {
  const Art = arts[category] ?? TagArt;
  return (
    <svg viewBox="0 0 160 160" className="h-[88%] w-[88%]" aria-hidden="true">
      <Art />
    </svg>
  );
}
