export async function adminFetch(input: string, init?: RequestInit) {
  const response = await fetch(input, init);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error((data as { error?: string }).error ?? "요청에 실패했습니다.");
  }
  return data;
}
