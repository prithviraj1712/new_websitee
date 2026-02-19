# M2M Ferries - Quick Start Guide

Get up and running in 5 minutes!

## 🚀 Installation

```bash
# 1. Install dependencies
pnpm install

# 2. Start development server
pnpm dev

# 3. Open in browser
# Visit http://localhost:3000
```

**That's it!** Your website is now running locally.

## 📁 Project Files Overview

```
m2m-ferries/
├── app/              → Pages (homepage, about, contact, etc.)
├── components/       → Reusable components (Navigation, Footer, etc.)
├── lib/             → Constants, types, utilities
├── public/          → Images and static files
├── README.md        → Full documentation
└── QUICK_START.md   → This file
```

## 🎨 Key Pages

| Page | URL | File |
|------|-----|------|
| Homepage | `/` | `app/page.tsx` |
| About | `/about` | `app/about/page.tsx` |
| Travel Guide | `/travel-guide` | `app/travel-guide/page.tsx` |
| FAQ | `/faq` | `app/faq/page.tsx` |
| Contact | `/contact` | `app/contact/page.tsx` |
| Discover Mandwa | `/discover-mandwa` | `app/discover-mandwa/page.tsx` |
| Spotlight | `/spotlight` | `app/spotlight/page.tsx` |
| Terms | `/terms-conditions` | `app/terms-conditions/page.tsx` |
| Privacy | `/privacy-policy` | `app/privacy-policy/page.tsx` |

## 🔧 Common Tasks

### Edit Content
1. Open page file (e.g., `app/about/page.tsx`)
2. Update text content
3. Save and refresh browser (auto-reload via hot module replacement)

### Add New Page
1. Create folder: `app/new-page/`
2. Create file: `app/new-page/page.tsx`
3. Add to navigation: `lib/constants.ts`

### Change Colors
1. Open `app/globals.css`
2. Update color variables or use Tailwind classes
3. Check `DESIGN_SYSTEM.md` for color palette

### Update Navigation Links
1. Edit `lib/constants.ts`
2. Update `NAVIGATION_LINKS` array
3. Changes apply automatically

### Modify Images
1. Place images in `public/images/`
2. Update paths in components
3. Images auto-optimized by Next.js

## 📝 Available Commands

```bash
# Development
pnpm dev              # Start dev server

# Production
pnpm build           # Build for production
pnpm start           # Start production server

# Linting
pnpm lint            # Run ESLint

# Clean
rm -rf .next         # Clear Next.js cache
rm -rf node_modules  # Clear dependencies
```

## 🌐 Deployment

### Deploy to Vercel (Easiest)
```bash
npm i -g vercel      # Install Vercel CLI
vercel               # Deploy to staging
vercel --prod        # Deploy to production
```

See `DEPLOYMENT.md` for other options (AWS, Netlify, Docker, etc.)

## 📱 Responsive Testing

```bash
# Chrome DevTools (F12)
# 1. Open DevTools
# 2. Click device icon (top-left)
# 3. Select device or custom dimensions

# Test sizes:
# Mobile: 375x667, 414x896
# Tablet: 768x1024, 834x1194
# Desktop: 1920x1080, 1366x768
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
pnpm dev -p 3001    # Use different port
```

### Module Not Found
```bash
rm -rf node_modules
pnpm install
```

### Styles Not Showing
```bash
# Clear cache and rebuild
rm -rf .next
pnpm build
```

### Images Not Loading
- Check image path (must start with `/`)
- Verify file exists in `public/images/`
- Try refreshing page (Ctrl+Shift+R)

## 📖 Documentation

- **README.md** - Full project documentation
- **INSTALLATION.md** - Detailed setup guide
- **DESIGN_SYSTEM.md** - Design guidelines
- **DEPLOYMENT.md** - Production deployment
- **PROJECT_SUMMARY.md** - Project overview

## 🎯 Next Steps

1. ✅ Run `pnpm install && pnpm dev`
2. ✅ Explore pages at http://localhost:3000
3. ✅ Review code in `app/` and `components/`
4. ✅ Customize colors/content as needed
5. ✅ Deploy with `vercel` command

## 💡 Tips

- Hot reload works automatically (saves file = page updates)
- Use browser DevTools for debugging (F12)
- Check console for errors: DevTools > Console
- Use Lighthouse for performance: DevTools > Lighthouse

## 📞 Contact

- Email: support@m2mferries.com
- Phone: +91 8291902662
- GitHub: [Your Repository]

## ❓ Quick Q&A

**Q: How do I add a new page?**
A: Create `app/page-name/page.tsx` and add to navigation in `lib/constants.ts`

**Q: How do I change the theme color?**
A: Edit color values in `app/globals.css` or use Tailwind classes

**Q: Can I use this for production?**
A: Yes! See `DEPLOYMENT.md` for deployment options

**Q: How do I backup my work?**
A: Use `git` to commit changes or regular file backups

**Q: Where do I add a new feature?**
A: Create new component in `components/` and import it in pages

## 🚀 Ready to Deploy?

Choose your platform:
1. **Vercel** (Recommended): `vercel --prod`
2. **Netlify**: Import GitHub repo
3. **AWS Amplify**: Connect repository
4. **Docker**: `docker build -t m2m-ferries .`

See full deployment guide in `DEPLOYMENT.md`

---

**Happy coding!** 🎉

For detailed documentation, see `README.md`
