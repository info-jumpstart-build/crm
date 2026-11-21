// Small presentation lookups keyed off free-text reference-data names
// (Stage / Activity Type), matched loosely since the values are hand-entered
// via usr/data CSVs (see CLAUDE.md) rather than a fixed enum in code.

export type BadgeTone = "slate" | "info" | "warning" | "success" | "danger" | "primary";

export function stageTone(stageName: string | undefined | null): BadgeTone {
  const s = (stageName || "").toLowerCase();
  if (s.includes("won")) return "success";
  if (s.includes("lost")) return "danger";
  if (s.includes("negotiat")) return "warning";
  if (s.includes("proposal")) return "primary";
  if (s.includes("qualif")) return "info";
  return "slate";
}

export function activityIcon(typeName: string | undefined | null): string {
  const s = (typeName || "").toLowerCase();
  if (s.includes("call")) return "☎";
  if (s.includes("email")) return "✉";
  if (s.includes("meet")) return "\u{1F465}";
  if (s.includes("task")) return "✓";
  if (s.includes("note")) return "\u{1F4DD}";
  return "•";
}

export function activityTone(typeName: string | undefined | null): BadgeTone {
  const s = (typeName || "").toLowerCase();
  if (s.includes("call")) return "info";
  if (s.includes("email")) return "primary";
  if (s.includes("meet")) return "warning";
  if (s.includes("task")) return "success";
  return "slate";
}
