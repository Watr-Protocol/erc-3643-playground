# Deployment Guide

This guide covers deploying ERC3643_PLAYGROUND to various hosting platforms.

## Prerequisites

- Node.js 18+ installed
- Git repository set up
- Build tested locally (`npm run build`)

## Quick Deploy Options

### 1. Vercel (Recommended - Easiest)

**Option A: Deploy via Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# For production
vercel --prod
```

**Option B: Deploy via GitHub Integration**

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and use the `vercel.json` configuration
5. Click Deploy

**Configuration:**

- Framework: Vite (auto-detected)
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

### 2. Netlify

**Option A: Deploy via Netlify CLI**

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

**Option B: Deploy via Netlify Dashboard**

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your repository
5. Netlify will auto-detect settings from `netlify.toml`
6. Click "Deploy site"

**Configuration:**

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 18 (configured in netlify.toml)

### 3. GitHub Pages

**Automatic Deployment (via GitHub Actions)**

1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Under "Source", select "GitHub Actions"
4. The workflow in `.github/workflows/deploy.yml` will automatically deploy on push to `main`

**Manual Deployment**

```bash
# Build the project
npm run build

# If using gh-pages package
npm install -g gh-pages
gh-pages -d dist
```

**Note:** If your repository is not at the root (e.g., in a subdirectory), update `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

### 4. Cloudflare Pages

1. Push your code to GitHub
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
3. Navigate to Pages → Create a project
4. Connect your repository
5. Configure:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: 18
6. Click "Save and Deploy"

### 5. AWS S3 + CloudFront

```bash
# Build
npm run build

# Install AWS CLI and configure
aws configure

# Sync to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

### 6. IPFS (Decentralized Hosting)

```bash
# Build
npm run build

# Install IPFS CLI
# Then pin your site
ipfs add -r dist/

# Or use a service like Pinata or Fleek
```

## Environment Variables

If you need to use environment variables in production:

1. **Vercel**: Add in Project Settings → Environment Variables
2. **Netlify**: Add in Site Settings → Environment Variables
3. **GitHub Pages**: Use GitHub Secrets in Actions workflow

For this project, the RPC URL is hardcoded in `src/custom-chains/MonadTestnet.ts`. If you need to make it configurable:

1. Create `.env.production`:

```env
VITE_RPC_URL=https://testnet-rpc.monad.xyz/
```

2. Update `src/custom-chains/MonadTestnet.ts`:

```typescript
rpcUrls: {
  default: {
    http: [import.meta.env.VITE_RPC_URL || 'https://testnet-rpc.monad.xyz/'],
  },
  // ...
}
```

## Build Optimization

The project is configured with:

- Code splitting for vendor libraries
- ESBuild minification
- Asset optimization
- Cache headers for static assets

## Custom Domain

### Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Follow DNS configuration instructions

### Netlify

1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS records

### GitHub Pages

1. Go to repository Settings → Pages
2. Add custom domain
3. Configure DNS records

## Troubleshooting

### Build Fails

- Ensure Node.js 18+ is used
- Clear `node_modules` and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Check for TypeScript errors: `npm run lint`

### Routing Issues (404 on refresh)

- Ensure SPA routing is configured (already done in `vercel.json` and `netlify.toml`)
- For other platforms, configure redirects to `index.html`

### Assets Not Loading

- Check base path in `vite.config.ts` if deploying to subdirectory
- Verify asset paths are relative (not absolute)

### Performance Issues

- Check build output size: `npm run build` and review `dist/` folder
- Enable compression on hosting platform
- Review bundle analysis if needed

## Post-Deployment Checklist

- [ ] Test all routes work correctly
- [ ] Verify wallet connection works
- [ ] Test contract interactions
- [ ] Check mobile responsiveness
- [ ] Verify HTTPS is enabled
- [ ] Test with different wallets (MetaMask, WalletConnect, etc.)
- [ ] Monitor error logs
- [ ] Set up analytics (optional)

## Continuous Deployment

All platforms support automatic deployments:

- **Vercel**: Auto-deploys on push to main branch
- **Netlify**: Auto-deploys on push (configurable)
- **GitHub Pages**: Auto-deploys via Actions workflow on push to main

## Support

For deployment issues:

1. Check platform-specific documentation
2. Review build logs
3. Test build locally first: `npm run build && npm run preview`
