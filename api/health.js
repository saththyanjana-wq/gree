export default async function handler(req, res) {
  const o = {DATABASE_URL: !!process.env.DATABASE_URL, ADMIN_PASSWORD: !!process.env.ADMIN_PASSWORD, AUTH_SECRET: !!process.env.AUTH_SECRET};
  try {
    const {sql, init} = await import('./_db.js');
    await init();
    const r = await sql`SELECT count(*)::int AS n FROM img`;
    o.db = 'ok'; o.photos = r[0].n;
  } catch (e) { o.db = 'error: ' + String((e && e.message) || e).slice(0, 120); }
  res.setHeader('Cache-Control', 'no-store');
  res.json(o);
}
