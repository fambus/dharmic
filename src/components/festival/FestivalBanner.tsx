import { Badge } from '@/components/ui/Badge';

interface FestivalBannerProps {
  name: string;
  nameEn: string;
  type: string;
  gradient: { from: string; to: string };
}

export function FestivalBanner({ name, nameEn, type, gradient }: FestivalBannerProps) {
  return (
    <div
      className="relative p-6 pt-12 pb-8 text-white"
      style={{ background: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})` }}
    >
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      <div className="relative z-10">
        <Badge variant={type as any} className="bg-white/20 text-white border-0 mb-2">{type}</Badge>
        <h1 className="text-3xl font-bold font-hindi">{name}</h1>
        <p className="text-white/90 mt-1">{nameEn}</p>
      </div>
    </div>
  );
}
