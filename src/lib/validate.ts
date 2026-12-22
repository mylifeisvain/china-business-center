const HTTPS_URL = /^https:\/\/[^\s]+$/i;
const LOCAL_PATH = /^\/[A-Za-z0-9/_\-.]+$/;

export function asString(value: unknown, max = 4000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function optionalUrl(value: unknown): string | null {
  const text = asString(value, 500);
  if (!text) return null;
  if (HTTPS_URL.test(text) || LOCAL_PATH.test(text)) return text;
  return null;
}

export function optionalEmail(value: unknown): string | null {
  const text = asString(value, 200);
  if (!text) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return null;
  return text;
}

export function likePattern(query: string): string {
  return `%${query.replace(/[%_\\]/g, "\\$&")}%`;
}

export function sanitizeFilename(name: string): string {
  const base = name.replace(/[/\\?%*:|"<>]/g, "_").replace(/\s+/g, " ").trim();
  return (base || "download").slice(0, 180);
}

export const ALLOWED_RESOURCE_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/haansofthwp",
  "application/x-hwp",
  "application/zip",
  "application/octet-stream",
]);

export const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
