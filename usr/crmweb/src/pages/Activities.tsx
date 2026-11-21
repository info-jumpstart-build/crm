import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import type { ActivityView, Activity, EnumOption } from "../api/types";
import { useCollection } from "../hooks/useCollection";
import Drawer from "../components/Drawer";
import RecordForm, { type FieldDef } from "../components/RecordForm";
import { formatDate, timeAgo } from "../lib/format";
import { activityIcon, activityTone } from "../lib/domainStyle";

function emptyActivity(defaultType: number): Partial<Activity> {
  return { contact_id: 0, activity_type_id: defaultType, notes: "", activity_date: new Date().toISOString().slice(0, 10) };
}

export default function Activities() {
  const { data, reload } = useCollection<ActivityView>("/api/activity", ["Activity"]);
  const navigate = useNavigate();
  const [contactOptions, setContactOptions] = useState<EnumOption[]>([]);
  const [typeOptions, setTypeOptions] = useState<EnumOption[]>([]);
  const [draft, setDraft] = useState<Partial<Activity> | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [filterType, setFilterType] = useState<number | "all">("all");

  useEffect(() => {
    api.get<EnumOption[]>("/api/contact/enum").then(setContactOptions).catch(console.error);
    api.get<EnumOption[]>("/api/activitytype/enum").then(setTypeOptions).catch(console.error);
  }, []);

  const sorted = useMemo(() => {
    if (!data) return null;
    const filtered = filterType === "all" ? data : data.filter((a) => a.activity_type_id === filterType);
    return [...filtered].sort((a, b) => (a.activity_date < b.activity_date ? 1 : -1));
  }, [data, filterType]);

  const fields: FieldDef[] = [
    { key: "contact_id", label: "Contact", kind: "select", options: contactOptions, required: true },
    { key: "activity_type_id", label: "Type", kind: "select", options: typeOptions, required: true },
    { key: "activity_date", label: "Date", kind: "date", required: true },
    { key: "notes", label: "Notes", kind: "textarea", placeholder: "What happened?" },
  ];

  function openAdd() {
    setEditingId(null);
    setDraft(emptyActivity(typeOptions[0]?.id ?? 0));
  }

  function openEdit(row: ActivityView) {
    setEditingId(row.id);
    setDraft({ ...row });
  }

  async function handleSave() {
    if (!draft) return;
    setSaving(true);
    try {
      if (editingId == null) {
        await api.post("/api/activity", draft);
      } else {
        await api.put(`/api/activity/${editingId}`, draft);
      }
      setDraft(null);
      reload();
    } catch (err) {
      console.error(err);
      window.alert("Could not save activity.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (editingId == null) return;
    if (!window.confirm("Delete this activity?")) return;
    try {
      await api.del(`/api/activity/${editingId}`);
      setDraft(null);
      reload();
    } catch (err) {
      console.error(err);
      window.alert("Could not delete activity.");
    }
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Activities</h1>
          <div className="page-subtitle">Calls, emails, meetings, and notes across every contact.</div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Log Activity
        </button>
      </div>

      <div className="flex items-center gap-8" style={{ marginBottom: 16 }}>
        <button className={`btn btn-sm ${filterType === "all" ? "btn-primary" : "btn-secondary"}`} onClick={() => setFilterType("all")}>
          All
        </button>
        {typeOptions.map((t) => (
          <button
            key={t.id}
            className={`btn btn-sm ${filterType === t.id ? "btn-primary" : "btn-secondary"}`}
            onClick={() => setFilterType(t.id)}
          >
            {t.rwkString}
          </button>
        ))}
      </div>

      <div className="card card-pad">
        {sorted === null ? (
          <div className="center-pad">
            <div className="spinner" />
          </div>
        ) : sorted.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-title">No activity logged</div>
            <div>Log a call, email, or meeting to see it here.</div>
          </div>
        ) : (
          <div className="timeline">
            {sorted.map((a) => (
              <div className="timeline-item" key={a.id} style={{ cursor: "pointer" }} onClick={() => openEdit(a)}>
                <div
                  className="timeline-icon"
                  style={{ background: `var(--${activityTone(a.activity_type_name)}-light)`, color: `var(--${activityTone(a.activity_type_name)})` }}
                >
                  {activityIcon(a.activity_type_name)}
                </div>
                <div className="timeline-body">
                  <div className="timeline-top">
                    <span className="timeline-title">
                      {a.activity_type_name} with{" "}
                      <span
                        style={{ color: "var(--primary-text)" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/customers/${a.contact_customer_id}`);
                        }}
                      >
                        {a.contact_first_name} {a.contact_last_name}
                      </span>
                    </span>
                    <span className="timeline-date" title={formatDate(a.activity_date)}>
                      {timeAgo(a.activity_date)}
                    </span>
                  </div>
                  {a.notes && <div className="timeline-notes">{a.notes}</div>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {draft && (
        <Drawer
          title={editingId == null ? "Log Activity" : "Edit Activity"}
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
                  disabled={saving || !draft.contact_id}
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
