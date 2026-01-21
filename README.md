# SVGenius AI ✨

**Generate professional, production-ready SVG icons instantly using Google's Gemini AI.**

Stop searching through endless icon libraries. Just describe what you need, customize the style, and let AI craft perfect vector graphics for your projects.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/svgenius-ai)

---

## Features

- **Lightning Fast Generation** - Get custom SVG icons in seconds
- **Fully Customizable** - Choose from multiple styles (Regular, Solid, Light, Duotone)
- **Precise Control** - Customize size, color, and style to match your design system
- **Clean SVG Code** - Semantic, optimized SVG XML ready for React, Vue, or HTML
- **Easy Export** - Download as .svg files or copy code directly
- **Rate Limiting** - 10 free generations per day (client-side tracking)
- **Beautiful Dark UI** - Modern, polished interface with smooth animations
- **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile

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

   Navigate to `http://localhost:5173`

---

## Deploy to Vercel

### Option 1: Deploy with One Click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/svgenius-ai)

### Option 2: Deploy via CLI

1. **Install Vercel CLI**

   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**

   ```bash
   vercel login
   ```

3. **Deploy**

   ```bash
   vercel
   ```

4. **Add Environment Variable**

   After deployment, add your Gemini API key:
   - Go to your Vercel project dashboard
   - Navigate to **Settings** → **Environment Variables**
   - Add: `VITE_API_KEY` = `your_gemini_api_key_here`
   - Redeploy (or it will auto-deploy on next push)

### Option 3: Deploy via GitHub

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
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **AI Model**: Google Gemini 3 Flash Preview
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

---

## Usage

1. **Describe Your Icon**

   Enter a detailed description of the icon you want (e.g., "A futuristic rocket ship launching into space")

2. **Customize Settings**
   - **Style**: Regular, Solid, Light, or Duotone
   - **Size**: 16px to 512px
   - **Color**: Any hex color code

3. **Generate**

   Click the "Generate Icon" button and wait a few seconds

4. **Export**
   - **Download**: Save as .svg file
   - **Copy**: Copy the SVG code to clipboard

---

## 🔧 Configuration

### Rate Limiting

The app includes client-side rate limiting (10 requests/day by default). To change this:

**File**: `services/rateLimitService.ts`

```typescript
export const DAILY_LIMIT = 10; // Change this number
```

### Gemini Model

To use a different Gemini model:

**File**: `services/geminiService.ts`

```typescript
const model = "gemini-3-flash-preview"; // Change model here
```

---

## Project Structure

```
svgenius-ai/
├── components/          # React components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Sidebar.tsx
│   ├── IconCard.tsx
│   ├── LandingSections.tsx
│   └── Footer.tsx
├── services/           # API and utility services
│   ├── geminiService.ts
│   └── rateLimitService.ts
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main app component
├── index.tsx           # App entry point
├── index.css           # Global styles
├── tailwind.config.js  # Tailwind configuration
└── vite.config.ts      # Vite configuration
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

---

## Troubleshooting

### Icons not generating?

- Check your Gemini API key is valid
- Ensure `VITE_API_KEY` is set in `.env.local`
- Verify you haven't exceeded the rate limit
- Check browser console for errors

### Rate limit not working?

Rate limiting uses `localStorage`. Users can bypass by:

- Clearing browser data
- Using incognito mode
- Different browsers

For production, implement server-side rate limiting with a backend.

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Acknowledgments

- **Google Gemini** - For the powerful AI model
- **Lucide** - For the beautiful icon set
- **Tailwind CSS** - For the utility-first CSS framework
- **Vercel** - For seamless deployment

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

Made by Tuan Nguyen
