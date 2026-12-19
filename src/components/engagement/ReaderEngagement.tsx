import { useEffect, useState } from "react";
import { useAuth } from "../../lib/auth/AuthContext";
import { contentKey, recordRead } from "../../lib/engagement";
import type { ShareableWork } from "../../lib/share/types";
import EngagementBar from "./EngagementBar";
import CommentSection from "./CommentSection";

/**
 * Drop this under any piece of writing: it adds the like / save / share bar and
 * the comment section, and quietly records the piece in a signed-in reader's
 * history after they have stayed on it for a few seconds.
 */
export default function ReaderEngagement({ work }: { work: ShareableWork }) {
  const { user, available } = useAuth();
  const key = contentKey(work);
  const [count, setCount] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (!user || !available) return;
    const timer = window.setTimeout(() => void recordRead(key), 4000);
    return () => window.clearTimeout(timer);
  }, [user, key, available]);

  if (!available) return null;

  return (
    <div className="mt-12 space-y-12">
      <EngagementBar work={work} contentKey={key} commentCount={count} />
      <CommentSection contentKey={key} onCount={setCount} />
    </div>
  );
}
