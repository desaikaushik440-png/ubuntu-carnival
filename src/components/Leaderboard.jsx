
import { useEffect, useState } from "react";
import "./Leaderboard.css";

export default function Leaderboard() {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [token, setToken] = useState(
    () => localStorage.getItem("ubuntu-leaderboard-token") || ""
  );
  const [password, setPassword] = useState("");
  const [editor, setEditor] = useState(false);
  const [form, setForm] = useState({
    collegeName: "",
    registrationPoints: 0,
    verifiedEventPoints: 0,
    penaltyPoints: 0,
    notes: ""
  });

  async function loadScores() {
    try {
      const response = await fetch("/api/leaderboard");
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not load scores");
      setColleges(result.colleges || []);
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadScores();
    const timer = setInterval(loadScores, 30000);
    return () => clearInterval(timer);
  }, []);

  async function login(e) {
    e.preventDefault();
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    const result = await response.json();
    if (!response.ok) {
      setError(result.error || "Login failed");
      return;
    }
    localStorage.setItem("ubuntu-leaderboard-token", result.token);
    setToken(result.token);
    setEditor(true);
    setPassword("");
    setError("");
  }

  async function saveScore(e) {
    e.preventDefault();
    const response = await fetch("/api/leaderboard", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        ...form,
        registrationPoints: Number(form.registrationPoints),
        verifiedEventPoints: Number(form.verifiedEventPoints),
        penaltyPoints: Number(form.penaltyPoints)
      })
    });
    const result = await response.json();
    if (!response.ok) {
      setError(result.error || "Unable to save score");
      return;
    }
    setForm({
      collegeName: "",
      registrationPoints: 0,
      verifiedEventPoints: 0,
      penaltyPoints: 0,
      notes: ""
    });
    await loadScores();
  }

  const ranked = colleges
    .filter(c => c.collegeName.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.totalPoints - a.totalPoints);

  const podium = ranked.slice(0, 3);

  return (
    <main className="leaderboard">
      <header className="lb-header">
        <a href="/" className="lb-logo">UBUNTU <span>26</span></a>
        <div className="lb-actions">
          <span className="lb-live">● LIVE STANDINGS</span>
          <button onClick={loadScores}>↻ Refresh</button>
         <a href="/committee" className="lb-committee-link">
  Committee Portal ↗
</a>
          {editor === "login" && (
            <form onSubmit={login} className="lb-login">
              <input
                type="password"
                placeholder="Committee password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button type="submit">Sign in</button>
            </form>
          )}
          {editor === true && (
            <button onClick={() => {
              localStorage.removeItem("ubuntu-leaderboard-token");
              setToken("");
              setEditor(false);
            }}>Exit editor</button>
          )}
        </div>
      </header>

      <section className="lb-hero">
        <p>11 — 12 DECEMBER 2026 · PATKAR VARDE COLLEGE</p>
        <h1>THE COLLEGE<br /><em>SHOWDOWN.</em></h1>
        <p>Every performance counts. Every point matters.</p>
      </section>

      {error && <p className="lb-error">{error}</p>}

      <section className="lb-section">
        <div className="lb-title">
          <div>
            <small>THE CONTENDERS</small>
            <h2>THE PODIUM</h2>
          </div>
          <strong>{colleges.length} COLLEGES</strong>
        </div>
        <div className="lb-podium">
          {[podium[1], podium[0], podium[2]].map((college, i) => (
            <article className={`lb-podium-card p${[2, 1, 3][i]}`} key={i}>
              <small>RANK 0{[2, 1, 3][i]}</small>
              <h3>{college?.collegeName || "Awaiting contender"}</h3>
              <strong>
  {["2nd PLACE", "1st PLACE", "3rd PLACE"][i]}
</strong>
              <span>COLLEGE RANKING</span>
            </article>
          ))}
        </div>
      </section>

      <section className="lb-section">
        <div className="lb-title">
          <div>
            <small>OFFICIAL RESULTS</small>
            <h2>FULL STANDINGS</h2>
          </div>
          <input
            placeholder="Search college..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="lb-table-wrap">
          <table>
            <thead>
              <tr>
                <th>RANK</th>
                <th>COLLEGE</th>
                <th>REGISTRATION</th>
                <th>EVENT POINTS</th>
                <th>PENALTIES</th>
                <th>TOTAL</th>
                {editor === true && <th>EDIT</th>}
              </tr>
            </thead>
            <tbody>
              {ranked.map((c, i) => (
                <tr key={c.collegeName}>
                  <td>{String(i + 1).padStart(2, "0")}</td>
                  <td>{c.collegeName}</td>
                  <td>{c.registrationPoints}</td>
                  <td>{c.verifiedEventPoints}</td>
                  <td>{c.penaltyPoints}</td>
                  <td className="lb-total">{c.totalPoints.toLocaleString("en-IN")}</td>
                  {editor === true && (
                    <td>
                      <button onClick={() => setForm({
                        collegeName: c.collegeName,
                        registrationPoints: c.registrationPoints,
                        verifiedEventPoints: c.verifiedEventPoints,
                        penaltyPoints: c.penaltyPoints,
                        notes: c.notes || ""
                      })}>Select</button>
                    </td>
                  )}
                </tr>
              ))}
              {!ranked.length && (
                <tr>
                  <td colSpan={editor === true ? 7 : 6}>
                    {loading ? "Loading scores..." : "No college scores have been added yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {editor === true && (
        <section className="lb-section">
          <div className="lb-title">
            <div><small>COMMITTEE ONLY</small><h2>VERIFY SCORES</h2></div>
          </div>
          <form className="lb-score-form" onSubmit={saveScore}>
            <label>College name
              <input required value={form.collegeName}
                onChange={e => setForm({...form, collegeName: e.target.value})} />
            </label>
            <label>Registration points
              <input type="number" required value={form.registrationPoints}
                onChange={e => setForm({...form, registrationPoints: e.target.value})} />
            </label>
            <label>Verified event points
              <input type="number" required value={form.verifiedEventPoints}
                onChange={e => setForm({...form, verifiedEventPoints: e.target.value})} />
            </label>
            <label>Penalty points (negative)
              <input type="number" required value={form.penaltyPoints}
                onChange={e => setForm({...form, penaltyPoints: e.target.value})} />
            </label>
            <label>Verification notes
              <input value={form.notes}
                onChange={e => setForm({...form, notes: e.target.value})} />
            </label>
            <button type="submit">Save verified score ↗</button>
          </form>
        </section>
      )}

      <section className="lb-section lb-rules">
        <small>THE OFFICIAL RULEBOOK</small>
        <h2>HOW POINTS WORK</h2>
        <div className="lb-rule-grid">
          <article><h3>Registration</h3><p>Flagship: 500 / 400</p><p>Large: 300 / 100</p><p>Small: 200 / 50</p><small>Pre-registration / OTSC</small></article>
          <article><h3>Podium</h3><p>Flagship: 2000 / 1600 / 1200</p><p>Large: 1000 / 800 / 600</p><p>Small: 500 / 400 / 300</p><small>1st / 2nd / 3rd</small></article>
          <article><h3>Penalties</h3><p>NPOOR: -500 / -400 / -100</p><p>NPAR: -700 / -450 / -200</p><p>NPOQ: -1000 / -600 / -300</p><small>Flagship / Large / Small</small></article>
        </div>
      </section>

      <footer className="lb-footer">UBUNTU CARNIVAL 2026 · THE SHOW MUST GO ON</footer>
    </main>
  );
}
