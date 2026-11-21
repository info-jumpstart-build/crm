import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import type { OpportunityView, Opportunity, EnumOption } from "../api/types";
import { useCollection } from "../hooks/useCollection";
import Drawer from "../components/Drawer";
import RecordForm, { type FieldDef } from "../components/RecordForm";
import { formatCurrency, formatDate } from "../lib/format";
import { stageTone } from "../lib/domainStyle";
import Badge from "../components/Badge";

function emptyOpportunity(defaultStage: number): Partial<Opportunity> {
  return { customer_id: 0, name: "", stage_id: defaultStage, amount: undefined, close_date: undefined };
}

export default function Opportunities() {
  const { data, reload } = useCollection<OpportunityView>("/api/opportunity", ["Opportunity"]);
  const navigate = useNavigate();
  const [stages, setStages] = useState<EnumOption[]>([]);
  const [customerOptions, setCustomerOptions] = useState<EnumOption[]>([]);
  const [draft, setDraft] = useState<Partial<Opportunity> | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get<EnumOption[]>("/api/opportunitystage/enum").then(setStages).catch(console.error);
    api.get<EnumOption[]>("/api/customer/enum").then(setCustomerOptions).catch(console.error);
  }, []);

  const grouped = useMemo(() => {
    const map = new Map<number, OpportunityView[]>();
    for (const o of data ?? []) {
      const list = map.get(o.stage_id) ?? [];
      list.push(o);
      map.set(o.stage_id, list);
    }
    return map;
  }, [data]);

  const totalOpen = (data ?? [])
    .filter((o) => !/won|lost/i.test(o.stage_name))
    .reduce((sum, o) => sum + Number(o.amount ?? 0), 0);

  const fields: FieldDef[] = [
    { key: "name", label: "Opportunity Name", kind: "text", required: true },
    { key: "customer_id", label: "Customer", kind: "select", options: customerOptions, required: true },
    { key: "stage_id", label: "Stage", kind: "select", options: stages, required: true },
    { key: "amount", label: "Amount", kind: "number" },
    { key: "close_date", label: "Close Date", kind: "date" },
  ];

  function openAdd() {
    setEditingId(null);
    setDraft(emptyOpportunity(stages[0]?.id ?? 0));
  }

  function openEdit(row: OpportunityView) {
    setEditingId(row.id);
    setDraft({ ...row });
  }

  async function handleSave() {
    if (!draft) return;
    setSaving(true);
    try {
      if (editingId == null) {
        await api.post("/api/opportunity", draft);
      } else {
        await api.put(`/api/opportunity/${editingId}`, draft);
      }
      setDraft(null);
      reload();
    } catch (err) {
      console.error(err);
      window.alert("Could not save opportunity.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (editingId == null) return;
    if (!window.confirm("Delete this opportunity?")) return;
    try {
      await api.del(`/api/opportunity/${editingId}`);
      setDraft(null);
      reload();
    } catch (err) {
      console.error(err);
      window.alert("Could not delete opportunity.");
    }
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Pipeline</h1>
          <div className="page-subtitle">
            {data ? `${data.length} opportunities · ${formatCurrency(totalOpen)} open` : "Loading…"}
          </div>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Add Opportunity
        </button>
      </div>

      {data === null ? (
        <div className="center-pad">
          <div className="spinner" />
        </div>
      ) : (
        <div className="kanban">
          {stages.map((stage) => {
            const items = grouped.get(stage.id) ?? [];
            const stageTotal = items.reduce((sum, o) => sum + Number(o.amount ?? 0), 0);
            return (
              <div className="kanban-col" key={stage.id}>
                <div className="kanban-col-header">
                  <span className="kanban-col-title">
                    <Badge tone={stageTone(stage.rwkString)}>{stage.rwkString}</Badge>
                  </span>
                  <span className="kanban-col-count">{items.length}</span>
                </div>
                <div className="kanban-col-total">{formatCurrency(stageTotal)}</div>
                {items.map((o) => (
                  <div className="kanban-card" key={o.id} onClick={() => openEdit(o)}>
                    <div className="kanban-card-title">{o.name}</div>
                    <div className="kanban-card-amount">{formatCurrency(o.amount)}</div>
                    <div className="kanban-card-meta">
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/customers/${o.customer_id}`);
                        }}
                        style={{ fontWeight: 600, color: "var(--text-muted)" }}
                      >
                        {o.customer_name}
                      </span>
                      <span>{formatDate(o.close_date)}</span>
                    </div>
                  </div>
                ))}
                {items.length === 0 && (
                  <div style={{ fontSize: 12, color: "var(--text-faint)", textAlign: "center", padding: "12px 0" }}>
                    No deals
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {draft && (
        <Drawer
          title={editingId == null ? "Add Opportunity" : "Edit Opportunity"}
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
                  disabled={saving || !draft.name || !draft.customer_id}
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
