import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import type { CustomerView, OpportunityView, ActivityView } from "../api/types";
import { useCollection } from "../hooks/useCollection";
import StatCard from "../components/StatCard";
import Badge from "../components/Badge";
import { formatCurrency, timeAgo } from "../lib/format";
import { stageTone, activityIcon, activityTone } from "../lib/domainStyle";

export default function Dashboard() {
  const { data: customers } = useCollection<CustomerView>("/api/customer", ["Customer"]);
  const { data: opportunities } = useCollection<OpportunityView>("/api/opportunity", ["Opportunity"]);
  const { data: activities } = useCollection<ActivityView>("/api/activity", ["Activity"]);
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const opps = opportunities ?? [];
    const open = opps.filter((o) => !/won|lost/i.test(o.stage_name));
    const won = opps.filter((o) => /won/i.test(o.stage_name));
    const openValue = open.reduce((s, o) => s + Number(o.amount ?? 0), 0);
    const wonValue = won.reduce((s, o) => s + Number(o.amount ?? 0), 0);
    return { openCount: open.length, openValue, wonValue, wonCount: won.length };
  }, [opportunities]);

  const byStage = useMemo(() => {
    const map = new Map<string, { count: number; value: number }>();
    for (const o of opportunities ?? []) {
      const cur = map.get(o.stage_name) ?? { count: 0, value: 0 };
      cur.count += 1;
      cur.value += Number(o.amount ?? 0);
      map.set(o.stage_name, cur);
    }
    return Array.from(map.entries());
  }, [opportunities]);

  const maxStageValue = Math.max(1, ...byStage.map(([, v]) => v.value));

  const recentActivities = useMemo(
    () => [...(activities ?? [])].sort((a, b) => (a.activity_date < b.activity_date ? 1 : -1)).slice(0, 6),
    [activities],
  );

  const topCustomers = useMemo(() => {
    const pipelineByCustomer = new Map<number, number>();
    for (const o of opportunities ?? []) {
      if (/won|lost/i.test(o.stage_name)) continue;
      pipelineByCustomer.set(o.customer_id, (pipelineByCustomer.get(o.customer_id) ?? 0) + Number(o.amount ?? 0));
    }
    return (customers ?? [])
      .map((c) => ({ customer: c, pipeline: pipelineByCustomer.get(c.id) ?? 0 }))
      .sort((a, b) => b.pipeline - a.pipeline)
      .slice(0, 5);
  }, [customers, opportunities]);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <div className="page-subtitle">Here's how the pipeline looks today.</div>
        </div>
      </div>

      <div className="stat-grid">
        <StatCard label="Customers" value={customers ? String(customers.length) : "—"} icon="◈" tint="#4f46e5" sub="Active accounts" />
        <StatCard
          label="Open Pipeline"
          value={formatCurrency(stats.openValue)}
          icon="◆"
          tint="#2563eb"
          sub={`${stats.openCount} open opportunities`}
        />
        <StatCard
          label="Won"
          value={formatCurrency(stats.wonValue)}
          icon="✓"
          tint="#059669"
          sub={`${stats.wonCount} deals closed won`}
        />
        <StatCard
          label="Activity Logged"
          value={activities ? String(activities.length) : "—"}
          icon="☰"
          tint="#d97706"
          sub="Calls, emails, meetings & notes"
        />
      </div>

      <div className="flex gap-16" style={{ alignItems: "flex-start", flexWrap: "wrap" }}>
        <div className="card card-pad" style={{ flex: "1 1 380px" }}>
          <div className="section-title">Pipeline by Stage</div>
          {byStage.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">No opportunities yet</div>
            </div>
          ) : (
            <div className="flex-col gap-16">
              {byStage.map(([stageName, v]) => (
                <div key={stageName}>
                  <div className="flex items-center justify-between" style={{ marginBottom: 6 }}>
                    <Badge tone={stageTone(stageName)}>{stageName}</Badge>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>
                      {formatCurrency(v.value)} <span style={{ color: "var(--text-faint)", fontWeight: 500 }}>· {v.count}</span>
                    </span>
                  </div>
                  <div style={{ height: 8, background: "var(--slate-light)", borderRadius: 999 }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${(v.value / maxStageValue) * 100}%`,
                        background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
                        borderRadius: 999,
                        transition: "width 0.3s ease",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card card-pad" style={{ flex: "1 1 300px" }}>
          <div className="section-title">Top Accounts by Open Pipeline</div>
          {topCustomers.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-title">No data yet</div>
            </div>
          ) : (
            <div className="flex-col gap-12">
              {topCustomers.map(({ customer, pipeline }) => (
                <div
                  key={customer.id}
                  className="flex items-center justify-between"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(`/customers/${customer.id}`)}
                >
                  <span style={{ fontSize: 13.5, fontWeight: 600 }}>{customer.name}</span>
                  <span style={{ fontSize: 13, color: "var(--primary-text)", fontWeight: 700 }}>{formatCurrency(pipeline)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card card-pad mt-24">
        <div className="flex items-center justify-between" style={{ marginBottom: 4 }}>
          <div className="section-title" style={{ marginBottom: 0 }}>
            Recent Activity
          </div>
          <a href="#" onClick={(e) => { e.preventDefault(); navigate("/activities"); }} style={{ fontSize: 12.5, fontWeight: 600 }}>
            View all →
          </a>
        </div>
        <div className="divider" />
        {recentActivities.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-title">No activity yet</div>
          </div>
        ) : (
          <div className="timeline">
            {recentActivities.map((a) => (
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
                      {a.activity_type_name} with {a.contact_first_name} {a.contact_last_name}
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
    </>
  );
}
