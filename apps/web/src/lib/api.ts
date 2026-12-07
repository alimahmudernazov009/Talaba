const defaultApiBase =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export const apiBase =
  typeof window === "undefined"
    ? defaultApiBase
    : process.env.NODE_ENV !== "production"
      ? "/api/v1"
      : defaultApiBase;

export async function apiRequest<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${apiBase}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as
      | { message?: string }
      | null;
    throw new Error(body?.message ?? `So‘rov bajarilmadi (${response.status})`);
  }

  return (await response.json()) as T;
}
