# Deployment Guide for Dire Dawa Fresh Market

This project is optimized for deployment on free hosting platforms like **Vercel**, **Netlify**, or **GitHub Pages**.

## 1. Deploying to Vercel (Recommended)
1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and sign in with GitHub.
3. Click "New Project" and import your repository.
4. Vercel will automatically detect Vite. Click **Deploy**.
5. Your site will be live at `your-project.vercel.app`.

## 2. Deploying to Netlify
1. Sign in to [Netlify](https://www.netlify.com).
2. Click "Add new site" > "Import an existing project".
3. Connect your GitHub and select the repo.
4. Use the default build settings (`npm run build`, `dist` directory).
5. Click **Deploy site**.

## 3. Connecting a Free Custom Domain
### Option A: Use the Free Subdomain (Easiest)
Both Vercel and Netlify provide free subdomains (e.g., `diredawa-market.vercel.app`). These are permanent and include free SSL (HTTPS).

### Option B: Using a Free Domain Provider
1. Register a free domain (if available) from providers like **DuckDNS** or **Cloudflare Pages** (subdomains).
2. In Vercel: Go to **Settings > Domains**.
3. Enter your domain name.
4. Update your DNS records (A record or CNAME) at your domain registrar as instructed by Vercel.

## 4. Production Build
To test the production build locally:
```bash
npm run build
npm run preview