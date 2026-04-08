'use client';

import { Share2 } from 'lucide-react';
import { shareContent, type ShareContent } from '@/lib/sharing';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface ShareButtonProps {
  content: ShareContent;
  variant?: 'icon' | 'button';
  className?: string;
}

export function ShareButton({ content, variant = 'icon', className }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const success = await shareContent(content);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (variant === 'button') {
    return (
      <button
        onClick={handleShare}
        className={cn(
          'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all',
          'bg-white border border-gray-200 text-gray-700 hover:border-orange-300 hover:text-orange-600 active:scale-95',
          className
        )}
      >
        <Share2 className="w-4 h-4" />
        {copied ? 'Copied!' : 'Share'}
      </button>
    );
  }

  return (
    <button
      onClick={handleShare}
      className={cn(
        'w-9 h-9 rounded-full flex items-center justify-center transition-colors',
        'bg-white/80 backdrop-blur-sm text-gray-600 hover:text-orange-600 hover:bg-orange-50',
        className
      )}
    >
      <Share2 className="w-4 h-4" />
    </button>
  );
}
