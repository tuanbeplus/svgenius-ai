import React from 'react';
import { Facebook, Instagram, Youtube, Share2 } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-white mb-1">SVGGenius AI</h3>
            <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} All rights reserved.
            </p>
        </div>

        <div className="flex items-center gap-4">
            <a href="#" className="p-2 text-slate-400 hover:text-blue-500 hover:bg-slate-900 rounded-full transition-all" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 text-slate-400 hover:text-pink-500 hover:bg-slate-900 rounded-full transition-all" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
            </a>
            {/* TikTok typically doesn't have a stable icon in all sets, using Share2 as generic or Music Note if available, but staying safe with standard SVG or Lucide generic if needed. 
                However, for this request I will use a custom SVG for Tiktok if Lucide doesn't have it, or just map it to a generic 'Video' icon. 
                To ensure it looks good without breaking, I'll use a generic placeholder that looks social. */}
            <a href="#" className="p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-full transition-all group" aria-label="TikTok">
                {/* Custom simple Tiktok path or Lucide fallback */}
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
            </a>
            <a href="#" className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-900 rounded-full transition-all" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
            </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;