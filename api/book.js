import {sql, init} from './_db.js';
const c = (v, n) => String(v ?? '').slice(0, n);
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    await init(); const b = req.body || {};
    if (b.kind === 'sub') {
      if (!/^\S+@\S+\.\S+$/.test(b.email || '')) return res.status(400).end();
      await sql`INSERT INTO bk(data) VALUES(${JSON.stringify({kind: 'sub', email: c(b.email, 120)})}::jsonb)`;
      return res.json({ok: 1});
    }
    if (!b.name || !b.phone || !b.date) return res.status(400).end();
    const d = {pkg: c(b.pkg, 80), name: c(b.name, 80), phone: c(b.phone, 30), email: c(b.email, 120), date: c(b.date, 12), people: c(b.people, 4), msg: c(b.msg, 500), status: 'Pending'};
    await sql`INSERT INTO bk(data) VALUES(${JSON.stringify(d)}::jsonb)`;
    res.json({ok: 1});
  } catch (e) { res.status(500).json({error: 'server'}); }
}
