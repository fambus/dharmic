'use client';

import { Chip } from '@/components/ui/Chip';
import { DEITIES } from '@/data/deities';

interface DeityFilterProps {
  selected: string | null;
  onSelect: (deity: string | null) => void;
}

export function DeityFilter({ selected, onSelect }: DeityFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
      <Chip label="All" active={!selected} onClick={() => onSelect(null)} />
      {DEITIES.map((deity) => (
        <Chip
          key={deity.id}
          label={deity.nameEn}
          active={selected === deity.id}
          onClick={() => onSelect(selected === deity.id ? null : deity.id)}
          color={deity.color}
        />
      ))}
    </div>
  );
}
