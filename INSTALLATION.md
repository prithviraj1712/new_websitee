# Installation & Setup Guide

## Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/m2m-ferries.git
cd m2m-ferries
```

### 2. Install Dependencies
Using pnpm (recommended):
```bash
pnpm install
```

Or using npm:
```bash
npm install
```

Or using yarn:
```bash
yarn install
```

### 3. Run Development Server
```bash
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### 4. Build for Production
```bash
pnpm build
pnpm start
```

## System Requirements

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (or pnpm v8.0.0+, yarn v3.0.0+)
- **Operating System**: Windows, macOS, or Linux
- **Browser**: Chrome, Firefox, Safari, or Edge (latest versions)

## Environment Setup

### Local Development Environment

1. **Create `.env.local` file** (copy from `.env.example`):
```bash
cp .env.example .env.local
```

2. **Update values** (optional):
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_key_here
```

Note: The application works fine without these environment variables for basic functionality.

## Project Structure Navigation

```
m2m-ferries/
├── app/                    # All pages and routes
├── components/            # Reusable components
├── lib/                   # Utilities, constants, types
├── public/                # Static assets
├── package.json           # Dependencies
├── next.config.mjs        # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## Available Scripts

### Development
```bash
pnpm dev          # Start development server on port 3000
```

### Production
```bash
pnpm build        # Build optimized production bundle
pnpm start        # Start production server
```

### Linting
```bash
pnpm lint         # Run ESLint
```

## Browser Development Tools

### Enable React Developer Tools
1. Install [React Developer Tools](https://chrome.google.com/webstore/detail/react-developer-tools/) extension
2. Open DevTools (F12) and go to "Components" tab
3. Inspect React component hierarchy

### Enable Next.js Debug
```bash
DEBUG=* pnpm dev
```

## Troubleshooting

### Issue: Port 3000 Already in Use
```bash
# Use a different port
pnpm dev -p 3001
```

Or kill the process using port 3000:
```bash
# On macOS/Linux:
lsof -ti:3000 | xargs kill -9

# On Windows (PowerShell):
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

### Issue: Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules
pnpm install

# Or rebuild:
pnpm install --force
```

### Issue: Port Already in Use
```bash
# Find the process using the port and kill it
# macOS/Linux:
lsof -ti:3000 | xargs kill

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: Styling Not Applied
1. Check if Tailwind CSS is installed: `npm list tailwindcss`
2. Rebuild the project: `pnpm build && pnpm start`
3. Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
4. Restart development server

### Issue: Images Not Loading
1. Ensure images are in `/public/images/` folder
2. Check image paths in components (should start with `/`)
3. Verify image file formats are supported (JPG, PNG, WebP)

## Deployment Guide

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**:
```bash
npm i -g vercel
```

2. **Deploy**:
```bash
vercel
```

3. **Configure in Vercel Dashboard**:
   - Connect GitHub repository
   - Set environment variables
   - Configure custom domain (optional)

### Deploy to Other Platforms

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### AWS Amplify
1. Connect repository to AWS Amplify
2. Choose Next.js as the framework
3. Configure build settings
4. Deploy

#### Docker Deployment
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY . .

RUN npm install
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t m2m-ferries .
docker run -p 3000:3000 m2m-ferries
```

## Performance Optimization

### Image Optimization
- All images automatically optimized with Next.js
- WebP format support for modern browsers
- Responsive images with srcset

### Code Splitting
- Automatic code splitting per route
- Components lazy-loaded as needed
- Production builds minified and optimized

### Caching
- Browser caching enabled
- Client-side component caching
- Optimized static asset delivery

## Development Best Practices

### Code Style
- Use TypeScript for type safety
- Follow ESLint rules
- Use Prettier for code formatting

### Component Organization
- Keep components in `/components` folder
- One component per file
- Use descriptive names
- Add PropTypes/TypeScript interfaces

### Styling
- Use Tailwind CSS utility classes
- Avoid inline styles
- Use CSS modules for scoped styles
- Follow mobile-first approach

### Performance
- Lazy load images
- Use React.memo for expensive components
- Avoid unnecessary re-renders
- Use useMemo and useCallback appropriately

## Testing

### Manual Testing Checklist
- [ ] All navigation links work
- [ ] Booking widget toggles trip type correctly
- [ ] Date pickers work on all browsers
- [ ] Forms validate input properly
- [ ] Mobile menu opens/closes
- [ ] Responsive design on all breakpoints
- [ ] Forms reset after submission
- [ ] No console errors
- [ ] Images load correctly

### Browser Testing
```bash
# Test in development mode
pnpm dev

# Then test across browsers:
# Chrome, Firefox, Safari, Edge
```

### Performance Testing
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Run audit for Desktop and Mobile
4. Aim for scores > 90

## Version Management

### Update Dependencies
```bash
# Check for outdated packages
pnpm outdated

# Update all packages
pnpm update

# Update specific package
pnpm add package-name@latest
```

### Check Node Version
```bash
node --version
npm --version
pnpm --version
```

## Security

### Best Practices
- Keep dependencies updated
- Don't commit `.env.local` to git
- Use environment variables for secrets
- Validate all user inputs
- Use HTTPS in production
- Enable Content Security Policy

### .gitignore
Ensure these are ignored:
```
node_modules/
.env.local
.env.*.local
.vercel
.next
dist/
build/
```

## Getting Help

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)

### Community
- [Next.js GitHub Discussions](https://github.com/vercel/next.js/discussions)
- [Tailwind CSS Discord](https://discord.gg/7NF8agS)
- [React Discord](https://discord.gg/react)

### Support
- Email: support@m2mferries.com
- Phone: +91 8291902662
- GitHub Issues: [Create an issue](https://github.com/yourusername/m2m-ferries/issues)

## Next Steps

1. ✅ Install dependencies
2. ✅ Start development server
3. ✅ Explore the application
4. ✅ Customize as needed
5. ✅ Deploy to production

For more information, see [README.md](./README.md)
