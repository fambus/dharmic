'use client';

import { PageContainer } from '@/components/layout/PageContainer';
import { CategoryTabs } from '@/components/library/CategoryTabs';
import { ContentCard } from '@/components/library/ContentCard';
import { getAllChalisas } from '@/data/content/chalisas';

export default function ChalisaListPage() {
  const allChalisas = getAllChalisas();

  return (
    <PageContainer>
      <h1 className="text-lg font-bold text-gray-800 mb-4">Library</h1>
      <CategoryTabs />
      <div className="space-y-2 mt-4">
        {allChalisas.map((chalisa) => (
          <ContentCard
            key={chalisa.id}
            id={chalisa.id}
            name={chalisa.name}
            nameEn={chalisa.nameEn}
            deity={chalisa.deity}
            type="chalisa"
          />
        ))}
        {allChalisas.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-10">No chalisas available yet</p>
        )}
      </div>
    </PageContainer>
  );
}
