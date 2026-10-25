import crypto from "node:crypto";

const secret = () => process.env.SESSION_SECRET || "";
const password = () => process.env.DASHBOARD_PASSWORD || "";

export function createToken() {
  const payload = Buffer.from(JSON.stringify({
    exp: Date.now() + 12 * 60 * 60 * 1000,
    scope: "ubuntu-carnival-dashboard"
  })).toString("base64url");
  const signature = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function isAuthorized(req) {
  if (!secret() || !password()) return false;
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return data.scope === "ubuntu-carnival-dashboard" && data.exp > Date.now();
  } catch {
    return false;
  }
}

export function requireAuth(req, res) {
  if (isAuthorized(req)) return true;
  res.status(401).json({ error: "Please sign in again." });
  return false;
}
