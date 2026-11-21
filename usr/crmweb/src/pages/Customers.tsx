import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import type { CustomerView, Customer } from "../api/types";
import { useCollection } from "../hooks/useCollection";
import DataTable, { type Column } from "../components/DataTable";
import Drawer from "../components/Drawer";
import RecordForm, { type FieldDef } from "../components/RecordForm";
import Avatar from "../components/Avatar";
import { formatCurrency, formatDate } from "../lib/format";

const FIELDS: FieldDef[] = [
  { key: "name", label: "Company Name", kind: "text", required: true },
  { key: "industry", label: "Industry", kind: "text", placeholder: "e.g. Manufacturing" },
  { key: "annual_revenue", label: "Annual Revenue", kind: "number" },
  { key: "created_date", label: "Created Date", kind: "date" },
];

function emptyCustomer(): Partial<Customer> {
  return { name: "", industry: "", annual_revenue: undefined, created_date: undefined };
}

export default function Customers() {
  const { data, reload } = useCollection<CustomerView>("/api/customer", ["Customer"]);
  const navigate = useNavigate();
  const [draft, setDraft] = useState<Partial<Customer> | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!draft) return;
    setSaving(true);
    try {
      await api.post("/api/customer", draft);
      setDraft(null);
      reload();
    } catch (err) {
      console.error(err);
      window.alert("Could not save customer. See console for details.");
    } finally {
      setSaving(false);
    }
  }

  const columns: Column<CustomerView>[] = [
    {
      key: "name",
      label: "Company",
      sortValue: (r) => r.name.toLowerCase(),
      render: (r) => (
        <div className="flex items-center gap-12">
          <Avatar name={r.name} />
          <div>
            <div style={{ fontWeight: 600 }}>{r.name}</div>
            <div style={{ fontSize: 12, color: "var(--text-faint)" }}>#{r.id}</div>
          </div>
        </div>
      ),
    },
    {
      key: "industry",
      label: "Industry",
      sortValue: (r) => r.industry ?? "",
      render: (r) => (r.industry ? <span className="badge badge-slate">{r.industry}</span> : <span className="muted">—</span>),
    },
    {
      key: "annual_revenue",
      label: "Annual Revenue",
      align: "right",
      sortValue: (r) => Number(r.annual_revenue ?? 0),
      render: (r) => formatCurrency(r.annual_revenue),
    },
    {
      key: "created_date",
      label: "Created",
      sortValue: (r) => r.created_date ?? "",
      render: (r) => <span className="muted">{formatDate(r.created_date)}</span>,
    },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Customers</h1>
          <div className="page-subtitle">Companies your team sells to.</div>
        </div>
        <button className="btn btn-primary" onClick={() => setDraft(emptyCustomer())}>
          + Add Customer
        </button>
      </div>

      <DataTable
        rows={data}
        columns={columns}
        searchPlaceholder="Search customers…"
        searchFn={(r, q) => r.name.toLowerCase().includes(q) || (r.industry ?? "").toLowerCase().includes(q)}
        onRowClick={(r) => navigate(`/customers/${r.id}`)}
        emptyTitle="No customers yet"
        emptyBody="Add your first customer to get started."
      />

      {draft && (
        <Drawer
          title="Add Customer"
          onClose={() => setDraft(null)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setDraft(null)}>
                Cancel
              </button>
              <button className="btn btn-primary" disabled={saving || !draft.name} onClick={handleSave}>
                {saving ? "Saving…" : "Save Customer"}
              </button>
            </>
          }
        >
          <RecordForm
            fields={FIELDS}
            values={draft as Record<string, unknown>}
            onChange={(k, v) => setDraft((d) => ({ ...d, [k]: v }))}
          />
        </Drawer>
      )}
    </>
  );
}
