import {neon} from '@neondatabase/serverless';
import crypto from 'crypto';
export const sql = neon(process.env.DATABASE_URL);
let ready;
export const init = () => ready || (ready = (async () => {
  await sql`CREATE TABLE IF NOT EXISTS site(id int PRIMARY KEY, data jsonb)`;
  await sql`CREATE TABLE IF NOT EXISTS img(id serial PRIMARY KEY, data text)`;
  await sql`CREATE TABLE IF NOT EXISTS bk(id serial PRIMARY KEY, data jsonb, created timestamptz DEFAULT now())`;
})());
const sig = v => crypto.createHmac('sha256', process.env.AUTH_SECRET || '').update(v).digest('hex');
export const mk = () => { const e = String(Date.now() + 7 * 864e5); return e + '.' + sig(e); };
export const ok = req => {
  if (!process.env.AUTH_SECRET) return false;
  const m = (req.headers.cookie || '').match(/gpd=([^;]+)/); if (!m) return false;
  const [e, s] = m[1].split('.'); if (!e || !s || s.length !== 64 || !(+e > Date.now())) return false;
  return crypto.timingSafeEqual(Buffer.from(s), Buffer.from(sig(e)));
};
