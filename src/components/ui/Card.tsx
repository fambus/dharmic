import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  gradient?: { from: string; to: string };
}

export function Card({ className, gradient, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl shadow-sm border border-orange-100 overflow-hidden',
        className
      )}
      {...props}
    >
      {gradient && (
        <div
          className="h-2 w-full"
          style={{ background: `linear-gradient(to right, ${gradient.from}, ${gradient.to})` }}
        />
      )}
      {children}
    </div>
  );
}
