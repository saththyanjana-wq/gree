import {sql, init, ok} from './_db.js';
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!ok(req)) return res.status(401).end();
  try {
    await init();
    if (req.method === 'GET') {
      const r = await sql`SELECT id,data,created FROM bk ORDER BY id DESC LIMIT 500`;
      return res.json(r.map(x => ({...x.data, id: x.id, created: x.created})));
    }
    if (req.method === 'PATCH') {
      const {id, status} = req.body || {};
      if (!['Pending', 'Confirmed', 'Cancelled'].includes(status)) return res.status(400).end();
      await sql`UPDATE bk SET data=jsonb_set(data,'{status}',to_jsonb(${status}::text)) WHERE id=${+id}`;
      return res.json({ok: 1});
    }
    if (req.method === 'DELETE') { await sql`DELETE FROM bk WHERE id=${+req.query.id}`; return res.json({ok: 1}); }
    res.status(405).end();
  } catch (e) { res.status(500).json({error: 'server'}); }
}
