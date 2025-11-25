import { TrendingUp } from 'lucide-react';

export function Logo() {
  return (
    <a
      href="#home"
      className="flex items-center gap-2"
      aria-label="RateX 3D Home"
    >
      <TrendingUp className="h-7 w-7 text-primary" />
      <span className="text-2xl font-bold tracking-tight text-foreground">
        RateX 3D
      </span>
    </a>
  );
}
