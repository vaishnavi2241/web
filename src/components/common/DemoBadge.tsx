import { Info } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DemoBadge({
  label = 'Sample Demo',
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-[#D7B98E]/50 bg-[#F7F6F2]/95 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-[#142B35]',
        className
      )}
      title="Demonstration sample data for MVP preview"
    >
      <Info className="h-3 w-3 text-[#77968B]" />
      {label}
    </span>
  );
}
