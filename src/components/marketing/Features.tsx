import React, { useState, useEffect, useRef } from 'react';
import { Zap, Code2, Sliders, Activity, Cpu, Box, Command, Layers, Shield, MousePointer2, Smartphone, Terminal } from 'lucide-react';
import SectionDecoration from '../ui/SectionDecoration';

const Features: React.FC = () => {
  const [isCardsVisible, setIsCardsVisible] = useState(false);
  const cardsRef = useRef<HTMLDivElement>(null);

  const leftIcons = [
    { Icon: Code2, size: 28, top: '15%', left: '8%', delay: '0s', color: 'text-blue-500' },
    { Icon: Terminal, size: 22, top: '45%', left: '3%', delay: '1.5s', color: 'text-slate-500' },
    { Icon: Cpu, size: 32, top: '80%', left: '10%', delay: '3s', color: 'text-indigo-400' },
    { Icon: Box, size: 26, top: '5%', left: '15%', delay: '4s', color: 'text-slate-600' },
    { Icon: Shield, size: 24, top: '30%', left: '20%', delay: '2s', color: 'text-blue-400' },
    { Icon: Command, size: 20, top: '65%', left: '18%', delay: '5s', color: 'text-purple-500' },
  ];

  const rightIcons = [
    { Icon: MousePointer2, size: 24, top: '10%', right: '10%', delay: '0.5s', color: 'text-purple-500' },
    { Icon: Smartphone, size: 30, top: '40%', right: '5%', delay: '2.5s', color: 'text-blue-400' },
    { Icon: Layers, size: 22, top: '75%', right: '12%', delay: '1s', color: 'text-slate-400' },
    { Icon: Zap, size: 28, top: '25%', right: '18%', delay: '3.5s', color: 'text-yellow-500' },
    { Icon: Sliders, size: 20, top: '60%', right: '22%', delay: '1.2s', color: 'text-indigo-500' },
    { Icon: Activity, size: 26, top: '90%', right: '8%', delay: '4.5s', color: 'text-orange-400' },
  ];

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
    <section id="features" className="py-14 md:py-20 bg-slate-900/20 border-b border-slate-800 relative overflow-hidden">
      <SectionDecoration leftIcons={leftIcons} rightIcons={rightIcons} opacity="opacity-15" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 lg:mb-16">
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
