import React, { useState, useEffect, useRef } from 'react';
import { Zap, Code2, Sliders, Activity } from 'lucide-react';

const Features: React.FC = () => {
  const [isCardsVisible, setIsCardsVisible] = useState(false);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsCardsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (cardsRef.current) {
      observer.observe(cardsRef.current);
    }

    return () => {
      if (cardsRef.current) {
        observer.unobserve(cardsRef.current);
      }
    };
  }, []);

  return (
    <section id="features" className="py-14 md:py-20 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">Why use SVGenius?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We combine advanced AI models with precision vector tuning to give you static and animated assets that are ready for production use immediately.
          </p>
        </div>
        
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className={`p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-pink-500/30 transition-colors ${isCardsVisible ? 'animate-flip-in' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
            <div className="w-12 h-12 bg-pink-900/20 rounded-lg flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-pink-400 animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Animated SVGs</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Bring your interface to life. Generate icons with built-in CSS or SMIL animations for loading states and interactions.
            </p>
          </div>
          <div className={`p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-blue-500/30 transition-colors ${isCardsVisible ? 'animate-flip-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="w-12 h-12 bg-blue-900/20 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Lightning Fast</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Stop searching through endless stock libraries. Describe exactly what you need and get a unique result in seconds.
            </p>
          </div>
          
          <div className={`p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-purple-500/30 transition-colors ${isCardsVisible ? 'animate-flip-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            <div className="w-12 h-12 bg-purple-900/20 rounded-lg flex items-center justify-center mb-4">
              <Code2 className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Clean SVG Code</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our model is trained to output semantic, optimized SVG XML that you can copy-paste directly into your React, Vue, or HTML projects.
            </p>
          </div>
          
          <div className={`p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-indigo-500/30 transition-colors ${isCardsVisible ? 'animate-flip-in' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            <div className="w-12 h-12 bg-indigo-900/20 rounded-lg flex items-center justify-center mb-4">
              <Sliders className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Fully Customizable</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Need a specific brand color? A solid or outline style? Adjust the settings to match your design system perfectly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
