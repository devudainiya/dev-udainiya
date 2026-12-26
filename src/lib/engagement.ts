import { authClient } from "./auth/client";
import type { ShareableWork } from "./share/types";

/**
 * Everything the likes / saves / comments / history features read and write.
 * These are thin wrappers: the real protection lives in the database's Row
 * Level Security rules, so even a tampered browser cannot do more than they allow.
 */

export const contentKey = (work: Pick<ShareableWork, "collectionPath" | "slug">) =>
  `${work.collectionPath}/${work.slug}`;

export interface CommentRow {
  id: string;
  parent_id: string | null;
  body: string;
  created_at: string;
  edited_at: string | null;
  is_hidden: boolean;
  user_id: string;
  author: string;
}

export class EngagementError extends Error {
  kind: "rate" | "auth" | "other";
  constructor(kind: "rate" | "auth" | "other", message: string) {
    super(message);
    this.kind = kind;
  }
}

function toError(error: { message?: string; code?: string } | null): EngagementError {
  const m = (error?.message ?? "").toLowerCase();
  if (m.includes("slow down") || m.includes("daily comment limit")) return new EngagementError("rate", error?.message ?? "");
  if (error?.code === "42501" || m.includes("not signed in") || m.includes("jwt")) return new EngagementError("auth", error?.message ?? "");
  return new EngagementError("other", error?.message ?? "error");
}

// ---------- public counts (work for signed-out visitors too) ------------------
export async function fetchCounts(keys: string[]): Promise<{ likes: Record<string, number>; comments: Record<string, number> }> {
  const [l, c] = await Promise.all([
    authClient.rpc("like_counts", { keys }),
    authClient.rpc("comment_counts", { keys }),
  ]);
  const likes: Record<string, number> = {};
  const comments: Record<string, number> = {};
  (l.data ?? []).forEach((r: { content_key: string; like_count: number }) => (likes[r.content_key] = Number(r.like_count)));
  (c.data ?? []).forEach((r: { content_key: string; comment_count: number }) => (comments[r.content_key] = Number(r.comment_count)));
  return { likes, comments };
}

// ---------- my own state ------------------------------------------------------
export async function fetchMyState(keys: string[]): Promise<{ liked: Set<string>; saved: Set<string> }> {
  const [l, s] = await Promise.all([
    authClient.from("likes").select("content_key").in("content_key", keys),
    authClient.from("bookmarks").select("content_key").in("content_key", keys),
  ]);
  return {
    liked: new Set((l.data ?? []).map((r: { content_key: string }) => r.content_key)),
    saved: new Set((s.data ?? []).map((r: { content_key: string }) => r.content_key)),
  };
}

export async function setLiked(key: string, on: boolean): Promise<void> {
  const { error } = on
    ? await authClient.from("likes").insert({ content_key: key })
    : await authClient.from("likes").delete().eq("content_key", key);
  if (error && error.code !== "23505") throw toError(error);
}

export async function setSaved(key: string, on: boolean): Promise<void> {
  const { error } = on
    ? await authClient.from("bookmarks").insert({ content_key: key })
    : await authClient.from("bookmarks").delete().eq("content_key", key);
  if (error && error.code !== "23505") throw toError(error);
}

export async function listSaved(): Promise<{ content_key: string; created_at: string }[]> {
  const { data, error } = await authClient
    .from("bookmarks")
    .select("content_key, created_at")
    .order("created_at", { ascending: false })
    .limit(300);
  if (error) throw toError(error);
  return data ?? [];
}

export async function listHistory(): Promise<{ content_key: string; last_read_at: string; read_count: number }[]> {
  const { data, error } = await authClient
    .from("reading_history")
    .select("content_key, last_read_at, read_count")
    .order("last_read_at", { ascending: false })
    .limit(300);
  if (error) throw toError(error);
  return data ?? [];
}

export async function clearHistory(): Promise<void> {
  const { error } = await authClient.from("reading_history").delete().gte("first_read_at", "1970-01-01");
  if (error) throw toError(error);
}

export async function recordRead(key: string): Promise<void> {
  await authClient.rpc("record_read", { p_key: key });
}

// ---------- comments ----------------------------------------------------------
type RawComment = Omit<CommentRow, "author"> & { profiles: { display_name: string } | { display_name: string }[] | null };

const COMMENT_COLUMNS = "id, parent_id, body, created_at, edited_at, is_hidden, user_id, profiles(display_name)";

function mapComment(r: RawComment): CommentRow {
  const p = Array.isArray(r.profiles) ? r.profiles[0] : r.profiles;
  const { profiles: _drop, ...rest } = r;
  return { ...rest, author: p?.display_name ?? "Reader" };
}

export async function listComments(key: string): Promise<CommentRow[]> {
  const { data, error } = await authClient
    .from("comments")
    .select(COMMENT_COLUMNS)
    .eq("content_key", key)
    .order("created_at", { ascending: true })
    .limit(300);
  if (error) throw toError(error);
  return ((data ?? []) as unknown as RawComment[]).map(mapComment);
}

export async function addComment(key: string, body: string, parentId?: string): Promise<CommentRow> {
  const { data, error } = await authClient
    .from("comments")
    .insert({ content_key: key, body, parent_id: parentId ?? null })
    .select(COMMENT_COLUMNS)
    .single();
  if (error) throw toError(error);
  return mapComment(data as unknown as RawComment);
}

export async function editComment(id: string, body: string): Promise<void> {
  const { error } = await authClient.from("comments").update({ body }).eq("id", id);
  if (error) throw toError(error);
}

export async function deleteComment(id: string): Promise<void> {
  const { error } = await authClient.from("comments").delete().eq("id", id);
  if (error) throw toError(error);
}

export async function reportComment(id: string, reason: string): Promise<void> {
  const { error } = await authClient.from("comment_reports").insert({ comment_id: id, reason });
  if (error && error.code !== "23505") throw toError(error);
}

export async function setCommentHidden(id: string, hidden: boolean): Promise<void> {
  const { error } = await authClient.rpc("set_comment_hidden", { p_comment: id, p_hidden: hidden });
  if (error) throw toError(error);
}

// ---------- "Download my data" (your right of access) ----------
export async function exportMyData(userId: string, email: string) {
  const [profile, likes, saved, history, comments] = await Promise.all([
    authClient.from("profiles").select("display_name, created_at").eq("id", userId).maybeSingle(),
    authClient.from("likes").select("content_key, created_at"),
    authClient.from("bookmarks").select("content_key, created_at"),
    authClient.from("reading_history").select("content_key, first_read_at, last_read_at, read_count"),
    authClient.from("comments").select("id, content_key, parent_id, body, created_at, edited_at, is_hidden").eq("user_id", userId),
  ]);
  return {
    exported_at: new Date().toISOString(),
    note: "Everything linked to your account on devudainiya.com. Your password is never stored in readable form, so it is not included.",
    account: { email, ...(profile.data ?? {}) },
    likes: likes.data ?? [],
    saved_posts: saved.data ?? [],
    reading_history: history.data ?? [],
    comments: comments.data ?? [],
  };
}
