'use client';

import { PageContainer } from '@/components/layout/PageContainer';
import { CategoryTabs } from '@/components/library/CategoryTabs';
import { ContentCard } from '@/components/library/ContentCard';
import { getAllKathas } from '@/data/content/kathas';

export default function KathaListPage() {
  const allKathas = getAllKathas();

  return (
    <PageContainer>
      <h1 className="text-lg font-bold text-gray-800 mb-4">Library</h1>
      <CategoryTabs />
      <div className="space-y-2 mt-4">
        {allKathas.map((katha) => (
          <ContentCard
            key={katha.id}
            id={katha.id}
            name={katha.name}
            nameEn={katha.nameEn}
            deity="vishnu"
            type="katha"
          />
        ))}
      </div>
    </PageContainer>
  );
}
