const endpoints = new Set(['/api/contact', '/api/apply']);

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    if (!endpoints.has(pathname)) return new Response(null, { status: 404 });
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    try {
      return await fetch('https://x-logica-server.onrender.com' + pathname, {
        method: 'POST',
        headers: { 'Content-Type': request.headers.get('Content-Type') || 'application/json' },
        body: request.body,
        redirect: 'manual',
      });
    } catch {
      return Response.json({ success: false, message: 'The server is unavailable. Please try again.' }, { status: 502 });
    }
  },
};
