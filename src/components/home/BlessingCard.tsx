'use client';

import { ShareButton } from '@/components/ui/ShareButton';
import type { DayDeity } from '@/lib/day-deity';
import type { Blessing } from '@/lib/blessings';

interface BlessingCardProps {
  dayDeity: DayDeity;
  blessing: Blessing;
  userName?: string;
}

export function BlessingCard({ dayDeity, blessing, userName }: BlessingCardProps) {
  const shareText = userName
    ? `🙏 ${userName} की ओर से\n\n${blessing.text}\n\n${blessing.textEn}\n\n— Dharmik App 🙏`
    : blessing.shareText;

  return (
    <div
      className="rounded-2xl p-5 relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${dayDeity.colorTheme.gradient.from}18, ${dayDeity.colorTheme.gradient.to}25)`,
        borderLeft: `3px solid ${dayDeity.colorTheme.primary}`,
      }}
    >
      {/* Decorative circle */}
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10"
        style={{ backgroundColor: dayDeity.colorTheme.primary }}
      />

      <div className="relative z-10">
        {/* Day & Deity */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">{dayDeity.emoji}</span>
            <div>
              <p className="text-xs font-medium" style={{ color: dayDeity.colorTheme.primary }}>
                {dayDeity.dayHi} • {dayDeity.deityHi}
              </p>
            </div>
          </div>
          <ShareButton
            content={{
              title: `${dayDeity.dayHi} — ${dayDeity.deityHi}`,
              text: shareText,
            }}
          />
        </div>

        {/* Shlok / Blessing */}
        <p className="font-hindi text-base leading-relaxed text-gray-800 whitespace-pre-line">
          {blessing.text}
        </p>
        <p className="text-xs text-gray-500 mt-2 italic leading-relaxed">
          {blessing.textEn}
        </p>
      </div>
    </div>
  );
}
