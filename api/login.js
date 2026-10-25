import { createToken } from "./_lib/auth.js";

export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });
  const configuredPassword = process.env.DASHBOARD_PASSWORD;
  if (!configuredPassword || !process.env.SESSION_SECRET) {
    return res.status(500).json({ error: "Set DASHBOARD_PASSWORD and SESSION_SECRET in Vercel environment variables." });
  }
  const { password } = req.body || {};
  if (typeof password !== "string" || password !== configuredPassword) {
    return res.status(401).json({ error: "Incorrect dashboard password." });
  }
  return res.status(200).json({ token: createToken() });
}
