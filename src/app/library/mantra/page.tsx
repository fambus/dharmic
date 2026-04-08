'use client';

import { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { CategoryTabs } from '@/components/library/CategoryTabs';
import { DeityFilter } from '@/components/library/DeityFilter';
import { ContentCard } from '@/components/library/ContentCard';
import { getAllMantras } from '@/data/content/mantras';

export default function MantraListPage() {
  const [deityFilter, setDeityFilter] = useState<string | null>(null);
  const allMantras = getAllMantras();
  const filtered = deityFilter
    ? allMantras.filter((m) => m.deity === deityFilter)
    : allMantras;

  return (
    <PageContainer>
      <h1 className="text-lg font-bold text-gray-800 mb-4">Library</h1>
      <CategoryTabs />
      <DeityFilter selected={deityFilter} onSelect={setDeityFilter} />
      <div className="space-y-2 mt-4">
        {filtered.map((mantra) => (
          <ContentCard
            key={mantra.id}
            id={mantra.id}
            name={mantra.name}
            nameEn={mantra.nameEn}
            deity={mantra.deity}
            type="mantra"
          />
        ))}
      </div>
    </PageContainer>
  );
}
