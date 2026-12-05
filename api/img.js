import {sql, init} from './_db.js';
export default async function handler(req, res) {
  try {
    await init();
    const r = await sql`SELECT data FROM img WHERE id=${+req.query.id}`;
    if (!r[0]) return res.status(404).end();
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.end(Buffer.from(r[0].data, 'base64'));
  } catch (e) { res.status(500).end(); }
}
