import { FlaskConical } from 'lucide-react';

export function DemoBanner({ label = 'Demonstration preview' }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-medium text-amber-800">
      <FlaskConical className="h-3.5 w-3.5 shrink-0" />
      <span>{label} — sample data, not live accounts</span>
    </div>
  );
}
