# khalidm31415.github.io

Personal CV & engineering portfolio for **Khalid Muhammad**, built with **Vite + React + TypeScript**.

## Local Development

```bash
npm install && npm run dev
```

## Production Build

```bash
npm run build && npm run preview
```

## Deploying to GitHub Pages

1. Push to `main` on `github.com/khalidm31415/khalidm31415.github.io`.
2. In GitHub **Settings → Pages**:
   - **Build and deployment → Source:** select **GitHub Actions** (uses `.github/workflows/deploy.yml`).
   - **Custom domain (optional):** enter your custom domain and enable **Enforce HTTPS**.
3. In your domain registrar's DNS Management (if using a custom domain):
   - `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` `www` → `khalidm31415.github.io`
