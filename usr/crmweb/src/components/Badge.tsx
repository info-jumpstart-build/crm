import type { ReactNode } from "react";
import type { BadgeTone } from "../lib/domainStyle";

export default function Badge({ tone = "slate", children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span className={`badge badge-${tone}`}>
      <span className="badge-dot" />
      {children}
    </span>
  );
}
