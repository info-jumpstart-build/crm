import type { EnumOption } from "../api/types";
import { toDateInputValue } from "../lib/format";

export interface FieldDef {
  key: string;
  label: string;
  kind: "text" | "number" | "date" | "select" | "textarea";
  options?: EnumOption[];
  placeholder?: string;
  required?: boolean;
}

export default function RecordForm({
  fields,
  values,
  onChange,
}: {
  fields: FieldDef[];
  values: Record<string, unknown>;
  onChange: (key: string, value: string | number) => void;
}) {
  return (
    <>
      {fields.map((f) => (
        <div className="field" key={f.key}>
          <label htmlFor={f.key}>
            {f.label}
            {f.required ? " *" : ""}
          </label>
          {f.kind === "select" ? (
            <select
              id={f.key}
              value={String(values[f.key] ?? "")}
              onChange={(e) => onChange(f.key, Number(e.target.value) || 0)}
            >
              <option value="">— Select —</option>
              {(f.options ?? []).map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.rwkString}
                </option>
              ))}
            </select>
          ) : f.kind === "textarea" ? (
            <textarea
              id={f.key}
              value={String(values[f.key] ?? "")}
              placeholder={f.placeholder}
              onChange={(e) => onChange(f.key, e.target.value)}
            />
          ) : f.kind === "number" ? (
            <input
              id={f.key}
              type="number"
              value={String(values[f.key] ?? "")}
              placeholder={f.placeholder}
              onChange={(e) => onChange(f.key, e.target.value === "" ? "" : Number(e.target.value))}
            />
          ) : f.kind === "date" ? (
            <input
              id={f.key}
              type="date"
              value={toDateInputValue(values[f.key] as string)}
              onChange={(e) => onChange(f.key, e.target.value)}
            />
          ) : (
            <input
              id={f.key}
              type="text"
              value={String(values[f.key] ?? "")}
              placeholder={f.placeholder}
              onChange={(e) => onChange(f.key, e.target.value)}
            />
          )}
        </div>
      ))}
    </>
  );
}
