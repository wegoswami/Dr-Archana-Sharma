import {
  Activity,
  AlignCenter,
  Crown,
  Droplets,
  HeartPulse,
  Layers,
  ShieldCheck,
  Smile,
  Stethoscope,
  Sun,
} from 'lucide-react';

interface TreatmentIconProps {
  iconKey: string;
  className?: string;
}

export function TreatmentIcon({ iconKey, className = 'h-5 w-5' }: TreatmentIconProps) {
  switch (iconKey) {
    case 'Stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'Sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'Droplets':
      return <Droplets className={className} aria-hidden="true" />;
    case 'AlignCenter':
      return <AlignCenter className={className} aria-hidden="true" />;
    case 'Crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'Activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'Smile':
      return <Smile className={className} aria-hidden="true" />;
    case 'HeartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    default:
      return <Stethoscope className={className} aria-hidden="true" />;
  }
}
