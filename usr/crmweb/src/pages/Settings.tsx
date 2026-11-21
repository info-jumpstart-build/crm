import { useState } from "react";
import { api } from "../api/client";
import type { OpportunityStageView, ActivityTypeView } from "../api/types";
import { useCollection } from "../hooks/useCollection";
import Drawer from "../components/Drawer";
import RecordForm, { type FieldDef } from "../components/RecordForm";
import Badge from "../components/Badge";
import { stageTone, activityTone, activityIcon, type BadgeTone } from "../lib/domainStyle";

const NAME_FIELD: FieldDef[] = [{ key: "name", label: "Name", kind: "text", required: true }];

function ReferencePanel({
  title,
  subtitle,
  path,
  domainName,
  toneFn,
  showIcon,
}: {
  title: string;
  subtitle: string;
  path: string;
  domainName: string;
  toneFn: (name: string) => BadgeTone;
  showIcon?: boolean;
}) {
  const { data, reload } = useCollection<OpportunityStageView | ActivityTypeView>(path, [domainName]);
  const [draft, setDraft] = useState<{ id?: number; name: string } | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!draft) return;
    setSaving(true);
    try {
      if (draft.id == null) {
        await api.post(path, { name: draft.name });
      } else {
        await api.put(`${path}/${draft.id}`, { name: draft.name });
      }
      setDraft(null);
      reload();
    } catch (err) {
      console.error(err);
      window.alert("Could not save.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!window.confirm(`Delete "${(data ?? []).find((d) => d.id === id)?.name}"?`)) return;
    try {
      await api.del(`${path}/${id}`);
      reload();
    } catch (err) {
      console.error(err);
      window.alert("Could not delete — it may still be referenced by existing records.");
    }
  }

  return (
    <div className="card card-pad" style={{ flex: 1, minWidth: 320 }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 4 }}>
        <div>
          <h3 style={{ fontSize: 15 }}>{title}</h3>
          <div className="page-subtitle" style={{ marginTop: 2 }}>
            {subtitle}
          </div>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={() => setDraft({ name: "" })}>
          + Add
        </button>
      </div>
      <div className="divider" />
      {data === null ? (
        <div className="center-pad">
          <div className="spinner" />
        </div>
      ) : data.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-title">Nothing here yet</div>
        </div>
      ) : (
        <div className="flex-col gap-8">
          {data.map((item) => (
            <div key={item.id} className="flex items-center justify-between" style={{ padding: "8px 4px" }}>
              <Badge tone={toneFn(item.name)}>
                {showIcon ? `${activityIcon(item.name)} ` : ""}
                {item.name}
              </Badge>
              <div className="flex gap-8">
                <button className="btn btn-ghost btn-sm" onClick={() => setDraft({ id: item.id, name: item.name })}>
                  Edit
                </button>
                <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {draft && (
        <Drawer
          title={draft.id == null ? `Add ${domainName === "OpportunityStage" ? "Stage" : "Activity Type"}` : "Edit"}
          onClose={() => setDraft(null)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setDraft(null)}>
                Cancel
              </button>
              <button className="btn btn-primary" disabled={saving || !draft.name} onClick={handleSave}>
                {saving ? "Saving…" : "Save"}
              </button>
            </>
          }
        >
          <RecordForm
            fields={NAME_FIELD}
            values={draft}
            onChange={(k, v) => setDraft((d) => (d ? { ...d, [k]: v } : d))}
          />
        </Drawer>
      )}
    </div>
  );
}

export default function Settings() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>Reference Data</h1>
          <div className="page-subtitle">Values used by dropdowns across the app.</div>
        </div>
      </div>

      <div className="flex gap-16" style={{ flexWrap: "wrap" }}>
        <ReferencePanel
          title="Opportunity Stages"
          subtitle="Pipeline stages, in order of use."
          path="/api/opportunitystage"
          domainName="OpportunityStage"
          toneFn={stageTone}
        />
        <ReferencePanel
          title="Activity Types"
          subtitle="Kinds of activity that can be logged with a contact."
          path="/api/activitytype"
          domainName="ActivityType"
          toneFn={activityTone}
          showIcon
        />
      </div>
    </>
  );
}
