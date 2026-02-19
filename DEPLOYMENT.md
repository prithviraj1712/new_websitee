# Deployment Guide for M2M Ferries

Complete guide to deploying the M2M Ferries website to production environments.

## Pre-Deployment Checklist

- [ ] All pages load without errors
- [ ] Navigation links work correctly
- [ ] Booking widget is functional
- [ ] Forms validate input properly
- [ ] Images load correctly
- [ ] Responsive design tested on mobile, tablet, desktop
- [ ] No console errors in browser
- [ ] Build completes successfully (`npm run build`)
- [ ] Performance optimized (images, code splitting)
- [ ] SEO metadata updated for all pages
- [ ] Terms & Conditions and Privacy Policy reviewed
- [ ] Contact information verified

## Environment Setup

### Development Environment
```env
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Production Environment
```env
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://api.m2mferries.com
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_production_key
```

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the official Next.js deployment platform with zero-config setup.

#### Prerequisites
- GitHub account
- Vercel account (free tier available)
- Repository pushed to GitHub

#### Deployment Steps

1. **Connect GitHub Repository**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select project and click "Import"

2. **Configure Project**
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: ./ (default)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)

3. **Add Environment Variables**
   - Go to Project Settings > Environment Variables
   - Add any required variables from `.env.example`
   - Save configuration

4. **Deploy**
   - Click "Deploy"
   - Vercel builds and deploys automatically
   - Your site is live at `your-project.vercel.app`

5. **Custom Domain (Optional)**
   - Go to Project Settings > Domains
   - Add your custom domain (e.g., m2mferries.com)
   - Update DNS records at your domain registrar
   - Verify domain ownership

#### Vercel CLI Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

#### Post-Deployment on Vercel
- Automatic SSL certificate (HTTPS enabled)
- Global CDN for fast content delivery
- Automatic deployments on push to main branch
- Preview deployments for pull requests
- Analytics and monitoring included

### Option 2: AWS Amplify

For deployment on Amazon Web Services.

#### Prerequisites
- AWS account
- GitHub repository connected

#### Deployment Steps

1. **Connect to Amplify**
   - Go to AWS Amplify Console
   - Click "New App"
   - Select "Host Web App"
   - Choose GitHub and authenticate
   - Select your repository and branch

2. **Configure Build Settings**
   - Framework: Next.js
   - Build command: `npm run build`
   - Output directory: `.next`

3. **Deploy**
   - Amplify builds automatically
   - Site is deployed at `amplify-domain.amplifyapp.com`
   - Automatic HTTPS enabled

4. **Custom Domain**
   - Go to Amplify Console > Domain Management
   - Add your custom domain
   - Verify DNS records

### Option 3: Netlify

Alternative serverless deployment platform.

#### Prerequisites
- Netlify account
- GitHub repository

#### Deployment Steps

1. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose GitHub and select repository

2. **Configure Build**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Runtime: Node.js

3. **Deploy**
   - Netlify builds and deploys
   - Site available at `your-site.netlify.app`

4. **Custom Domain**
   - Go to Site Settings > Domain Management
   - Add your custom domain
   - Update DNS records

### Option 4: Self-Hosted (VPS/Cloud Server)

For full control over hosting.

#### Prerequisites
- Server with Node.js installed (v18+)
- SSH access
- Domain name

#### Deployment Steps

1. **Install Dependencies**
```bash
ssh user@your-server.com
cd /var/www/m2m-ferries
npm install
```

2. **Build Application**
```bash
npm run build
```

3. **Set Environment Variables**
```bash
cp .env.example .env.production
# Edit .env.production with production values
```

4. **Run Production Server**
```bash
npm start
# or use PM2 for process management
pm2 start npm --name "m2m-ferries" -- start
pm2 save
```

5. **Configure Reverse Proxy (Nginx)**
```nginx
server {
    listen 80;
    server_name m2mferries.com www.m2mferries.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

6. **Enable HTTPS with Let's Encrypt**
```bash
sudo certbot --nginx -d m2mferries.com -d www.m2mferries.com
```

### Option 5: Docker Deployment

For containerized deployment.

#### Prerequisites
- Docker installed
- Docker Hub account (optional)

#### Docker Setup

1. **Create Dockerfile**
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY .next ./.next
COPY public ./public
COPY package.json ./

EXPOSE 3000

CMD ["npm", "start"]
```

2. **Build Docker Image**
```bash
docker build -t m2m-ferries:latest .
```

3. **Run Container**
```bash
docker run -p 3000:3000 m2m-ferries:latest
```

4. **Push to Docker Hub**
```bash
docker tag m2m-ferries:latest username/m2m-ferries:latest
docker push username/m2m-ferries:latest
```

## Post-Deployment Steps

### 1. Verify Deployment
- [ ] Check if site is accessible at custom domain
- [ ] Test all pages load correctly
- [ ] Verify navigation works
- [ ] Test booking widget functionality
- [ ] Check form submissions

### 2. SEO & Analytics

**Add Google Analytics**
```tsx
// In app/layout.tsx
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');`}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  )
}
```

**Submit Sitemap to Search Engines**
```
1. Generate sitemap: /public/sitemap.xml
2. Submit to Google Search Console
3. Submit to Bing Webmaster Tools
```

### 3. Monitor Performance

**Core Web Vitals**
- Largest Contentful Paint (LCP): < 2.5s
- First Input Delay (FID): < 100ms
- Cumulative Layout Shift (CLS): < 0.1

**Monitor with:**
- Google PageSpeed Insights
- Lighthouse
- WebPageTest
- New Relic (if using self-hosted)

### 4. Setup Email Integration (Future)

For contact form emails, integrate:
- SendGrid
- Mailgun
- AWS SES
- Nodemailer

### 5. Database Setup (When Ready)

For booking system:
- PostgreSQL or MySQL
- MongoDB
- Firebase

### 6. Payment Gateway Setup (When Ready)

For actual bookings:
- Stripe
- Razorpay (for India)
- PayPal

## SSL/TLS Certificate

### Auto-Renewal
- Vercel: Automatic
- AWS Amplify: Automatic
- Netlify: Automatic
- Self-hosted with Let's Encrypt: Set up auto-renewal

```bash
# Test renewal
sudo certbot renew --dry-run

# Auto-renewal via cron
0 3 * * * certbot renew --quiet
```

## Performance Optimization

### Image Optimization
- Already handled by Next.js `next/image`
- Automatic WebP conversion
- Responsive image delivery

### Code Splitting
- Automatic route-based code splitting
- Lazy loading of components

### Caching Strategy
```bash
# In next.config.mjs
export default {
  headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'max-age=31536000' }
        ]
      }
    ]
  }
}
```

## Monitoring & Logging

### Vercel Analytics
- Automatic monitoring
- Real User Monitoring (RUM)
- Performance insights
- Error tracking

### Self-Hosted Monitoring
```bash
# Install PM2 Plus for monitoring
pm2 plus
```

### Error Tracking
- Sentry.io
- Rollbar
- LogRocket

## Backup & Recovery

### Version Control
```bash
# Always backup to GitHub
git push origin main
```

### Database Backups (When applicable)
- Daily automated backups
- Point-in-time recovery
- Geo-redundant storage

### Configuration Backup
- Keep `.env.production` backed up securely
- Store API keys in password manager

## Security Checklist

- [ ] Enable HTTPS
- [ ] Set security headers
- [ ] Enable CORS correctly
- [ ] Validate all inputs
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Setup DDoS protection
- [ ] Regular security audits
- [ ] Keep dependencies updated
- [ ] Enable 2FA on hosting account

### Security Headers

Add to your hosting platform:
```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline';
```

## Rollback Procedure

### Vercel
- Go to Deployments
- Click on previous deployment
- Click "Promote to Production"

### AWS Amplify
- Go to Deployments
- Select previous deployment
- Redeploy

### Netlify
- Go to Deploys
- Select previous build
- Click "Publish deploy"

### Self-Hosted
```bash
# Rollback Git
git revert <commit-hash>
git push origin main

# Rebuild and restart
npm run build
pm2 restart m2m-ferries
```

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
npm ci
npm run build
```

### Site Not Loading
1. Check if server is running
2. Verify environment variables
3. Check firewall/security group settings
4. Review error logs

### Slow Performance
1. Check Core Web Vitals in PageSpeed Insights
2. Review image sizes
3. Enable caching headers
4. Use CDN

### Email Not Sending (If Implemented)
1. Verify email service configuration
2. Check API keys
3. Review email templates
4. Check spam folder

## Support & Troubleshooting

- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **AWS Support**: [aws.amazon.com/support](https://aws.amazon.com/support)
- **Netlify Support**: [netlify.com/support](https://netlify.com/support)
- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)

## Cost Comparison

### Vercel
- Free: Sufficient for small sites
- Pro: $20/month
- Enterprise: Custom pricing

### AWS Amplify
- Free tier: Limited
- Pay-as-you-go: $0.01 per GB

### Netlify
- Free: Good for static sites
- Pro: $19/month
- Enterprise: Custom pricing

### Self-Hosted
- VPS: $5-100/month depending on provider
- Database: Additional cost
- Monitoring tools: $10-50/month

## Recommended Deployment Path

1. **Development**: Local machine
2. **Staging**: Vercel (free tier, preview deployments)
3. **Production**: Vercel (recommended for Next.js) or AWS Amplify

This ensures:
- Zero configuration
- Automatic HTTPS
- Global CDN
- Automatic scaling
- Great developer experience

## Next Steps After Deployment

1. Monitor analytics and user behavior
2. Collect user feedback
3. Plan backend integration for bookings
4. Implement payment system
5. Add email notifications
6. Setup customer support system
7. Scale infrastructure as needed

---

For questions or support, contact: support@m2mferries.com
