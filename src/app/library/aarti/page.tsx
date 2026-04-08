'use client';

import { useState } from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { CategoryTabs } from '@/components/library/CategoryTabs';
import { DeityFilter } from '@/components/library/DeityFilter';
import { ContentCard } from '@/components/library/ContentCard';
import { getAllAartis } from '@/data/content/aartis';

export default function AartiListPage() {
  const [deityFilter, setDeityFilter] = useState<string | null>(null);
  const allAartis = getAllAartis();
  const filtered = deityFilter
    ? allAartis.filter((a) => a.deity === deityFilter)
    : allAartis;

  return (
    <PageContainer>
      <h1 className="text-lg font-bold text-gray-800 mb-4">Library</h1>
      <CategoryTabs />
      <DeityFilter selected={deityFilter} onSelect={setDeityFilter} />
      <div className="space-y-2 mt-4">
        {filtered.map((aarti) => (
          <ContentCard
            key={aarti.id}
            id={aarti.id}
            name={aarti.name}
            nameEn={aarti.nameEn}
            deity={aarti.deity}
            type="aarti"
          />
        ))}
      </div>
    </PageContainer>
  );
}
