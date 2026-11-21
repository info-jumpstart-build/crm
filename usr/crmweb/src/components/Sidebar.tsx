import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: "▦", end: true },
  { to: "/customers", label: "Customers", icon: "◈" },
  { to: "/contacts", label: "Contacts", icon: "☺" },
  { to: "/opportunities", label: "Pipeline", icon: "◆" },
  { to: "/activities", label: "Activities", icon: "☰" },
];

export default function Sidebar() {
  return (
    <aside
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        bottom: 0,
        width: "var(--sidebar-w)",
        background: "#171a2e",
        color: "#c7c9dd",
        display: "flex",
        flexDirection: "column",
        zIndex: 40,
      }}
    >
      <div style={{ padding: "20px 22px 18px", display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            background: "linear-gradient(135deg, #6366f1, #a855f7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
            fontSize: 14,
            color: "#fff",
          }}
        >
          C
        </div>
        <div>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, letterSpacing: "-0.01em" }}>Crest CRM</div>
          <div style={{ fontSize: 11, color: "#7d81a0" }}>Sales workspace</div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: "6px 12px", display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            style={({ isActive }) => ({
              display: "flex",
              alignItems: "center",
              gap: 11,
              padding: "9px 12px",
              borderRadius: 8,
              fontSize: 13.5,
              fontWeight: 600,
              textDecoration: "none",
              color: isActive ? "#fff" : "#a9acc6",
              background: isActive ? "rgba(255,255,255,0.08)" : "transparent",
            })}
          >
            <span style={{ width: 16, textAlign: "center", fontSize: 14, opacity: 0.9 }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}

        <div style={{ margin: "14px 12px 8px", fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", color: "#5c6086", textTransform: "uppercase" }}>
          Setup
        </div>
        <NavLink
          to="/settings"
          style={({ isActive }) => ({
            display: "flex",
            alignItems: "center",
            gap: 11,
            padding: "9px 12px",
            borderRadius: 8,
            fontSize: 13.5,
            fontWeight: 600,
            textDecoration: "none",
            color: isActive ? "#fff" : "#a9acc6",
            background: isActive ? "rgba(255,255,255,0.08)" : "transparent",
          })}
        >
          <span style={{ width: 16, textAlign: "center", fontSize: 14, opacity: 0.9 }}>⚙</span>
          Reference Data
        </NavLink>
      </nav>

      <div style={{ padding: 16, borderTop: "1px solid rgba(255,255,255,0.08)", fontSize: 11.5, color: "#6d7095" }}>
        Hand-built client · usr/crmweb
      </div>
    </aside>
  );
}
