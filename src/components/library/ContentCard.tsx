import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { getDeityById } from '@/data/deities';

interface ContentCardProps {
  id: string;
  name: string;
  nameEn: string;
  deity: string;
  type: 'aarti' | 'chalisa' | 'mantra' | 'katha';
}

export function ContentCard({ id, name, nameEn, deity, type }: ContentCardProps) {
  const deityMeta = getDeityById(deity);

  return (
    <Link href={`/library/${type}/${id}`}>
      <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-orange-100 hover:border-orange-300 transition-colors">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{
            backgroundColor: deityMeta ? `${deityMeta.color}15` : '#FFF7ED',
          }}
        >
          <span className="text-lg">🙏</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-hindi text-sm font-medium text-gray-800 truncate">
            {name}
          </p>
          <p className="text-xs text-gray-500 truncate">{nameEn}</p>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />
      </div>
    </Link>
  );
}
