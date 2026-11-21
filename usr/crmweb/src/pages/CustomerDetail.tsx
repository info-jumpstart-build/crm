import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { api } from "../api/client";
import type { Customer, ContactView, OpportunityView, ActivityView } from "../api/types";
import Badge from "../components/Badge";
import Avatar from "../components/Avatar";
import Drawer from "../components/Drawer";
import RecordForm, { type FieldDef } from "../components/RecordForm";
import { formatCurrency, formatDate, timeAgo } from "../lib/format";
import { stageTone, activityIcon, activityTone } from "../lib/domainStyle";

const FIELDS: FieldDef[] = [
  { key: "name", label: "Company Name", kind: "text", required: true },
  { key: "industry", label: "Industry", kind: "text" },
  { key: "annual_revenue", label: "Annual Revenue", kind: "number" },
  { key: "created_date", label: "Created Date", kind: "date" },
];

export default function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const customerId = Number(id);

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [contacts, setContacts] = useState<ContactView[] | null>(null);
  const [opportunities, setOpportunities] = useState<OpportunityView[] | null>(null);
  const [activities, setActivities] = useState<ActivityView[] | null>(null);
  const [tab, setTab] = useState<"contacts" | "opportunities" | "activity">("opportunities");
  const [editDraft, setEditDraft] = useState<Customer | null>(null);
  const [saving, setSaving] = useState(false);

  async function loadAll() {
    const [cust, contactList, oppList] = await Promise.all([
      api.get<Customer>(`/api/customer/${customerId}`),
      api.get<ContactView[]>(`/api/customer/${customerId}/contact_customer`),
      api.get<OpportunityView[]>(`/api/customer/${customerId}/opportunity_customer`),
    ]);
    setCustomer(cust);
    setContacts(contactList);
    setOpportunities(oppList);

    const activityLists = await Promise.all(
      contactList.map((c) => api.get<ActivityView[]>(`/api/contact/${c.id}/activity_contact`)),
    );
    const merged = activityLists.flat().sort((a, b) => (a.activity_date < b.activity_date ? 1 : -1));
    setActivities(merged);
  }

  useEffect(() => {
    setCustomer(null);
    setContacts(null);
    setOpportunities(null);
    setActivities(null);
    loadAll().catch((err) => console.error(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customerId]);

  async function handleSave() {
    if (!editDraft) return;
    setSaving(true);
    try {
      await api.put(`/api/customer/${customerId}`, editDraft);
      setEditDraft(null);
      loadAll();
    } catch (err) {
      console.error(err);
      window.alert("Could not save customer.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this customer? This cannot be undone.")) return;
    try {
      await api.del(`/api/customer/${customerId}`);
      navigate("/customers");
    } catch (err) {
      console.error(err);
      window.alert("Could not delete customer.");
    }
  }

  if (!customer) {
    return (
      <div className="center-pad">
        <div className="spinner" />
      </div>
    );
  }

  const openPipeline = (opportunities ?? []).filter((o) => !/won|lost/i.test(o.stage_name));
  const openValue = openPipeline.reduce((sum, o) => sum + Number(o.amount ?? 0), 0);
  const wonValue = (opportunities ?? [])
    .filter((o) => /won/i.test(o.stage_name))
    .reduce((sum, o) => sum + Number(o.amount ?? 0), 0);

  return (
    <>
      <div style={{ marginBottom: 18 }}>
        <Link to="/customers" style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 600 }}>
          ← Customers
        </Link>
      </div>

      <div className="card card-pad" style={{ marginBottom: 20 }}>
        <div className="flex items-center justify-between" style={{ flexWrap: "wrap", gap: 16 }}>
          <div className="flex items-center gap-16">
            <Avatar name={customer.name} size={52} />
            <div>
              <h1 style={{ fontSize: 22 }}>{customer.name}</h1>
              <div className="flex items-center gap-8 mt-8">
                {customer.industry && <span className="badge badge-slate">{customer.industry}</span>}
                <span style={{ fontSize: 12.5, color: "var(--text-faint)" }}>Customer since {formatDate(customer.created_date)}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-8">
            <button className="btn btn-secondary" onClick={() => setEditDraft(customer)}>
              Edit
            </button>
            <button className="btn btn-danger" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </div>

        <div className="divider" />

        <div className="flex gap-16" style={{ flexWrap: "wrap" }}>
          <div>
            <div className="stat-label">Annual Revenue</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{formatCurrency(customer.annual_revenue)}</div>
          </div>
          <div>
            <div className="stat-label">Open Pipeline</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, color: "var(--primary-text)" }}>
              {formatCurrency(openValue)}
            </div>
          </div>
          <div>
            <div className="stat-label">Won To Date</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, color: "var(--success)" }}>{formatCurrency(wonValue)}</div>
          </div>
          <div>
            <div className="stat-label">Contacts</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{contacts?.length ?? 0}</div>
          </div>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === "opportunities" ? "active" : ""}`} onClick={() => setTab("opportunities")}>
          Opportunities ({opportunities?.length ?? 0})
        </button>
        <button className={`tab-btn ${tab === "contacts" ? "active" : ""}`} onClick={() => setTab("contacts")}>
          Contacts ({contacts?.length ?? 0})
        </button>
        <button className={`tab-btn ${tab === "activity" ? "active" : ""}`} onClick={() => setTab("activity")}>
          Activity
        </button>
      </div>

      {tab === "opportunities" && (
        <div className="table-wrap">
          {(opportunities ?? []).length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">No opportunities</div>
              <div>This account has no opportunities yet.</div>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Stage</th>
                  <th className="num">Amount</th>
                  <th>Close Date</th>
                </tr>
              </thead>
              <tbody>
                {opportunities!.map((o) => (
                  <tr key={o.id}>
                    <td style={{ fontWeight: 600 }}>{o.name}</td>
                    <td>
                      <Badge tone={stageTone(o.stage_name)}>{o.stage_name}</Badge>
                    </td>
                    <td className="num">{formatCurrency(o.amount)}</td>
                    <td className="muted">{formatDate(o.close_date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === "contacts" && (
        <div className="table-wrap">
          {(contacts ?? []).length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">No contacts</div>
              <div>Add a contact for this account.</div>
            </div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Title</th>
                  <th>Email</th>
                  <th>Phone</th>
                </tr>
              </thead>
              <tbody>
                {contacts!.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="flex items-center gap-12">
                        <Avatar name={`${c.first_name} ${c.last_name}`} size={28} />
                        <span style={{ fontWeight: 600 }}>
                          {c.first_name} {c.last_name}
                        </span>
                      </div>
                    </td>
                    <td className="muted">{c.title || "—"}</td>
                    <td className="muted">{c.email || "—"}</td>
                    <td className="muted">{c.phone || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === "activity" && (
        <div className="card card-pad">
          {activities === null ? (
            <div className="center-pad">
              <div className="spinner" />
            </div>
          ) : activities.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">No activity yet</div>
              <div>Calls, emails, and meetings logged with this account's contacts will show up here.</div>
            </div>
          ) : (
            <div className="timeline">
              {activities.map((a) => (
                <div className="timeline-item" key={a.id}>
                  <div
                    className="timeline-icon"
                    style={{ background: `var(--${activityTone(a.activity_type_name)}-light)`, color: `var(--${activityTone(a.activity_type_name)})` }}
                  >
                    {activityIcon(a.activity_type_name)}
                  </div>
                  <div className="timeline-body">
                    <div className="timeline-top">
                      <span className="timeline-title">
                        {a.activity_type_name} · {a.contact_first_name} {a.contact_last_name}
                      </span>
                      <span className="timeline-date">{timeAgo(a.activity_date)}</span>
                    </div>
                    {a.notes && <div className="timeline-notes">{a.notes}</div>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {editDraft && (
        <Drawer
          title="Edit Customer"
          onClose={() => setEditDraft(null)}
          footer={
            <>
              <button className="btn btn-secondary" onClick={() => setEditDraft(null)}>
                Cancel
              </button>
              <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
                {saving ? "Saving…" : "Save Changes"}
              </button>
            </>
          }
        >
          <RecordForm
            fields={FIELDS}
            values={editDraft as unknown as Record<string, unknown>}
            onChange={(k, v) => setEditDraft((d) => (d ? { ...d, [k]: v } : d))}
          />
        </Drawer>
      )}
    </>
  );
}
