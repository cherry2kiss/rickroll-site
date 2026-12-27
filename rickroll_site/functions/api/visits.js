export async function onRequestGet({ env }) {
  if (!env.VISITS) {
    return Response.json(
      { error: "Missing VISITS KV binding" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  // Simple shared visit counter. KV updates are eventually consistent,
  // so simultaneous visits can occasionally be counted imperfectly.
  const key = "total";
  const current = Number(await env.VISITS.get(key)) || 0;
  const next = current + 1;
  await env.VISITS.put(key, String(next));

  return Response.json(
    { count: next },
    { headers: { "Cache-Control": "no-store" } }
  );
}
