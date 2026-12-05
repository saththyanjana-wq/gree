import {put} from '@vercel/blob';
import {ok} from './_db.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!ok(req)) return res.status(401).end();
  try {
    const ch = []; for await (const x of req) ch.push(x);
    const buf = Buffer.concat(ch); if (!buf.length || buf.length > 4e6) return res.status(400).end();
    const r = await put('gp/photo.jpg', buf, {access: 'public', addRandomSuffix: true, contentType: 'image/jpeg'});
    res.json({url: r.url});
  } catch (e) { res.status(500).json({error: 'upload'}); }
}
