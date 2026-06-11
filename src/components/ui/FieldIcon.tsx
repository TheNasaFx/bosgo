import {
  Atom,
  Building2,
  Cog,
  Cpu,
  GraduationCap,
  Palette,
  Plane,
  Scale,
  Sprout,
  Stethoscope,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Cpu,
  Cog,
  Stethoscope,
  GraduationCap,
  TrendingUp,
  Scale,
  Sprout,
  Building2,
  Palette,
  Users,
  Atom,
  Plane,
};

export function FieldIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Cpu;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
