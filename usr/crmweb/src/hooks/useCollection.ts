import { useCallback, useEffect, useRef, useState } from "react";
import { api, openNotificationStream, type PropertyUpdateMessage } from "../api/client";

// Fetches a list endpoint and keeps it fresh by refetching whenever the
// server's SSE stream reports a change to the given domain object(s).
// Simpler than gen/web's per-row patch-in-place (fine at this data scale).
export function useCollection<T>(path: string, domainNames: string[]) {
  const [data, setData] = useState<T[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const namesRef = useRef(domainNames);
  namesRef.current = domainNames;

  const reload = useCallback(() => {
    api
      .get<T[]>(path)
      .then((d) => {
        setData(d);
        setError(null);
      })
      .catch((err) => setError(String(err)));
  }, [path]);

  useEffect(() => {
    setData(null);
    reload();
  }, [reload]);

  useEffect(() => {
    let cancelled = false;
    let source: EventSource | null = null;

    openNotificationStream().then((s) => {
      if (cancelled) {
        s.close();
        return;
      }
      source = s;
      s.addEventListener("PropertyUpdated", (event: MessageEvent) => {
        try {
          const message: PropertyUpdateMessage = JSON.parse(event.data);
          if (namesRef.current.includes(message.DomainObjectName)) reload();
        } catch {
          // ignore malformed notification payloads
        }
      });
    });

    return () => {
      cancelled = true;
      source?.close();
    };
  }, [reload]);

  return { data, error, reload };
}
