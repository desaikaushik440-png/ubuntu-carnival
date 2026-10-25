import { google } from "googleapis";

export const SHEETS = {
  Events: ["Event ID", "Event Name", "Category", "Date", "Venue", "Lead", "Status", "Registration Link", "Budget"],
  Members: ["Name", "Role", "Team", "CC Code", "Email", "Phone", "Status"],
  Tasks: ["Task", "Team", "Owner", "Due Date", "Priority", "Status"],
  Budget: ["Event", "Category", "Item", "Estimated", "Actual", "Paid To", "Status"],
  Registrations: ["Timestamp", "College", "Event", "Team Name", "Contact Person", "Email", "Phone", "Payment Status"],
  CC_Codes: ["CC Code", "Meaning", "Assigned To", "Team", "Status"]
};

export function sheetsClient() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n");
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  if (!email || !privateKey || !spreadsheetId) {
    throw new Error("Google Sheets environment variables are not configured in Vercel.");
  }
  const auth = new google.auth.JWT({
    email,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"]
  });
  return { sheets: google.sheets({ version: "v4", auth }), spreadsheetId };
}

export async function readTab(sheets, spreadsheetId, tab) {
  const result = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${tab}!A:Z`
  });
  const rows = result.data.values || [];
  const headers = rows[0] || SHEETS[tab];
  return rows.slice(1).filter(row => row.some(cell => String(cell ?? "").trim() !== ""))
    .map(row => Object.fromEntries(headers.map((header, i) => [header, row[i] ?? ""])));
}

export async function appendRow(sheets, spreadsheetId, tab, values) {
  if (!SHEETS[tab]) throw new Error("Unsupported sheet.");
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${tab}!A:Z`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [SHEETS[tab].map(header => values[header] ?? "")] }
  });
}
