// src/components/ValueCard.tsx
import type { LucideIcon } from "lucide-react";

const colorMap = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  success: "bg-emerald-50 text-emerald-600",
  destructive: "bg-red-50 text-red-500",
};

type Variant = keyof typeof colorMap;

interface ValueCardProps {
  title: string;
  value: string | number;
  note?: string;
  icon: LucideIcon;
  color: Variant;
}

export default function ValueCard({
  title,
  value,
  note,
  icon: Icon,
  color = "primary",
}: ValueCardProps) {
  return (
    <div className="flex bg-white items-center rounded-xl border border-gray-300 justify-between p-5 hover:shadow-md transition-shadow duration-300">
      <div className="flex flex-col">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          {title}
        </span>
        <p className="text-2xl font-bold mt-1.5">{value}</p>
        {note && <p className="text-xs text-gray-500 mt-1">{note}</p>}
      </div>
      <div
        className={`w-15 h-15 rounded-lg flex items-center justify-center ${colorMap[color]}`}
      >
        <Icon className="w-8 h-8" />
      </div>
    </div>
  );
}
