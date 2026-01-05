# Calgary Line Painting Website

A high-converting, SEO-optimized Next.js website for a parking lot line painting contractor serving Calgary and surrounding areas.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Local Development

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the site.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/quote/          # Form submission API route
│   ├── services/[slug]/    # Dynamic service pages
│   ├── calgary/            # Location pages
│   ├── airdrie/
│   ├── okotoks/
│   ├── cochrane/
│   └── ...
├── components/
│   ├── layout/             # Header, Footer, Schema, GTM
│   ├── sections/           # Hero, Services, FAQ, CTA, etc.
│   ├── forms/              # Quote form
│   └── ui/                 # Reusable UI components
└── lib/
    ├── config.ts           # Site configuration (EDIT THIS)
    └── utils.ts            # Utility functions
```

## ⚙️ Configuration

### 1. Business Information

Edit `src/lib/config.ts` to update:

```typescript
export const siteConfig = {
  businessName: "Your Business Name",
  phone: "(403) 555-0199",
  email: "info@yourdomain.com",
  // ... other settings
};
```

### 2. Environment Variables

Create `.env.local` with:

```env
# Required for form submissions
RESEND_API_KEY=re_xxxxxxxxxxxxx
RESEND_FROM_EMAIL=quotes@yourdomain.com
```

### 3. Google Tag Manager

Update the GTM ID in `src/lib/config.ts`:

```typescript
gtmId: "GTM-XXXXXXX", // Your GTM container ID
```

## 📧 Form Submissions

Forms are handled via the Resend API. To set up:

1. Create a free account at [resend.com](https://resend.com)
2. Get your API key
3. Verify your sending domain (or use `onboarding@resend.dev` for testing)
4. Add to `.env.local`:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   RESEND_FROM_EMAIL=your-verified@domain.com
   ```

If Resend is not configured, form submissions will log to the console (useful for development).

## 🖼️ Replacing Images

### Gallery Images
Replace placeholder images in the Gallery page by updating `src/app/gallery/page.tsx`. 

Recommended approach:
1. Add images to `/public/images/gallery/`
2. Use Next.js `Image` component with optimized imports
3. Recommended size: 800x600px (4:3 aspect ratio)

### Logo
1. Add your logo to `/public/` (e.g., `/public/logo.svg`)
2. Update the Header component to use your logo

### OG Image
Replace `/public/images/og-image.jpg` with your branded image (1200x630px recommended).

## 🚀 Deploying to Vercel

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-repo)

### Option 2: Manual Deploy

1. Push your code to GitHub
2. Connect your repo to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables in Vercel

Add these in your Vercel project settings:
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`

## 🔍 SEO Features

- **JSON-LD Schema**: LocalBusiness, Service, FAQ, BreadcrumbList
- **Dynamic Metadata**: Per-page titles and descriptions
- **Sitemap**: Auto-generated at `/sitemap.xml`
- **Robots.txt**: Auto-generated at `/robots.txt`
- **OpenGraph**: Social sharing optimization
- **Canonical URLs**: Prevents duplicate content

## 📊 Analytics & Tracking

### Google Tag Manager

GTM is integrated for tracking:
- Page views (automatic)
- Click-to-call events (data-gtm-event="click-to-call")
- Form submissions (pushed to dataLayer)

### Setting Up Conversion Tracking

1. In GTM, create triggers for:
   - Event Name: `click-to-call`
   - Event Name: `form_submit`
2. Create Google Ads conversion tags
3. Link to your conversion actions

## 📱 Mobile Optimization

- Sticky mobile CTA bar (Call / Quote buttons)
- Touch-friendly tap targets
- Optimized for Core Web Vitals
- Responsive images and layouts

---

## ✅ Launch Checklist

### Domain & Hosting
- [ ] Purchase domain name
- [ ] Deploy to Vercel
- [ ] Connect custom domain in Vercel
- [ ] Verify SSL certificate active

### Business Setup
- [ ] Update all info in `src/lib/config.ts`
- [ ] Replace placeholder phone number
- [ ] Replace placeholder email
- [ ] Update business hours
- [ ] Add real service area if different

### Email & Forms
- [ ] Set up Resend account
- [ ] Verify sending domain
- [ ] Add environment variables to Vercel
- [ ] Test form submission

### Images & Branding
- [ ] Add company logo
- [ ] Replace OG image
- [ ] Add gallery project photos
- [ ] Add team/equipment photos for About page

### Google Business Profile
- [ ] Create/claim Google Business Profile
- [ ] Add business info (name, address, phone)
- [ ] Add services
- [ ] Add photos
- [ ] Link to website

### Google Analytics & GTM
- [ ] Create Google Analytics 4 property
- [ ] Create GTM container
- [ ] Update GTM ID in config
- [ ] Set up conversion tracking
- [ ] Test events firing

### Google Ads Setup
- [ ] Create Google Ads account
- [ ] Set up conversion tracking
- [ ] Import conversions from GTM
- [ ] Recommended landing page: `/contact`

#### Recommended Keywords (10)
1. parking lot line painting calgary
2. parking lot striping calgary
3. pavement marking calgary
4. parking lot restriping
5. fire lane painting calgary
6. line painting contractor calgary
7. warehouse floor marking calgary
8. parking lot maintenance calgary
9. commercial striping calgary
10. parking stall painting

#### Recommended Negative Keywords (10)
1. diy
2. how to
3. tutorial
4. home
5. residential
6. driveway
7. free
8. jobs
9. hiring
10. career

### Call Tracking (Optional)
- [ ] Set up CallRail or similar
- [ ] Create tracking number
- [ ] Update phone in config
- [ ] Set up call recording

### Final Checks
- [ ] Test all forms
- [ ] Test click-to-call on mobile
- [ ] Check all pages load correctly
- [ ] Verify sitemap at /sitemap.xml
- [ ] Verify robots.txt at /robots.txt
- [ ] Run Lighthouse audit
- [ ] Test on mobile devices

---

## 🛠️ Customization

### Adding New Service Areas

1. Add location to `src/lib/config.ts`:
```typescript
export const locations = [
  // ... existing locations
  {
    id: "chestermere",
    name: "Chestermere",
    fullName: "Chestermere, Alberta",
    description: "...",
    areas: [...],
    population: "...",
  },
];
```

2. Create page at `src/app/chestermere/page.tsx` (copy from existing location)

3. Update Footer links if needed

### Adding New Services

1. Add service to `src/lib/config.ts`
2. Add extended content to `src/app/services/[slug]/page.tsx`
3. The dynamic route will automatically generate the page

### Changing Colors

Update the color palette in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    500: '#your-color',
    // ... other shades
  },
}
```

---

## 📄 License

Private project. All rights reserved.

## 🤝 Support

For questions about customizing this template, contact the developer.
