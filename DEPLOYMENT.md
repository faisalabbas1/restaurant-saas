# Deployment Guide

This guide covers deploying the Restaurant Ordering Platform to production.

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database migrated to production (PostgreSQL recommended)
- [ ] Stripe keys updated to production keys
- [ ] Domain configured (if using custom domain)
- [ ] SSL certificate enabled

## Vercel Deployment (Recommended)

### Step 1: Prepare Repository

1. Push your code to GitHub/GitLab/Bitbucket
2. Ensure all sensitive files are in `.gitignore`

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your Git repository
4. Configure project settings:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

### Step 3: Environment Variables

Add all environment variables in Vercel dashboard:

```
DATABASE_URL=your_production_database_url
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_your_key
STRIPE_SECRET_KEY=sk_live_your_key
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

### Step 4: Database Setup

For production, use PostgreSQL:

1. **Option A: Vercel Postgres**
   - Add Vercel Postgres in project settings
   - Automatically configured

2. **Option B: External Database**
   - Use Supabase, Railway, or Neon
   - Update `DATABASE_URL` in environment variables

3. **Update Prisma Schema**
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

4. **Run Migrations**
   ```bash
   npx prisma migrate deploy
   ```

5. **Seed Database**
   ```bash
   npm run db:seed
   ```

### Step 5: Deploy

- Click "Deploy"
- Wait for build to complete
- Visit your deployed URL

## Other Deployment Options

### Railway

1. Connect GitHub repository
2. Add environment variables
3. Add PostgreSQL database
4. Deploy

### Netlify

1. Connect Git repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add environment variables
5. Deploy

### Self-Hosted (VPS)

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Build Application**
   ```bash
   npm run build
   ```

3. **Set Environment Variables**
   ```bash
   export DATABASE_URL="..."
   export STRIPE_SECRET_KEY="..."
   ```

4. **Run Production Server**
   ```bash
   npm start
   ```

5. **Use PM2 for Process Management**
   ```bash
   npm install -g pm2
   pm2 start npm --name "restaurant-saas" -- start
   ```

## Post-Deployment

1. **Test Payment Flow**
   - Use Stripe test mode first
   - Verify all pages load correctly
   - Test checkout process

2. **Monitor Logs**
   - Check Vercel/Platform logs for errors
   - Monitor Stripe dashboard for payment issues

3. **Set Up Monitoring**
   - Consider adding Sentry for error tracking
   - Set up uptime monitoring

## Troubleshooting

### Build Fails

- Check build logs for errors
- Ensure all dependencies are in `package.json`
- Verify environment variables are set

### Database Connection Issues

- Verify `DATABASE_URL` is correct
- Check database is accessible from deployment platform
- Ensure SSL is enabled if required

### Stripe Issues

- Verify API keys are correct
- Check Stripe webhook configuration
- Ensure keys match environment (test vs live)

## Production Best Practices

1. **Use Environment-Specific Keys**
   - Never commit production keys
   - Use different Stripe accounts for test/prod

2. **Enable Stripe Webhooks**
   - Set up webhooks for payment events
   - Handle payment failures gracefully

3. **Database Backups**
   - Set up automated backups
   - Test restore procedures

4. **Performance**
   - Enable Next.js Image Optimization
   - Use CDN for static assets
   - Implement caching strategies

5. **Security**
   - Enable HTTPS
   - Use secure headers
   - Implement rate limiting
   - Regular dependency updates
