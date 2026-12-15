# XLOGICA

The website for xlogica.tech, built with React and Vite.

Run locally with `npm ci` and `npm run dev -- --port 3001`. Run `npm run lint` to check TypeScript and `npm run build:worker` to build the Cloudflare site. Deploy with `npm run deploy:worker` from an authenticated Cloudflare account.

The Worker forwards contact, consultation and job application submissions to the Render backend. Configure email and AI credentials on the backend. Frontend configuration is documented in `.env.example`.
