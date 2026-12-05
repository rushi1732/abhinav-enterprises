import {
  Building2,
  Landmark,
  Factory,
  Route,
  Construction,
  Compass,
  DraftingCompass,
  Network,
  Hammer,
  ShieldCheck,
  Layers,
  HardHat,
} from 'lucide-react';

const iconMap = {
  Building2,
  Landmark,
  Factory,
  Route,
  Construction,
  Compass,
  DraftingCompass,
  Network,
  Hammer,
  ShieldCheck,
  Layers,
  HardHat,
};

export function ServiceIcon({ name, className = 'w-5 h-5' }) {
  const IconComponent = iconMap[name] || Building2;
  return <IconComponent className={className} aria-hidden="true" />;
}
