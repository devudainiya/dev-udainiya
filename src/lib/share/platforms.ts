export type SharePlatform =
  | "whatsapp"
  | "telegram"
  | "facebook"
  | "x"
  | "linkedin"
  | "reddit"
  | "pinterest"
  | "email";

interface PlatformParams {
  url: string;
  text: string;
  title: string;
  image?: string;
}

/** Returns the share-intent URL for a given platform. Open with window.open. */
export function getPlatformShareUrl(platform: SharePlatform, params: PlatformParams): string {
  const u = encodeURIComponent(params.url);
  const text = encodeURIComponent(params.text);
  const title = encodeURIComponent(params.title);

  switch (platform) {
    case "whatsapp":
      return `https://wa.me/?text=${text}`;
    case "telegram":
      return `https://t.me/share/url?url=${u}&text=${title}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${u}`;
    case "x":
      return `https://twitter.com/intent/tweet?text=${text}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${u}`;
    case "reddit":
      return `https://www.reddit.com/submit?url=${u}&title=${title}`;
    case "pinterest":
      return `https://pinterest.com/pin/create/button/?url=${u}&description=${title}${
        params.image ? `&media=${encodeURIComponent(params.image)}` : ""
      }`;
    case "email":
      return `mailto:?subject=${title}&body=${text}`;
  }
}

export const PLATFORM_LABELS: Record<SharePlatform, string> = {
  whatsapp: "WhatsApp",
  telegram: "Telegram",
  facebook: "Facebook",
  x: "X",
  linkedin: "LinkedIn",
  reddit: "Reddit",
  pinterest: "Pinterest",
  email: "Email",
};
