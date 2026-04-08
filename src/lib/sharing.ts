export interface ShareContent {
  title: string;
  text: string;
  url?: string;
}

export async function shareContent(content: ShareContent): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share(content);
      return true;
    } catch (err) {
      // User cancelled or error
      return false;
    }
  }
  // Fallback: copy to clipboard
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(`${content.title}\n\n${content.text}\n\n${content.url || ''}\n\n— Shared via Dharmik 🙏`);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export function generateAartiShareText(name: string, nameEn: string, firstVerse: string): string {
  return `🙏 ${name} (${nameEn})\n\n${firstVerse}\n\n— Dharmik App 🙏`;
}

export function generateMantraShareText(name: string, text: string, meaning: string): string {
  return `🙏 ${name}\n\n${text}\n\n${meaning}\n\n— Dharmik App 🙏`;
}

export function generateBlessingShareText(userName: string, deity: string, blessing: string, shlok: string): string {
  return `🙏 ${userName} की ओर से\n\n${blessing}\n\n${shlok}\n\n— Dharmik App 🙏`;
}

export function generateFestivalShareText(name: string, nameEn: string, date: string, significance: string): string {
  return `🙏 ${name} (${nameEn})\n📅 ${date}\n\n${significance}\n\n— Dharmik App 🙏`;
}
