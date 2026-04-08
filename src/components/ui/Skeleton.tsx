import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'card' | 'circle' | 'block';
}

export function Skeleton({ className, variant = 'text' }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse bg-orange-100 rounded',
        {
          'h-4 w-full rounded': variant === 'text',
          'h-32 w-full rounded-2xl': variant === 'card',
          'h-10 w-10 rounded-full': variant === 'circle',
          'h-20 w-full rounded-xl': variant === 'block',
        },
        className
      )}
    />
  );
}
