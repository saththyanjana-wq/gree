import crypto from 'crypto';
import {ok, mk} from './_db.js';
const h256 = v => crypto.createHash('sha256').update(String(v)).digest();
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') return ok(req) ? res.json({ok: 1}) : res.status(401).end();
  if (req.method === 'DELETE') { res.setHeader('Set-Cookie', 'gpd=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0'); return res.json({ok: 1}); }
  if (req.method !== 'POST') return res.status(405).end();
  const p = (req.body || {}).password;
  if (!process.env.ADMIN_PASSWORD || !process.env.AUTH_SECRET || !p || !crypto.timingSafeEqual(h256(p), h256(process.env.ADMIN_PASSWORD))) {
    await new Promise(r => setTimeout(r, 1000)); return res.status(401).end();
  }
  res.setHeader('Set-Cookie', `gpd=${mk()}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800`);
  res.json({ok: 1});
}
