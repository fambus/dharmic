'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { Verse } from '@/types/content';

interface VerseDisplayProps {
  verses: Verse[];
  showControls?: boolean;
}

type DisplayMode = 'both' | 'hindi' | 'transliteration';

export function VerseDisplay({ verses, showControls = true }: VerseDisplayProps) {
  const [mode, setMode] = useState<DisplayMode>('both');
  const [fontSize, setFontSize] = useState(1);

  const fontSizes = ['text-sm', 'text-base', 'text-lg'];
  const hindiFontSizes = ['text-base', 'text-lg', 'text-xl'];

  return (
    <div>
      {showControls && (
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex gap-1">
            {(['both', 'hindi', 'transliteration'] as DisplayMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-xs font-medium transition-colors',
                  mode === m
                    ? 'bg-orange-500 text-white'
                    : 'bg-orange-50 text-orange-600'
                )}
              >
                {m === 'both' ? 'Both' : m === 'hindi' ? 'Hindi' : 'English'}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((s) => (
              <button
                key={s}
                onClick={() => setFontSize(s)}
                className={cn(
                  'w-7 h-7 rounded-lg flex items-center justify-center transition-colors',
                  fontSize === s
                    ? 'bg-orange-500 text-white'
                    : 'bg-orange-50 text-orange-600'
                )}
              >
                <span className={s === 0 ? 'text-xs' : s === 1 ? 'text-sm' : 'text-base'}>
                  A
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4">
        {verses.map((verse, i) => (
          <div key={i} className="p-4 bg-white rounded-xl border border-orange-100">
            {(mode === 'both' || mode === 'hindi') && (
              <p
                className={cn(
                  'font-hindi leading-relaxed text-gray-800 whitespace-pre-line',
                  hindiFontSizes[fontSize]
                )}
              >
                {verse.hindi}
              </p>
            )}
            {(mode === 'both' || mode === 'transliteration') && (
              <p
                className={cn(
                  'italic text-gray-600 leading-relaxed whitespace-pre-line',
                  mode === 'both' && 'mt-2 pt-2 border-t border-orange-50',
                  fontSizes[fontSize]
                )}
              >
                {verse.transliteration}
              </p>
            )}
            {verse.meaning && mode === 'both' && (
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                {verse.meaning}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
