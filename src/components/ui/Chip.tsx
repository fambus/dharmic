'use client';
import { cn } from '@/lib/utils';

interface ChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  color?: string;
  className?: string;
}

export function Chip({ label, active, onClick, color, className }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap',
        active
          ? 'bg-orange-500 text-white shadow-sm'
          : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300',
        className
      )}
      style={active && color ? { backgroundColor: color } : undefined}
    >
      {label}
    </button>
  );
}
