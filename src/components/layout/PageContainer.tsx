import { cn } from '@/lib/utils';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function PageContainer({ children, className, noPadding }: PageContainerProps) {
  return (
    <div className={cn(
      'min-h-screen bg-[#FFF8F0] pb-20',
      !noPadding && 'px-4 pt-2',
      className
    )}>
      {children}
    </div>
  );
}
