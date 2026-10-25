
import { useEffect, useState } from "react";
import "./Leaderboard.css";

function getRankedColleges(colleges, search = "") {
  const filtered = colleges
    .filter((college) =>
      String(college.collegeName || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .sort(
      (a, b) =>
        Number(b.totalPoints || 0) - Number(a.totalPoints || 0) ||
        String(a.collegeName).localeCompare(String(b.collegeName))
    );

  return filtered.map((college, index, array) => {
    const previous = array[index - 1];

    const rank =
      index === 0
        ? 1
        : Number(college.totalPoints || 0) ===
            Number(previous.totalPoints || 0)
          ? previous.rank
          : index + 1;

    return { ...college, rank };
  });
}

export default function Leaderboard() {
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  async function loadScores() {
    try {
      const response = await fetch("/api/leaderboard", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to load standings.");
      }

      setColleges(result.colleges || []);
      setLastUpdated(new Date());
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load standings.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadScores();

    const timer = window.setInterval(loadScores, 30000);

    return () => window.clearInterval(timer);
  }, []);

  const ranked = getRankedColleges(colleges, search);

  const firstPlace = ranked.find((college) => college.rank === 1);
  const secondPlace = ranked.find((college) => college.rank === 2);
  const thirdPlace = ranked.find((college) => college.rank === 3);

  const podium = [
    { college: secondPlace, rank: 2, position: "p2", label: "RUNNER-UP" },
    { college: firstPlace, rank: 1, position: "p1", label: "CHAMPION" },
    { college: thirdPlace, rank: 3, position: "p3", label: "THIRD PLACE" },
  ];

  return (
    <main className="leaderboard">
      <header className="lb-header">
        <a href="/" className="lb-logo" aria-label="Ubuntu Carnival home">
          UBUNTU <span>26</span>
        </a>

        <div className="lb-actions">
          <span className="lb-live">
            <span className="lb-live-dot" />
            LIVE STANDINGS
          </span>

          <button
            type="button"
            className="lb-refresh"
            onClick={loadScores}
            disabled={loading}
          >
            {loading ? "Loading..." : "↻ Refresh"}
          </button>
        </div>
      </header>

      <section className="lb-hero">
        <div className="lb-hero-glow" />

        <p className="lb-eyebrow">
          11 — 12 DECEMBER 2026 <span>·</span> PATKAR VARDE COLLEGE
        </p>

        <h1>
          THE COLLEGE
          <br />
          <em>SHOWDOWN.</em>
        </h1>

        <p className="lb-hero-subtitle">
          Every performance counts. Every point matters.
        </p>

        <div className="lb-hero-bottom">
          <span>INTER-COLLEGE CHAMPIONSHIP</span>
          <span>THE RACE IS ON ↘</span>
        </div>
      </section>

      {error && (
        <div className="lb-error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={loadScores}>
            Try again
          </button>
        </div>
      )}

      <section className="lb-section lb-podium-section">
        <div className="lb-section-heading">
          <div>
            <span className="lb-section-kicker">THE CONTENDERS</span>
            <h2>THE PODIUM</h2>
            <p className="lb-section-description">
              The colleges leading the showdown.
            </p>
          </div>

          <div className="lb-college-count">
            <strong>{colleges.length.toString().padStart(2, "0")}</strong>
            <span>COLLEGES</span>
          </div>
        </div>

        <div className="lb-podium">
          {podium.map(({ college, rank, position, label }) => (
            <article
              className={`lb-podium-card ${position}`}
              key={rank}
            >
              <div className="lb-podium-topline">
                <span>RANK {String(rank).padStart(2, "0")}</span>
                <span className="lb-medal">
                  {rank === 1 ? "✦" : rank === 2 ? "◆" : "◇"}
                </span>
              </div>

              <div className="lb-podium-content">
                <span className="lb-podium-label">{label}</span>

                <h3>
                  {college?.collegeName || "Awaiting contender"}
                </h3>

                <p>
                  {college
                    ? "Currently on the leaderboard"
                    : "Your college could be next"}
                </p>
              </div>

              <div className="lb-podium-base">
                <span>UBUNTU CARNIVAL 2026</span>
                <span>{String(rank).padStart(2, "0")}</span>
              </div>
            </article>
          ))}
        </div>

        {ranked.length > 0 && (
          <p className="lb-tie-note">
            Colleges with equal scores share the same rank.
          </p>
        )}
      </section>

      <section className="lb-section lb-standings-section">
        <div className="lb-section-heading lb-standings-heading">
          <div>
            <span className="lb-section-kicker">OFFICIAL RESULTS</span>
            <h2>THE STANDINGS</h2>
            <p className="lb-section-description">
              Follow your college's position in the competition.
            </p>
          </div>

          <label className="lb-search">
            <span className="lb-search-icon">⌕</span>
            <input
              type="search"
              placeholder="Search your college..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search colleges"
            />
          </label>
        </div>

        <div className="lb-table-wrap">
          <table className="lb-standings-table">
            <thead>
              <tr>
                <th scope="col">RANK</th>
                <th scope="col">COLLEGE</th>
                <th scope="col">POSITION</th>
              </tr>
            </thead>

            <tbody>
              {ranked.map((college) => (
                <tr
                  key={college.collegeName}
                  className={college.rank === 1 ? "lb-first-place-row" : ""}
                >
                  <td>
                    <span className="lb-rank-number">
                      {String(college.rank).padStart(2, "0")}
                    </span>
                  </td>

                  <td className="lb-college-name">
                    {college.collegeName}
                  </td>

                  <td>
                    <span
                      className={`lb-position-tag ${
                        college.rank === 1
                          ? "is-first"
                          : college.rank <= 3
                            ? "is-podium"
                            : ""
                      }`}
                    >
                      {college.rank === 1
                        ? "LEADING"
                        : college.rank === 2
                          ? "RUNNER-UP"
                          : college.rank === 3
                            ? "TOP THREE"
                            : "CONTENDER"}
                    </span>
                  </td>
                </tr>
              ))}

              {!ranked.length && (
                <tr>
                  <td colSpan={3} className="lb-empty">
                    {loading
                      ? "Loading the standings..."
                      : search
                        ? "No colleges match your search."
                        : "The standings are waiting for their first contenders."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="lb-table-footer">
          <span>RANKINGS UPDATE AUTOMATICALLY</span>
          <span>
            {lastUpdated
              ? `LAST UPDATED ${lastUpdated.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`
              : "WAITING FOR DATA"}
          </span>
        </div>
      </section>

      <section className="lb-closing">
        <span className="lb-section-kicker">ONE CAMPUS. MANY CONTENDERS.</span>
        <h2>
          MAKE YOUR
          <br />
          <em>COLLEGE COUNT.</em>
        </h2>
        <p>The competition is on. The next name on the podium could be yours.</p>
      </section>

      <footer className="lb-footer">
        <a href="/" className="lb-logo">
          UBUNTU <span>26</span>
        </a>

        <p>UBUNTU CARNIVAL 2026 · THE SHOW MUST GO ON</p>

        <a href="#top" onClick={(event) => {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}>
          BACK TO TOP ↑
        </a>
      </footer>
    </main>
  );
}
