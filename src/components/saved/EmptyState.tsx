import { Bookmark } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-4">
        <Bookmark className="w-8 h-8 text-orange-300" />
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-1">
        No saved items yet
      </h3>
      <p className="text-sm text-gray-500 mb-6 max-w-xs">
        Bookmark your favorite aartis, chalisas, and festivals for quick access
      </p>
      <Link href="/library">
        <Button variant="primary" size="sm">
          Explore Library
        </Button>
      </Link>
    </div>
  );
}
