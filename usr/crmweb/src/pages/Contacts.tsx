import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import type { ContactView, Contact, EnumOption } from "../api/types";
import { useCollection } from "../hooks/useCollection";
import DataTable, { type Column } from "../components/DataTable";
import Drawer from "../components/Drawer";
import RecordForm, { type FieldDef } from "../components/RecordForm";
import Avatar from "../components/Avatar";

function emptyContact(): Partial<Contact> {
  return { customer_id: 0, first_name: "", last_name: "", email: "", phone: "", title: "" };
}

export default function Contacts() {
  const { data, reload } = useCollection<ContactView>("/api/contact", ["Contact"]);
  const navigate = useNavigate();
  const [customerOptions, setCustomerOptions] = useState<EnumOption[]>([]);
  const [draft, setDraft] = useState<Partial<Contact> | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get<EnumOption[]>("/api/customer/enum").then(setCustomerOptions).catch(console.error);
  }, []);

  const fields: FieldDef[] = [
    { key: "first_name", label: "First Name", kind: "text", required: true },
    { key: "last_name", label: "Last Name", kind: "text", required: true },
    { key: "customer_id", label: "Company", kind: "select", options: customerOptions, required: true },
    { key: "title", label: "Job Title", kind: "text" },
    { key: "email", label: "Email", kind: "text" },
    { key: "phone", label: "Phone", kind: "text" },
  ];

  function openAdd() {
    setEditingId(null);
    setDraft(emptyContact());
  }

  function openEdit(row: ContactView) {
    setEditingId(row.id);
    setDraft({ ...row });
  }

  async function handleSave() {
    if (!draft) return;
    setSaving(true);
    try {
      if (editingId == null) {
        await api.post("/api/contact", draft);
      } else {
        await api.put(`/api/contact/${editingId}`, draft);
      }
      setDraft(null);
      reload();
    } catch (err) {
      console.error(err);
      window.alert("Could not save contact.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (editingId == null) return;
    if (!window.confirm("Delete this contact?")) return;
    try {
      await api.del(`/api/contact/${editingId}`);
      setDraft(null);
      reload();
    } catch (err) {
      console.error(err);
      window.alert("Could not delete contact.");
    }
  }

  const columns: Column<ContactView>[] = [
    {
      key: "name",
      label: "Name",
      sortValue: (r) => `${r.last_name} ${r.first_name}`.toLowerCase(),
      render: (r) => (
        <div className="flex items-center gap-12">
          <Avatar name={`${r.first_name} ${r.last_name}`} />
          <div>
            <div style={{ fontWeight: 600 }}>
              {r.first_name} {r.last_name}
            </div>
            <div style={{ fontSize: 12, color: "var(--text-faint)" }}>{r.title || "—"}</div>
          </div>
        </div>
      ),
    },
    {
      key: "customer_name",
      label: "Company",
      sortValue: (r) => r.customer_name?.toLowerCase() ?? "",
      render: (r) => (
        <span
          className="badge badge-primary"
          style={{ cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/customers/${r.customer_id}`);
          }}
        >
          {r.customer_name}
        </span>
      ),
    },
    { key: "email", label: "Email", sortValue: (r) => r.email ?? "", render: (r) => <span className="muted">{r.email || "—"}</span> },
    { key: "phone", label: "Phone", sortValue: (r) => r.phone ?? "", render: (r) => <span className="muted">{r.phone || "—"}</span> },
  ];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Contacts</h1>
          <div className="page-subtitle">People at each customer account.</div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Add Contact
        </button>
      </div>

      <DataTable
        rows={data}
        columns={columns}
        searchPlaceholder="Search contacts…"
        searchFn={(r, q) =>
          `${r.first_name} ${r.last_name} ${r.email ?? ""} ${r.customer_name}`.toLowerCase().includes(q)
        }
        onRowClick={openEdit}
        emptyTitle="No contacts yet"
        emptyBody="Add a contact to start tracking relationships."
      />

      {draft && (
        <Drawer
          title={editingId == null ? "Add Contact" : "Edit Contact"}
          onClose={() => setDraft(null)}
          footer={
            <>
              <div>
                {editingId != null && (
                  <button className="btn btn-danger" onClick={handleDelete}>
                    Delete
                  </button>
                )}
              </div>
              <div className="flex gap-8">
                <button className="btn btn-secondary" onClick={() => setDraft(null)}>
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  disabled={saving || !draft.first_name || !draft.customer_id}
                  onClick={handleSave}
                >
                  {saving ? "Saving…" : "Save"}
                </button>
              </div>
            </>
          }
        >
          <RecordForm
            fields={fields}
            values={draft as Record<string, unknown>}
            onChange={(k, v) => setDraft((d) => ({ ...d, [k]: v }))}
          />
        </Drawer>
      )}
    </>
  );
}
