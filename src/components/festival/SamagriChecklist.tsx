'use client';
import { useState, useEffect } from 'react';
import { Checkbox } from '@/components/ui/Checkbox';
import type { SamagriItem } from '@/types/festival';

interface SamagriChecklistProps {
  items: SamagriItem[];
  festivalId: string;
}

export function SamagriChecklist({ items, festivalId }: SamagriChecklistProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const stored = localStorage.getItem(`dharmik_samagri_${festivalId}`);
    if (stored) setChecked(JSON.parse(stored));
  }, [festivalId]);

  const toggle = (name: string) => {
    const updated = { ...checked, [name]: !checked[name] };
    setChecked(updated);
    localStorage.setItem(`dharmik_samagri_${festivalId}`, JSON.stringify(updated));
  };

  const checkedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-gray-800">Puja Samagri</h4>
        <span className="text-xs text-gray-400">{checkedCount}/{items.length} items</span>
      </div>
      <div className="space-y-1">
        {items.map((item) => (
          <Checkbox
            key={item.nameEn}
            checked={!!checked[item.nameEn]}
            onChange={() => toggle(item.nameEn)}
            label={item.nameEn}
            sublabel={item.quantity ? `${item.quantityEn}` : undefined}
          />
        ))}
      </div>
    </div>
  );
}
