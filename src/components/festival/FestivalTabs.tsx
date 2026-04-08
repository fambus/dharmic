'use client';
import { useState } from 'react';
import { Tabs } from '@/components/ui/Tabs';

interface FestivalTabsProps {
  about: React.ReactNode;
  vidhi: React.ReactNode;
  mantras: React.ReactNode;
  timings: React.ReactNode;
  samagri: React.ReactNode;
}

const tabs = [
  { id: 'about', label: 'About' },
  { id: 'vidhi', label: 'Vidhi' },
  { id: 'mantras', label: 'Mantras & Aartis' },
  { id: 'timings', label: 'Timings' },
  { id: 'samagri', label: 'Samagri' },
];

export function FestivalTabs({ about, vidhi, mantras, timings, samagri }: FestivalTabsProps) {
  const [activeTab, setActiveTab] = useState('about');

  const content: Record<string, React.ReactNode> = { about, vidhi, mantras, timings, samagri };

  return (
    <div>
      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="p-4">{content[activeTab]}</div>
    </div>
  );
}
