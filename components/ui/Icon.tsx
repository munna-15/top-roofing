import type { ComponentType } from "react";
import {
  Home,
  Wrench,
  CloudLightning,
  Building2,
  Droplets,
  ShieldCheck,
  Check,
  Phone,
  Star,
  Clock,
  Hammer,
  FileText,
  Search,
  MapPin,
  Mail,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Plus,
  Award,
  Users,
  BadgeCheck,
  BadgeDollarSign,
  CalendarCheck,
  Camera,
  Sparkles,
  ArrowUpRight,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/config";

const map: Record<IconName, ComponentType<LucideProps>> = {
  home: Home,
  wrench: Wrench,
  "cloud-lightning": CloudLightning,
  building: Building2,
  droplets: Droplets,
  shield: ShieldCheck,
  check: Check,
  phone: Phone,
  star: Star,
  clock: Clock,
  hammer: Hammer,
  "file-text": FileText,
  search: Search,
  "map-pin": MapPin,
  mail: Mail,
  menu: Menu,
  x: X,
  "chevron-down": ChevronDown,
  "arrow-right": ArrowRight,
  plus: Plus,
  award: Award,
  users: Users,
  "badge-check": BadgeCheck,
  dollar: BadgeDollarSign,
  calendar: CalendarCheck,
  camera: Camera,
  sparkles: Sparkles,
  "arrow-up-right": ArrowUpRight,
};

export default function Icon({
  name,
  className = "h-5 w-5",
  ...rest
}: { name: IconName } & LucideProps) {
  const C = map[name];

  return <C className={className} aria-hidden="true" {...rest} />;
}
