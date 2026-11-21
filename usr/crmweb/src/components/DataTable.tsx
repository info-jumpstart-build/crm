import { useMemo, useState, type ReactNode } from "react";

export interface Column<T> {
  key: string;
  label: string;
  align?: "left" | "right";
  sortValue?: (row: T) => string | number;
  render: (row: T) => ReactNode;
}

export default function DataTable<T extends { id: number }>({
  rows,
  columns,
  searchPlaceholder = "Search…",
  searchFn,
  onRowClick,
  toolbarExtra,
  emptyTitle = "No records",
  emptyBody = "Nothing to show yet.",
}: {
  rows: T[] | null;
  columns: Column<T>[];
  searchPlaceholder?: string;
  searchFn?: (row: T, query: string) => boolean;
  onRowClick?: (row: T) => void;
  toolbarExtra?: ReactNode;
  emptyTitle?: string;
  emptyBody?: string;
}) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<1 | -1>(1);

  const filtered = useMemo(() => {
    if (!rows) return null;
    if (!query.trim() || !searchFn) return rows;
    const q = query.trim().toLowerCase();
    return rows.filter((r) => searchFn(r, q));
  }, [rows, query, searchFn]);

  const sorted = useMemo(() => {
    if (!filtered) return null;
    if (!sortKey) return filtered;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortValue) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (av < bv) return -1 * sortDir;
      if (av > bv) return 1 * sortDir;
      return 0;
    });
    return copy;
  }, [filtered, sortKey, sortDir, columns]);

  function toggleSort(col: Column<T>) {
    if (!col.sortValue) return;
    if (sortKey === col.key) {
      setSortDir((d) => (d === 1 ? -1 : 1));
    } else {
      setSortKey(col.key);
      setSortDir(1);
    }
  }

  return (
    <div className="table-wrap">
      <div className="table-toolbar">
        {searchFn ? (
          <div className="search-input">
            <input placeholder={searchPlaceholder} value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        ) : (
          <div />
        )}
        <div className="flex items-center gap-12">
          {sorted && <span className="row-count">{sorted.length} record{sorted.length === 1 ? "" : "s"}</span>}
          {toolbarExtra}
        </div>
      </div>

      {sorted === null ? (
        <div className="center-pad">
          <div className="spinner" />
        </div>
      ) : sorted.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-title">{emptyTitle}</div>
          <div>{emptyBody}</div>
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                {columns.map((c) => (
                  <th
                    key={c.key}
                    className={[c.align === "right" ? "num" : "", sortKey === c.key ? "sorted" : ""].join(" ")}
                    onClick={() => toggleSort(c)}
                  >
                    {c.label}
                    {sortKey === c.key ? (sortDir === 1 ? " ↑" : " ↓") : ""}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((row) => (
                <tr key={row.id} onClick={() => onRowClick?.(row)}>
                  {columns.map((c) => (
                    <td key={c.key} className={c.align === "right" ? "num" : ""}>
                      {c.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
