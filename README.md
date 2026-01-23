# SVGenius AI ✨

**Generate professional, production-ready static and animated SVG icons instantly using Google's Gemini AI.**

Stop searching through endless icon libraries. Just describe what you need, customize the style, and let AI craft perfect vector graphics for your projects.

---

## Features

- **Lightning Fast Generation** - Get custom static or animated SVG icons in seconds
- **Fully Customizable** - Choose from multiple styles (Regular, Solid, Light, Duotone)
- **Precise Control** - Customize size, color, and style to match your design system
- **Clean SVG Code** - Semantic, optimized SVG XML ready for React, Vue, or HTML
- **Editable SVG Code** - Live code editor with syntax highlighting powered by Prism.js
- **Easy Export** - Download as .svg files, copy code, or save to favorites
- **Rate Limiting** - 20 free generations per day (client-side tracking with reset timer)
- **Beautiful Dark UI** - Modern, polished interface with smooth animations and Lenis smooth scrolling
- **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- **Analytics & Insights** - Integrated with Vercel Analytics and Speed Insights

---

## Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **Gemini API Key** ([Get one here](https://aistudio.google.com/app/apikey))

### Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/svgenius-ai.git
   cd svgenius-ai
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   VITE_API_KEY=your_gemini_api_key_here
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:3000`

---

## Deploy to Vercel via GitHub

1. **Push to GitHub**

   ```bash
   git remote add origin https://github.com/yourusername/svgenius-ai.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click **"New Project"**
   - Import your GitHub repository
   - Add environment variable: `VITE_API_KEY`
   - Click **"Deploy"**

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS 3.4
- **AI Model**: Google Gemini 3 Flash Preview
- **Icons**: Lucide React
- **Smooth Scrolling**: Lenis
- **Code Editor**: react-simple-code-editor with Prism.js
- **Analytics**: Vercel Analytics & Speed Insights
- **Deployment**: Vercel (recommended)

---

## Usage

1. **Describe Your Icon**

   Enter a detailed description of the icon you want (e.g., "A circle loading animation icon" or "A futuristic rocket ship launching into space")

2. **Customize Settings**
   - **Style**: Regular, Solid, Light, or Duotone
   - **Size**: 16px to 512px
   - **Color**: Any hex color code (#FFFFFF default)

3. **Generate**

   Click the "Generate Icon" button and wait a few seconds

4. **Edit & Export**
   - **Edit**: Modify the SVG code directly in the live editor
   - **Download**: Save as .svg file
   - **Copy**: Copy the SVG code to clipboard
   - **Save**: Add to favorites for later use

---

## 🔧 Configuration

### Rate Limiting

The app includes client-side rate limiting (20 requests/day by default). To change this:

**File**: `src/services/system/rateLimit.service.ts`

```typescript
export const DAILY_LIMIT = 20; // Change this number
```

### Gemini Model

To use a different Gemini model:

**File**: `src/services/ai/gemini.service.ts`

```typescript
const model = "gemini-3-flash-preview"; // Change model here
```

---

## Project Structure

```
svgenius-ai/
├── src/
│   ├── app/
│   │   ├── App.tsx              # Main application component
│   │   └── main.tsx             # Application entry point
│   │
│   ├── components/
│   │   ├── layout/              # Layout components
│   │   │   ├── Header.tsx       # Navigation header
│   │   │   ├── Footer.tsx       # Footer with links
│   │   │   └── Sidebar.tsx      # Generation settings sidebar
│   │   │
│   │   ├── marketing/           # Marketing page sections
│   │   │   ├── Hero.tsx         # Hero section
│   │   │   ├── Features.tsx     # Features showcase
│   │   │   ├── About.tsx        # About the project
│   │   │   ├── Pricing.tsx      # Pricing plans
│   │   │   └── Donate.tsx       # Donation section with QR
│   │   │
│   │   └── ui/                  # Reusable UI components
│   │       ├── IconCard.tsx     # SVG preview & editor card
│   │       └── Tooltip.tsx      # Tooltip component
│   │
│   ├── features/
│   │   └── icon-generator/      # Icon generator feature module
│   │       ├── components/
│   │       │   ├── Generator.tsx    # Main generator UI
│   │       │   └── MainLayout.tsx   # App layout wrapper
│   │       ├── services/        # (Ready for future extraction)
│   │       └── hooks/           # (Ready for custom hooks)
│   │
│   ├── services/
│   │   ├── ai/
│   │   │   └── gemini.service.ts    # Gemini AI integration
│   │   └── system/
│   │       └── rateLimit.service.ts # Rate limiting logic
│   │
│   ├── types/
│   │   └── icon.ts              # TypeScript type definitions
│   │
│   ├── styles/
│   │   └── index.css            # Global styles & Tailwind
│   │
│   └── env.d.ts                 # Environment type definitions
│
├── public/                      # Static assets
│   ├── robots.txt
│   ├── sitemap.xml
│   └── bank-qr.jpg
│
├── index.html                   # HTML entry point
├── tailwind.config.js           # Tailwind configuration
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies & scripts
```

---

## Customization

### Colors & Theme

Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      // Add your custom colors
    }
  }
}
```

### Animations

Custom animations are defined in `tailwind.config.js`:

- `slide-up-fade` - Hero section entrance
- `flip-in` - Feature cards entrance
- Smooth scrolling powered by Lenis

---

## Troubleshooting

### Icons not generating?

- Check your Gemini API key is valid
- Ensure `VITE_API_KEY` is set in `.env.local`
- Verify you haven't exceeded the rate limit (20/day)
- Check browser console for errors

### Rate limit not working?

Rate limiting uses `localStorage`. Users can bypass by:

- Clearing browser data
- Using incognito mode
- Different browsers

For production, implement server-side rate limiting with a backend.

### Build errors after restructure?

- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear build cache: `rm -rf dist`
- Verify all import paths use the new `src/` structure

---

## Scripts

- `npm run dev` - Start development server on port 3000
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Acknowledgments

- **Google Gemini** - For the powerful AI model
- **Lucide** - For the beautiful icon set
- **Tailwind CSS** - For the utility-first CSS framework
- **Vercel** - For seamless deployment and analytics
- **Lenis** - For buttery smooth scrolling

---

## Support

If this tool saved you time or helped you build something amazing, consider:

- ⭐ Starring the repo
- 🐛 Reporting bugs
- 💡 Suggesting features
- ☕ [Buy me a coffee](https://www.paypal.com/paypalme/TuanDev/5)

---

## Links

- **Live Demo**: [Your Vercel URL]
- **AI Studio**: https://ai.studio/apps/drive/1sSunNqwSbUloQIvRehesOr7g25hLxjLV
- **Report Issues**: [GitHub Issues](https://github.com/yourusername/svgenius-ai/issues)

---

Made with ❤️ by Tuan Nguyen
