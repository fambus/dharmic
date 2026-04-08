'use client';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  sublabel?: string;
  className?: string;
}

export function Checkbox({ checked, onChange, label, sublabel, className }: CheckboxProps) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn('flex items-start gap-3 w-full text-left py-2', className)}
    >
      <div className={cn(
        'w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 transition-colors shrink-0',
        checked ? 'bg-orange-500 border-orange-500' : 'border-gray-300'
      )}>
        {checked && <Check className="w-3 h-3 text-white" />}
      </div>
      <div>
        <span className={cn('text-sm', checked && 'line-through text-gray-400')}>{label}</span>
        {sublabel && <span className="block text-xs text-gray-400">{sublabel}</span>}
      </div>
    </button>
  );
}
