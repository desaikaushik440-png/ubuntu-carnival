
import { useEffect, useState } from "react";
import "./Leaderboard.css";

export default function CommitteePortal() {
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(
    () => localStorage.getItem("ubuntu-leaderboard-token") || ""
  );
  const [colleges, setColleges] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    collegeName: "",
    registrationPoints: 0,
    verifiedEventPoints: 0,
    penaltyPoints: 0,
    notes: ""
  });

  async function loadScores(authToken = token) {
    const response = await fetch("/api/leaderboard?view=committee", {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Could not load committee scores");
    }

    setColleges(result.colleges || []);
  }

  useEffect(() => {
    if (token) {
      loadScores(token).catch((e) => {
        setError(e.message);
        localStorage.removeItem("ubuntu-leaderboard-token");
        setToken("");
      });
    }
  }, []);

  async function login(e) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Login failed");
      }

      localStorage.setItem("ubuntu-leaderboard-token", result.token);
      setToken(result.token);
      setPassword("");
      await loadScores(result.token);
    } catch (e) {
      setError(e.message);
    }
  }

  async function saveScore(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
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
        throw new Error(result.error || "Unable to save score");
      }

      await loadScores(token);
      setMessage(`Saved scores for ${form.collegeName}.`);
      setForm({
        collegeName: "",
        registrationPoints: 0,
        verifiedEventPoints: 0,
        penaltyPoints: 0,
        notes: ""
      });
    } catch (e) {
      setError(e.message);
    }
  }

  function logout() {
    localStorage.removeItem("ubuntu-leaderboard-token");
    setToken("");
    setColleges([]);
    setMessage("");
  }

  return (
    <main className="leaderboard committee-portal">
      <header className="lb-header">
        <a href="/" className="lb-logo">UBUNTU <span>26</span></a>
        <div className="lb-actions">
          <span className="lb-live">COMMITTEE ACCESS</span>
          <a className="lb-committee-link" href="/leaderboard">
            Public leaderboard ↗
          </a>
          {token && <button onClick={logout}>Sign out</button>}
        </div>
      </header>

      <section className="lb-hero">
        <p>UBUNTU CARNIVAL 2026 · AUTHORISED PERSONNEL</p>
        <h1>THE SCORE<br /><em>CONTROL ROOM.</em></h1>
        <p>Verify results. Update standings. Keep every point accountable.</p>
      </section>

      {error && <p className="lb-error">{error}</p>}
      {message && <p className="lb-success">{message}</p>}

      {!token ? (
        <section className="lb-section">
          <div className="lb-title">
            <div>
              <small>RESTRICTED AREA</small>
              <h2>COMMITTEE SIGN IN</h2>
            </div>
          </div>
          <form className="lb-login committee-login" onSubmit={login}>
            <input
              type="password"
              placeholder="Committee password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Sign in ↗</button>
          </form>
        </section>
      ) : (
        <>
          <section className="lb-section">
            <div className="lb-title">
              <div>
                <small>AUTHORISED EDITING</small>
                <h2>VERIFY SCORES</h2>
              </div>
              <strong>{colleges.length} COLLEGES</strong>
            </div>

            <form className="lb-score-form" onSubmit={saveScore}>
              <label>College name
                <input
                  required
                  value={form.collegeName}
                  onChange={(e) =>
                    setForm({ ...form, collegeName: e.target.value })
                  }
                />
              </label>

              <label>Registration points
                <input
                  type="number"
                  required
                  value={form.registrationPoints}
                  onChange={(e) =>
                    setForm({ ...form, registrationPoints: e.target.value })
                  }
                />
              </label>

              <label>Verified event points
                <input
                  type="number"
                  required
                  value={form.verifiedEventPoints}
                  onChange={(e) =>
                    setForm({ ...form, verifiedEventPoints: e.target.value })
                  }
                />
              </label>

              <label>Penalty points (use a negative number)
                <input
                  type="number"
                  required
                  max="0"
                  value={form.penaltyPoints}
                  onChange={(e) =>
                    setForm({ ...form, penaltyPoints: e.target.value })
                  }
                />
              </label>

              <label>Verification notes
                <input
                  value={form.notes}
                  onChange={(e) =>
                    setForm({ ...form, notes: e.target.value })
                  }
                />
              </label>

              <button type="submit">Save verified score ↗</button>
            </form>
          </section>

          <section className="lb-section">
            <div className="lb-title">
              <div>
                <small>INTERNAL VIEW</small>
                <h2>COLLEGE SCORE REGISTER</h2>
              </div>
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
                    <th>EDIT</th>
                  </tr>
                </thead>
                <tbody>
                  {colleges.map((c, i) => (
                    <tr key={c.collegeName}>
                      <td>{String(i + 1).padStart(2, "0")}</td>
                      <td>{c.collegeName}</td>
                      <td>{c.registrationPoints}</td>
                      <td>{c.verifiedEventPoints}</td>
                      <td>{c.penaltyPoints}</td>
                      <td className="lb-total">
                        {c.totalPoints.toLocaleString("en-IN")}
                      </td>
                      <td>
                        <button onClick={() => setForm({
                          collegeName: c.collegeName,
                          registrationPoints: c.registrationPoints,
                          verifiedEventPoints: c.verifiedEventPoints,
                          penaltyPoints: c.penaltyPoints,
                          notes: c.notes || ""
                        })}>
                          Select
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!colleges.length && (
                    <tr>
                      <td colSpan="7">No college scores have been entered yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      <footer className="lb-footer">
        UBUNTU CARNIVAL 2026 · COMMITTEE CONTROL ROOM
      </footer>
    </main>
  );
}
