# Dairy Farm Management Frontend

React + Vite frontend for the dairy farm management app.

## Local development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and point `VITE_API_URL` at your Nest API (default `http://localhost:5000/api`).

## Production (Netlify)

- Build command: `node scripts/write-redirects.mjs && npm run build`
- Publish directory: `dist`
- Set `VITE_API_URL=/api`
- Optionally set `RENDER_API_ORIGIN` (or Fly origin) so `/api/*` is proxied at build time

See `netlify.toml`.
