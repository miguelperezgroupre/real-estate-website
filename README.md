# Miguel Perez - South Florida Real Estate Website

A professional, responsive website for South Florida luxury real estate services.

## 📋 Project Structure

```
real-estate-website/
├── index.html              # Homepage
├── package.json            # Project metadata
├── README.md              # This file
├── css/
│   └── styles.css         # Main stylesheet (responsive design)
├── pages/
│   ├── listings.html      # Properties listings page
│   ├── about.html         # About Miguel Perez page
│   ├── services.html      # Services for buyers/sellers/investors
│   └── contact.html       # Contact form and information
├── assets/
│   ├── logo-white.png
│   ├── advisor-portrait.jpg
│   ├── skyline-miami.jpg
│   └── [property images]
├── uploads/               # Additional assets
└── _ds/                   # Design system files

```

## 🚀 Getting Started

### View Locally
1. Install dependencies:
```bash
npm install
```

2. Start local server:
```bash
npm start
```

3. Open http://localhost:8000 in your browser

### File Changes
- **CSS**: Edit `css/styles.css` for styling
- **Content**: Edit `.html` files directly (they're standalone)
- **Colors**: Update CSS variables in `css/styles.css` (`:root` section)
- **Images**: Replace images in `assets/` folder

## 📄 Pages

- **Home** (`index.html`) - Hero section, featured listings, services, CTA
- **Properties** (`pages/listings.html`) - Featured properties grid
- **About** (`pages/about.html`) - Agent bio, specializations, stats
- **Services** (`pages/services.html`) - Buyers, sellers, investors
- **Contact** (`pages/contact.html`) - Contact form and information

## 🎨 Customization

### Colors
Update CSS variables in `css/styles.css`:
```css
:root {
  --gold: #D3AF37;        /* Accent color */
  --teal: #1F6970;        /* Primary color */
  --onyx: #090A0C;        /* Dark background */
  --parchment: #EDEAE3;   /* Light background */
}
```

### Fonts
Currently using:
- **Raleway** (sans-serif) - Body text
- **Instrument Serif** (serif, italic) - Headings

Add Google Fonts link in `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Raleway:wght@400;600;700&family=Instrument+Serif:ital@1&display=swap" rel="stylesheet">
```

### Content Updates
All pages are static HTML. Edit directly:
- Listings: Update `pages/listings.html` card content
- Services: Edit service descriptions in `pages/services.html`
- Contact info: Update `pages/contact.html` contact details

## 📱 Responsive Breakpoints

- **Desktop**: 1440px and above
- **Tablet**: 1024px - 1023px
- **Mobile**: 768px - 767px
- **Small mobile**: 480px and below

## 🌐 Deployment

### GitHub Pages
1. Push to GitHub repository
2. Go to Settings → Pages
3. Set source to `main` branch
4. Site will be available at `https://username.github.io/repo-name`

### Other Hosting
Simply upload all files to your hosting provider's web directory.

## 📞 Contact Information

- **Phone**: 786-460-1023
- **Email**: miguel@example.com
- **License**: Florida Real Estate Salesperson #AB1234567

## 📋 SEO

Update metadata in each HTML file:
```html
<meta name="description" content="Your page description">
<meta name="keywords" content="real estate, miami, florida">
```

## 🔒 License

All rights reserved - Miguel Perez Real Estate 2026

## 🤝 Support

For questions or modifications, contact Miguel Perez directly.
