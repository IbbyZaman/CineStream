export async function onRequest({ request, env, params }) {
  if (request.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }
  if (!env.TMDB_READ_TOKEN) {
    return Response.json({
      error: "TMDB catalogue is not configured. Add TMDB_READ_TOKEN in Cloudflare Pages settings, or enter a personal token in Istream Settings."
    }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  const segments = Array.isArray(params.path) ? params.path : (params.path ? [params.path] : []);
  if (!segments.length || segments.some(part => String(part).includes(".."))) {
    return Response.json({ error: "Invalid catalogue path" }, { status: 400 });
  }
  const target = new URL("https://api.themoviedb.org/3/" + segments.map(encodeURIComponent).join("/"));
  target.search = new URL(request.url).search;
  const upstream = await fetch(target.toString(), {
    headers: {
      Authorization: "Bearer " + env.TMDB_READ_TOKEN,
      Accept: "application/json"
    }
  });
  const headers = new Headers(upstream.headers);
  headers.set("Cache-Control", "public, max-age=300, s-maxage=1800");
  headers.delete("set-cookie");
  return new Response(upstream.body, { status: upstream.status, headers });
}
