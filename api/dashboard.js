import { requireAuth } from "./_lib/auth.js";
import { SHEETS, sheetsClient, readTab, appendRow } from "./_lib/sheets.js";

export default async function handler(req, res) {
  if (!requireAuth(req, res)) return;
  try {
    const { sheets, spreadsheetId } = sheetsClient();
    if (req.method === "GET") {
      const data = {};
      for (const tab of Object.keys(SHEETS)) data[tab] = await readTab(sheets, spreadsheetId, tab);
      return res.status(200).json({ data });
    }
    if (req.method === "POST") {
      const { sheet, record } = req.body || {};
      if (!SHEETS[sheet] || !record || typeof record !== "object" || Array.isArray(record)) {
        return res.status(400).json({ error: "Choose a valid sheet and provide a record." });
      }
      await appendRow(sheets, spreadsheetId, sheet, record);
      return res.status(201).json({ ok: true });
    }
    return res.status(405).json({ error: "Method not allowed." });
  } catch (error) {
    console.error("Dashboard API error:", error);
    return res.status(500).json({ error: error.message || "Could not access Google Sheets." });
  }
}
