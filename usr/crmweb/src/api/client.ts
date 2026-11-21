// Thin fetch wrapper against the generated Rust/​.NET API (gen/server/api).
// No auth token attached -- this app runs against the same --noauth
// deployment as gen/web (see public/config.json / apiBaseUrl).
export interface AppConfig {
  apiBaseUrl: string;
}

let configPromise: Promise<AppConfig> | null = null;

export function loadConfig(): Promise<AppConfig> {
  if (!configPromise) {
    configPromise = fetch("/config.json").then((r) => r.json() as Promise<AppConfig>);
  }
  return configPromise;
}

let baseUrl = "";

export function setBaseUrl(url: string) {
  baseUrl = url;
}

export function getBaseUrl() {
  return baseUrl;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw new Error(`${init?.method ?? "GET"} ${path} failed: ${response.status} ${response.statusText}`);
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export const api = {
  get: <T,>(path: string) => request<T>(path),
  post: <T,>(path: string, body: unknown) => request<T>(path, { method: "POST", body: JSON.stringify(body) }),
  put: <T,>(path: string, body: unknown) => request<T>(path, { method: "PUT", body: JSON.stringify(body) }),
  del: (path: string) => request<void>(path, { method: "DELETE" }),
};

// The stream endpoint requires a short-lived ticket even in --noauth mode
// (see gen/web's api/apiClient.tsx openNotificationStream) -- EventSource
// can't send an Authorization header, so a ticket travels in the query
// string instead, minted via a normal POST first.
export async function openNotificationStream(): Promise<EventSource> {
  const { ticket } = await api.post<{ ticket: string }>("/api/Notification/stream-ticket", {});
  return new EventSource(`${baseUrl}/api/Notification/stream?ticket=${encodeURIComponent(ticket)}`);
}

export interface PropertyUpdateMessage {
  DomainObjectName: string;
  InstanceId: number;
  JsonData: string;
  Timestamp: string;
}
