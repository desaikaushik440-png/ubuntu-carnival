import { requireAuth } from "./_lib/auth.js";
import { sheetsClient } from "./_lib/sheets.js";

const TAB = "Leaderboard";
const HEADERS = [
  "College Name",
  "Registration Points",
  "Verified Event Points",
  "Penalty Points",
  "Notes",
  "Last Updated"
];

const number = (value) => {
  const result = Number(value ?? 0);
  return Number.isFinite(result) ? result : 0;
};

export default async function handler(req, res) {
  try {
    const { sheets, spreadsheetId } = sheetsClient();

    if (req.method === "GET") {
      const committeeView = req.query?.view === "committee";

      // Full scoring data is only available to authenticated committee members.
      if (committeeView && !requireAuth(req, res)) return;

      const result = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `${TAB}!A:F`
      });

      const rows = result.data.values || [];
      const headers = rows[0] || HEADERS;

      const colleges = rows.slice(1).map((row) => {
        const record = Object.fromEntries(
          headers.map((header, index) => [header, row[index] ?? ""])
        );

        const registrationPoints = number(record["Registration Points"]);
        const verifiedEventPoints = number(record["Verified Event Points"]);
        const penaltyPoints = number(record["Penalty Points"]);

        return {
          collegeName: String(record["College Name"] || "").trim(),
          registrationPoints,
          verifiedEventPoints,
          penaltyPoints,
          totalPoints:
            registrationPoints + verifiedEventPoints + penaltyPoints,
          notes: String(record.Notes || "")
        };
      })
      .filter((college) => college.collegeName)
      .sort((a, b) => b.totalPoints - a.totalPoints);

      if (committeeView) {
        return res.status(200).json({ colleges });
      }

      // Public visitors receive names and ranks only—no score breakdown.
      const publicColleges = colleges.map((college, index) => ({
        collegeName: college.collegeName,
        rank: index + 1
      }));

      return res.status(200).json({ colleges: publicColleges });
    }

    if (req.method === "POST") {
      if (!requireAuth(req, res)) return;

      const body = req.body || {};
      const collegeName = String(body.collegeName || "").trim();

      if (!collegeName) {
        return res.status(400).json({
          error: "College name is required."
        });
      }

      const values = [
        collegeName,
        number(body.registrationPoints),
        number(body.verifiedEventPoints),
        number(body.penaltyPoints),
        String(body.notes || ""),
        new Date().toISOString()
      ];

      const result = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `${TAB}!A:F`
      });

      const rows = result.data.values || [];

      if (!rows.length || rows[0][0] !== HEADERS[0]) {
        return res.status(500).json({
          error: "Check the column headers in the Leaderboard sheet."
        });
      }

      const index = rows.findIndex(
        (row, i) =>
          i > 0 &&
          String(row[0] || "").trim().toLowerCase() ===
            collegeName.toLowerCase()
      );

      if (index > 0) {
        await sheets.spreadsheets.values.update({
          spreadsheetId,
          range: `${TAB}!A${index + 1}:F${index + 1}`,
          valueInputOption: "USER_ENTERED",
          requestBody: { values: [values] }
        });
      } else {
        await sheets.spreadsheets.values.append({
          spreadsheetId,
          range: `${TAB}!A:F`,
          valueInputOption: "USER_ENTERED",
          insertDataOption: "INSERT_ROWS",
          requestBody: { values: [values] }
        });
      }

      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: "Method not allowed." });
  } catch (error) {
    console.error("Leaderboard API error:", error.message);
    return res.status(500).json({
      error: "Leaderboard service failed. Check Google Sheets configuration and API logs."
    });
  }
}
