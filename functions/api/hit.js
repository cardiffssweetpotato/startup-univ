// 아이템을 연 사람(open)과 '계속 만들어주세요'를 누른 사람(want)을 센다
// Cloudflare에서 D1 데이터베이스를 DB라는 이름으로 연결해야 동작한다
const TABLE = 'CREATE TABLE IF NOT EXISTS hits (item TEXT, kind TEXT, who TEXT, at TEXT, PRIMARY KEY (item, kind, who))'
const json = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: 'DB가 아직 연결되지 않았어요' }, 503)
  let b
  try { b = await request.json() } catch { return json({ error: '잘못된 요청' }, 400) }
  const ok = b && /^[a-z0-9-]{1,40}$/.test(b.item) && ['open', 'want'].includes(b.kind) && /^[0-9a-f-]{36}$/.test(b.who)
  if (!ok) return json({ error: '잘못된 요청' }, 400)
  await env.DB.prepare(TABLE).run()
  await env.DB.prepare('INSERT OR IGNORE INTO hits VALUES (?, ?, ?, ?)').bind(b.item, b.kind, b.who, new Date().toISOString()).run()
  return json({ ok: true })
}

// 결과 보기: 주소 뒤에 /api/hit
export async function onRequestGet({ env }) {
  if (!env.DB) return json({ error: 'DB가 아직 연결되지 않았어요' }, 503)
  await env.DB.prepare(TABLE).run()
  const { results } = await env.DB.prepare("SELECT item, SUM(kind = 'open') AS opened, SUM(kind = 'want') AS wanted FROM hits GROUP BY item ORDER BY item").all()
  return json(results)
}
