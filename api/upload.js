import {sql, init, ok} from './_db.js';
export default async function handler(req, res) {
  if (!ok(req)) return res.status(401).json({error: 'Not logged in'});
  try {
    await init();
    if (req.method === 'DELETE') { await sql`DELETE FROM img WHERE id=${+req.query.id}`; return res.json({ok: 1}); }
    if (req.method !== 'POST') return res.status(405).end();
    const ch = []; for await (const x of req) ch.push(x);
    const buf = Buffer.concat(ch);
    if (!buf.length || buf.length > 4e6) return res.status(400).json({error: 'Image too large'});
    const r = await sql`INSERT INTO img(data) VALUES(${buf.toString('base64')}) RETURNING id`;
    res.json({url: '/api/img?id=' + r[0].id});
  } catch (e) { console.error('upload failed', e); res.status(500).json({error: String((e && e.message) || e).slice(0, 200)}); }
}
