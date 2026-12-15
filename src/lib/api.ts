// Vite and the Cloudflare Worker forward these requests on the site's own origin.
export const apiBase = import.meta.env.DEV || import.meta.env.MODE === 'worker'
  ? ''
  : (import.meta.env.VITE_API_URL || 'https://x-logica-server.onrender.com').replace(/\/$/, '');
