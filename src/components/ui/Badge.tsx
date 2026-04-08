import { cn } from '@/lib/utils';

const variantStyles = {
  festival: 'bg-orange-100 text-orange-700',
  vrat: 'bg-green-100 text-green-700',
  jayanti: 'bg-blue-100 text-blue-700',
  ekadashi: 'bg-purple-100 text-purple-700',
  purnima: 'bg-amber-100 text-amber-700',
  amavasya: 'bg-gray-100 text-gray-700',
  pradosh: 'bg-indigo-100 text-indigo-700',
  sankranti: 'bg-yellow-100 text-yellow-800',
  default: 'bg-gray-100 text-gray-600',
};

interface BadgeProps {
  variant?: keyof typeof variantStyles;
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', variantStyles[variant] || variantStyles.default, className)}>
      {children}
    </span>
  );
}
