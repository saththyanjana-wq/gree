import {sql, init, ok} from './_db.js';
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    await init();
    if (req.method === 'GET') { const r = await sql`SELECT data FROM site WHERE id=1`; return res.json(r[0]?.data || {}); }
    if (req.method === 'PUT') {
      if (!ok(req)) return res.status(401).end();
      const d = req.body; if (!d || !Array.isArray(d.packages)) return res.status(400).end();
      await sql`INSERT INTO site(id,data) VALUES(1,${JSON.stringify(d)}::jsonb) ON CONFLICT(id) DO UPDATE SET data=EXCLUDED.data`;
      return res.json({ok: 1});
    }
    res.status(405).end();
  } catch (e) { res.status(500).json({error: 'server'}); }
}
