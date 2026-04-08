import { Clock } from 'lucide-react';
import type { FestivalTiming } from '@/types/festival';

interface FestivalTimingsProps {
  timings: FestivalTiming;
}

export function FestivalTimings({ timings }: FestivalTimingsProps) {
  const items = [
    { label: 'Puja Time', value: timings.pujaTimeEn || timings.pujaTime },
    { label: 'Muhurat', value: timings.muhuratEn || timings.muhurat },
    { label: 'Duration', value: timings.durationEn || timings.duration },
  ].filter(item => item.value);

  if (items.length === 0) {
    return <p className="text-sm text-gray-500">Timing information not available for this festival.</p>;
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl">
          <Clock className="w-5 h-5 text-orange-500" />
          <div>
            <p className="text-xs text-gray-400">{item.label}</p>
            <p className="text-sm font-medium text-gray-800">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
