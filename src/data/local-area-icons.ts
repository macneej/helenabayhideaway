import type { LucideIcon } from "lucide-react";
import {
  Bird,
  Droplets,
  Footprints,
  Home,
  Leaf,
  Pizza,
  Ship,
  Sprout,
  Trees,
  Waves,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { KiwiIcon } from "@/components/kiwi-icon";

type IconComponent = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

export const ON_PROPERTY_ICONS: Record<string, LucideIcon> = {
  "Stream & Swimming Holes": Waves,
  "Tree Swing": Trees,
  "Lake & Kayak": Ship,
  "8-Year-Old Food Forest": Sprout,
  "Wood-Fired Pizza Oven": Pizza,
  "Our Tiny House": Home,
  "Spring Water": Droplets,
};

export const ACTIVITY_ICONS: Record<string, IconComponent> = {
  "Woodfire pizza cooking": Pizza,
  "Food forest forage": Sprout,
  "Private lake stroll": Footprints,
  Kayaking: Ship,
  Swimming: Waves,
  Walking: Footprints,
  "Nature viewing": Trees,
  "Bird watching": Bird,
  "Listen to Kiwis": KiwiIcon,
};

export const HIGHLIGHT_ICONS: Record<string, LucideIcon> = {
  Beaches: Waves,
  Nature: Leaf,
  "Towns & Shops": Home,
};
