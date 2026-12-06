import {
  Baby,
  Bird,
  GraduationCap,
  Globe,
  HandHeart,
  HandHelping,
  Leaf,
  Megaphone,
  MessageCircleHeart,
  Scale,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { DepartmentId } from "@/data/leadership";

/** Icon per department (manual section 8). */
export const departmentIcons: Record<DepartmentId, LucideIcon> = {
  "peace-security": Bird,
  "human-rights": Scale,
  humanitarian: HandHelping,
  women: ShieldCheck,
  children: Baby,
  youth: Sparkles,
  education: GraduationCap,
  elderly: HandHeart,
  "drug-prevention": MessageCircleHeart,
  health: Stethoscope,
  livelihoods: Sprout,
  climate: Leaf,
  volunteer: Users,
  international: Globe,
  research: Megaphone,
};
