import { useCallback, useEffect, useMemo, useState } from "react";
import "./CarnivalDashboard.css";

const NAV = [
  ["Overview", "◈"], ["Events", "✦"], ["Members", "♟"], ["Tasks", "☷"],
  ["Budget", "₹"], ["Registrations", "↗"], ["CC Codes", "✧"]
];
const SHEET_FOR = {
  Events: "Events", Members: "Members", Tasks: "Tasks", Budget: "Budget",
  Registrations: "Registrations", "CC Codes": "CC_Codes"
};
const FIELDS = {
  Events: ["Event ID", "Event Name", "Category", "Date", "Venue", "Lead", "Status", "Registration Link", "Budget"],
  Members: ["Name", "Role", "Team", "CC Code", "Email", "Phone", "Status"],
  Tasks: ["Task", "Team", "Owner", "Due Date", "Priority", "Status"],
  Budget: ["Event", "Category", "Item", "Estimated", "Actual", "Paid To", "Status"],
  Registrations: ["Timestamp", "College", "Event", "Team Name", "Contact Person", "Email", "Phone", "Payment Status"],
  "CC Codes": ["CC Code", "Meaning", "Assigned To", "Team", "Status"]
};
const EMPTY = { Events: [], Members: [], Tasks: [], Budget: [], Registrations: [], CC_Codes: [] };

function money(value) {
  const number = Number(String(value ?? "").replace(/[₹,\s]/g, ""));
  return Number.isFinite(number) ? number.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }) : "—";
}
function normalStatus(value) {
  const text = String(value || "Pending");
  const cls = /complete|paid|approved|active|done|confirmed/i.test(text) ? "good" :
    /hold|risk|overdue|rejected|cancel/i.test(text) ? "bad" : "pending";
  return <span className={`status-pill ${cls}`}>{text}</span>;
}
function valueFor(row, key) {
  return row?.[key] ?? "";
}

export default function CarnivalDashboard() {
  const [token, setToken] = useState(() => localStorage.getItem("ubuntu-dashboard-token") || "");
  const [password, setPassword] = useState("");
  const [section, setSection] = useState("Overview");
  const [data, setData] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState("");

  const api = useCallback(async (url, options = {}) => {
    const response = await fetch(url, {
      ...options,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) }
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || "Request failed.");
    return body;
  }, [token]);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true); setError("");
    try {
      const result = await api("/api/dashboard");
      setData({ ...EMPTY, ...result.data });
    } catch (err) {
      setError(err.message);
      if (/sign in|unauthorized/i.test(err.message)) {
        localStorage.removeItem("ubuntu-dashboard-token"); setToken("");
      }
    } finally { setLoading(false); }
  }, [api, token]);

  useEffect(() => { load(); }, [load]);

  async function signIn(event) {
    event.preventDefault(); setError("");
    try {
      const response = await fetch("/api/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Login failed.");
      localStorage.setItem("ubuntu-dashboard-token", body.token);
      setToken(body.token); setPassword("");
    } catch (err) { setError(err.message); }
  }
  function signOut() {
    localStorage.removeItem("ubuntu-dashboard-token"); setToken(""); setData(EMPTY);
  }
  async function saveRecord(event) {
    event.preventDefault(); setError(""); setNotice("");
    const sheet = SHEET_FOR[section];
    const record = { ...form };
    if (section === "Registrations" && !record.Timestamp) record.Timestamp = new Date().toLocaleString();
    try {
      await api("/api/dashboard", { method: "POST", body: JSON.stringify({ sheet, record }) });
      setNotice("Saved to Google Sheets successfully.");
      setShowAdd(false); setForm({});
      await load();
    } catch (err) { setError(err.message); }
  }

  const rows = useMemo(() => {
    const key = SHEET_FOR[section];
    const list = key ? (data[key] || []) : [];
    const query = search.trim().toLowerCase();
    if (!query) return list;
    return list.filter(row => Object.values(row).some(value => String(value).toLowerCase().includes(query)));
  }, [data, section, search]);

  const counts = {
    events: data.Events.length,
    members: data.Members.length,
    tasks: data.Tasks.length,
    openTasks: data.Tasks.filter(row => !/complete|done|closed/i.test(row.Status || "")).length,
    registrations: data.Registrations.length,
    budget: data.Budget.reduce((sum, row) => sum + (Number(String(row.Estimated || 0).replace(/[₹,\s]/g, "")) || 0), 0),
    actual: data.Budget.reduce((sum, row) => sum + (Number(String(row.Actual || 0).replace(/[₹,\s]/g, "")) || 0), 0)
  };

  if (!token) return (
    <main className="cc-login">
      <div className="login-card">
        <div className="brand-mark">UC<span>26</span></div>
        <p className="eyebrow">PATKAR VARDE COLLEGE · 2026</p>
        <h1>Behind the <em>Big Top.</em></h1>
        <p className="muted">Ubuntu Carnival Core Committee Dashboard</p>
        <form onSubmit={signIn} className="login-form">
          <label>Dashboard password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your committee password" required />
          {error && <p className="error-text">{error}</p>}
          <button className="primary-button" type="submit">Enter dashboard <span>↗</span></button>
        </form>
        <p className="login-foot">PRIVATE COMMITTEE ACCESS · UBUNTU CARNIVAL 2026</p>
      </div>
    </main>
  );

  return (
    <div className="cc-app">
      <aside className="cc-sidebar">
        <a className="cc-brand" href="/"><span className="brand-mark small">UC<span>26</span></span><span><b>UBUNTU</b><small>CARNIVAL 2026</small></span></a>
        <div className="side-label">COMMAND CENTRE</div>
        <nav>{NAV.map(([name, icon]) => <button key={name} className={section === name ? "nav-item active" : "nav-item"} onClick={() => { setSection(name); setSearch(""); setNotice(""); }}><span className="nav-icon">{icon}</span>{name}{section === name && <span className="nav-arrow">↗</span>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="live-dot" /> Carnival operations <b>LIVE</b><button onClick={signOut} className="signout">Sign out ↗</button></div>
      </aside>
      <main className="cc-main">
        <header className="cc-topbar"><div><span className="eyebrow">PATKAR VARDE COLLEGE / MUMBAI</span><h2>{section === "Overview" ? "Command Centre" : section}</h2></div><div className="top-actions"><span className="date-chip">11 — 12 DEC 2026</span><button className="refresh-button" onClick={load} disabled={loading}>{loading ? "Refreshing…" : "↻ Refresh"}</button></div></header>
        {error && <div className="notice error-notice">{error}</div>}
        {notice && <div className="notice success-notice">{notice}</div>}
        {section === "Overview" ? (
          <>
            <section className="welcome-banner"><div><p className="eyebrow">THE SHOW IS YOURS TO RUN</p><h1>Make some <em>noise.</em></h1><p>Your carnival. Your crew. One command centre.</p></div><div className="banner-stamp">UC<br/><b>26</b></div><div className="banner-spark">✳</div></section>
            <div className="section-heading"><div><p className="eyebrow">AT A GLANCE</p><h3>Festival pulse</h3></div><span className="muted small-copy">Synced with Google Sheets</span></div>
            <section className="metric-grid">
              <Metric label="Events" value={counts.events} note="In the lineup" symbol="✦"/>
              <Metric label="Core members" value={counts.members} note="Across all teams" symbol="♟"/>
              <Metric label="Open tasks" value={counts.openTasks} note={`${counts.tasks} tasks total`} symbol="☷"/>
              <Metric label="Registrations" value={counts.registrations} note="Across all events" symbol="↗"/>
            </section>
            <section className="overview-grid">
              <div className="panel"><div className="panel-head"><div><p className="eyebrow">WHAT'S HAPPENING</p><h3>Latest events</h3></div><button className="text-button" onClick={() => setSection("Events")}>View all ↗</button></div><DataTable rows={data.Events.slice(0, 5)} columns={["Event Name", "Date", "Lead", "Status"]} empty="Add your first event from the Events tab." /></div>
              <div className="panel budget-panel"><p className="eyebrow">MONEY ON THE MOVE</p><h3>Budget snapshot</h3><p className="muted">Estimated allocation</p><strong className="budget-number">{money(counts.budget)}</strong><div className="budget-line"><span>Actual spend</span><b>{money(counts.actual)}</b></div><div className="budget-track"><span style={{width: `${counts.budget ? Math.min(100, counts.actual / counts.budget * 100) : 0}%`}} /></div><small className="muted">{counts.budget ? Math.round(counts.actual / counts.budget * 100) : 0}% of estimated budget spent</small><button className="secondary-button full-button" onClick={() => setSection("Budget")}>Open budget ledger ↗</button></div>
            </section>
            <section className="panel"><div className="panel-head"><div><p className="eyebrow">YOUR CREW'S IDENTITIES</p><h3>CC Code spotlight</h3></div><button className="text-button" onClick={() => setSection("CC Codes")}>All codes ↗</button></div><div className="code-strip">{(data.CC_Codes || []).slice(0, 5).map((row, i) => <div className="code-tile" key={i}><span>CC / {String(i+1).padStart(2,"0")}</span><b>{row["CC Code"]}</b><small>{row.Meaning}</small></div>)}{!data.CC_Codes.length && <p className="muted">Add your CC codes in the CC Codes tab.</p>}</div></section>
          </>
        ) : (
          <section className="panel data-panel">
            <div className="panel-head"><div><p className="eyebrow">UBUNTU CARNIVAL / 2026</p><h3>{section} directory</h3><p className="muted">{rows.length} record{rows.length === 1 ? "" : "s"} · live Google Sheets data</p></div>{section !== "Overview" && <button className="primary-button compact" onClick={() => { setForm({}); setShowAdd(true); }}>＋ Add {section === "CC Codes" ? "code" : section === "Members" ? "member" : section === "Tasks" ? "task" : section === "Budget" ? "expense" : section === "Registrations" ? "registration" : "event"}</button>}</div>
            <div className="table-tools"><input value={search} onChange={e => setSearch(e.target.value)} placeholder={`Search ${section.toLowerCase()}…`} /><button className="refresh-button" onClick={load}>↻ Refresh data</button></div>
            {showAdd && <form className="record-form" onSubmit={saveRecord}><div className="form-title"><h4>Add to {section}</h4><button type="button" className="close-button" onClick={() => setShowAdd(false)}>×</button></div><div className="form-grid">{(FIELDS[section] || []).map(field => <label key={field}>{field}{/Link/i.test(field) ? <input type="url" value={form[field] || ""} onChange={e => setForm({...form, [field]: e.target.value})} placeholder="https://…" /> : /Meaning|Task|Item/i.test(field) ? <textarea value={form[field] || ""} onChange={e => setForm({...form, [field]: e.target.value})} rows="2" /> : /Status|Priority|Payment Status/i.test(field) ? <select value={form[field] || ""} onChange={e => setForm({...form, [field]: e.target.value})}><option value="">Select…</option>{(/Priority/i.test(field) ? ["Low","Medium","High","Urgent"] : /Payment/i.test(field) ? ["Pending","Paid","Failed","Waived"] : ["Planned","In Progress","Pending","Completed","Active","On Hold","Approved"]).map(x => <option key={x}>{x}</option>)}</select> : <input type={/Date/i.test(field) ? "date" : /Email/i.test(field) ? "email" : /Budget|Estimated|Actual|Phone/i.test(field) ? "text" : "text"} value={form[field] || ""} onChange={e => setForm({...form, [field]: e.target.value})} placeholder={`Enter ${field.toLowerCase()}`} required={["Event Name","Name","Task","CC Code","Event","College"].includes(field)} />}</label>)}</div><div className="form-actions"><button type="button" className="refresh-button" onClick={() => setShowAdd(false)}>Cancel</button><button className="primary-button compact" type="submit">Save to Sheets ↗</button></div></form>}
            <DataTable rows={rows} columns={FIELDS[section] || []} empty={`No ${section.toLowerCase()} yet. Use “Add” to create your first record.`} />
          </section>
        )}
        <footer className="cc-footer"><span>UBUNTU CARNIVAL 2026</span><span>THE SHOW MUST GO ON. ✳</span></footer>
      </main>
    </div>
  );
}
function Metric({ label, value, note, symbol }) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span><i>{symbol}</i></div><strong>{value}</strong><small>{note}</small></div>;
}
function DataTable({ rows, columns, empty }) {
  if (!rows?.length) return <div className="empty-state"><span>✳</span><p>{empty}</p></div>;
  return <div className="table-scroll"><table className="cc-table"><thead><tr>{columns.map(col => <th key={col}>{col}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{columns.map(col => <td key={col}>{/status|payment status/i.test(col) ? normalStatus(valueFor(row,col)) : /budget|estimated|actual/i.test(col) && valueFor(row,col) !== "" ? money(valueFor(row,col)) : /registration link/i.test(col) && valueFor(row,col) ? <a href={valueFor(row,col)} target="_blank" rel="noreferrer">Open link ↗</a> : valueFor(row,col) || <span className="muted">—</span>}</td>)}</tr>)}</tbody></table></div>;
}
