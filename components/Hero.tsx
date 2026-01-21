import React from 'react';
import { Palette } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="w-full relative overflow-hidden bg-slate-950 border-b border-slate-800">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10 text-center animate-slide-up-fade" style={{ animationDelay: '0.8s' }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-sm font-medium mb-6">
                <Palette className="w-3 h-3 text-blue-400" />
                <span>Built for Developers & Designers</span>
            </div>
            
            <h1 className="!leading-[1.2] text-4xl lg:text-7xl font-bold tracking-tight text-white mb-6">
                Design Icons at the <br className="hidden md:block" />
                <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 text-transparent bg-clip-text">Speed of Thought</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-400 leading-relaxed">
                Generate professional, production-ready SVG icons—including animated ones—instantly. 
                Just describe what you need, customize the style, and let AI handle the pixels.
            </p>
        </div>
    </div>
  );
};

export default Hero;