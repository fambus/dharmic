'use client';
import { formatGregorianDate } from '@/lib/date-utils';

interface DateDisplayProps {
  hinduDate?: string;
}

export function DateDisplay({ hinduDate }: DateDisplayProps) {
  const today = new Date();

  return (
    <div className="text-center py-3">
      <p className="text-lg font-semibold text-gray-800">{formatGregorianDate(today)}</p>
      {hinduDate && (
        <p className="text-sm text-orange-600 font-hindi mt-0.5">{hinduDate}</p>
      )}
      <div className="divider-ornament mt-2 px-8">
        <span className="text-orange-400 text-xs">{'\u2726'}</span>
      </div>
    </div>
  );
}
