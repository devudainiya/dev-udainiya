import { useCallback, useState } from "react";
import { ShareableWork } from "../lib/share/types";
import {
  buildShareUrl,
  buildShareText,
  buildCopyLinkText,
  buildCopyQuoteText,
  buildInstagramCaption,
} from "../lib/share/shareContent";
import { getPlatformShareUrl, SharePlatform } from "../lib/share/platforms";
import { generateShareCardBlob, downloadBlob } from "../lib/share/shareCard";
import { slugify } from "../lib/share/slugify";

export type CopyKind = "link" | "quote" | "caption" | null;

export function useShare(work: ShareableWork) {
  const [copied, setCopied] = useState<CopyKind>(null);
  const [generatingCard, setGeneratingCard] = useState(false);

  const url = buildShareUrl(work);
  const shareText = buildShareText(work, url);
  const copyLinkText = buildCopyLinkText(work, url);
  const copyQuoteText = buildCopyQuoteText(work);
  const instagramCaption = buildInstagramCaption(work, url);

  const canNativeShare =
    typeof navigator !== "undefined" && typeof navigator.share === "function";

  const nativeShare = useCallback(async () => {
    if (!canNativeShare) return false;
    try {
      await navigator.share({ title: work.title, text: shareText, url });
      return true;
    } catch {
      // user cancelled — not an error
      return false;
    }
  }, [canNativeShare, work.title, shareText, url]);

  const copy = useCallback(async (text: string, kind: CopyKind) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2200);
      return true;
    } catch {
      return false;
    }
  }, []);

  const openPlatform = useCallback(
    (platform: SharePlatform) => {
      const shareUrl = getPlatformShareUrl(platform, {
        url,
        text: shareText,
        title: work.title,
        image: work.coverImage,
      });
      window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=640");
    },
    [url, shareText, work.title, work.coverImage]
  );

  const downloadShareCard = useCallback(
    async (includeQr = true) => {
      setGeneratingCard(true);
      try {
        const blob = await generateShareCardBlob(work, { includeQr });
        downloadBlob(blob, `${slugify(work.title) || work.slug}-share-card.png`);
        return true;
      } finally {
        setGeneratingCard(false);
      }
    },
    [work]
  );

  return {
    url,
    shareText,
    copyLinkText,
    copyQuoteText,
    instagramCaption,
    canNativeShare,
    nativeShare,
    copy,
    copied,
    openPlatform,
    downloadShareCard,
    generatingCard,
  };
}
