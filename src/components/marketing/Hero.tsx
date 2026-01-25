import React from 'react';
import { Palette, Sparkles, Zap, Heart, Shield, Star, Cloud, Settings, Rocket, Activity, Box, Camera, Code, Cpu, Command, Layers, Wand2 } from 'lucide-react';

const Hero: React.FC = () => {
  const leftIcons = [
    { Icon: Rocket, size: 40, top: '14%', left: '8%', delay: '0s', color: 'text-blue-500' },
    { Icon: Activity, size: 36, top: '40%', left: '4%', delay: '2s', color: 'text-slate-500' },
    { Icon: Zap, size: 44, top: '65%', left: '10%', delay: '1s', color: 'text-yellow-500' },
    { Icon: Box, size: 42, top: '22%', left: '15%', delay: '3.5s', color: 'text-indigo-500' },
    { Icon: Code, size: 38, top: '50%', left: '18%', delay: '1.5s', color: 'text-blue-400' },
    { Icon: Cpu, size: 36, top: '85%', left: '6%', delay: '4s', color: 'text-slate-400' },
    { Icon: Camera, size: 32, top: '5%', left: '22%', delay: '0.8s', color: 'text-slate-600' },
    { Icon: Command, size: 38, top: '42%', left: '12%', delay: '2.5s', color: 'text-purple-400' },
    { Icon: Shield, size: 40, top: '75%', left: '20%', delay: '5s', color: 'text-emerald-500' },
    { Icon: Cloud, size: 42, top: '28%', left: '5%', delay: '1.2s', color: 'text-blue-300' },
  ];

  const rightIcons = [
    { Icon: Heart, size: 40, top: '15%', right: '8%', delay: '0.5s', color: 'text-pink-500' },
    { Icon: Sparkles, size: 36, top: '45%', right: '12%', delay: '2.5s', color: 'text-blue-400' },
    { Icon: Star, size: 36, top: '75%', right: '6%', delay: '1.2s', color: 'text-yellow-400' },
    { Icon: Command, size: 38, top: '32%', right: '18%', delay: '3.5s', color: 'text-purple-500' },
    { Icon: Layers, size: 34, top: '60%', right: '20%', delay: '1.8s', color: 'text-emerald-500' },
    { Icon: Settings, size: 32, top: '85%', right: '16%', delay: '4.5s', color: 'text-slate-500' },
    { Icon: Wand2, size: 36, top: '5%', right: '15%', delay: '0.2s', color: 'text-indigo-400' },
    { Icon: Palette, size: 32, top: '40%', right: '5%', delay: '2.8s', color: 'text-blue-500' },
    { Icon: Box, size: 32, top: '70%', right: '12%', delay: '5.5s', color: 'text-slate-400' },
    { Icon: Activity, size: 42, top: '20%', right: '22%', delay: '1.5s', color: 'text-orange-400' },
  ];

  return (
    <div className="w-full relative overflow-hidden bg-slate-950 border-b border-slate-800 lg:min-h-[500px] flex items-center">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>
        
        {/* Decorative Icons - Left */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
          {leftIcons.map((item, idx) => (
            <div 
              key={`left-${idx}`}
              className={`absolute animate-float opacity-20 hover:opacity-100 transition-opacity duration-1000 ${item.color}`}
              style={{ 
                top: item.top, 
                left: item.left, 
                animationDelay: item.delay,
                filter: 'blur(0.5px)' 
              }}
            >
              <item.Icon size={item.size} />
            </div>
          ))}
        </div>

        {/* Decorative Icons - Right */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block">
          {rightIcons.map((item, idx) => (
            <div 
              key={`right-${idx}`}
              className={`absolute animate-float opacity-20 hover:opacity-100 transition-opacity duration-1000 ${item.color}`}
              style={{ 
                top: item.top, 
                right: item.right, 
                animationDelay: item.delay,
                filter: 'blur(0.5px)' 
              }}
            >
              <item.Icon size={item.size} />
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10 text-center animate-slide-up-fade" style={{ animationDelay: '0.2s' }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-sm font-medium mb-6">
                <Palette className="w-3 h-3 text-blue-400" />
                <span>Built for Developers & Designers</span>
            </div>
            
            <h1 className="!leading-[1.2] text-4xl lg:text-5xl xl:text-7xl font-bold tracking-tight text-white mb-6">
                Design Icons at the <br className="hidden md:block" />
                <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 text-transparent bg-clip-text">Speed of Thought</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-base md:text-lg text-slate-400 leading-relaxed">
                Generate professional, production-ready SVG icons—including animated ones—instantly. 
                Just describe what you need, customize the style, and let AI handle the pixels.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#generate" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3.5 px-8 rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-[0.98]"
              >
                <span>Start Generating</span>
                <Sparkles size={18} />
              </a>
               <a 
                href="#showcase" 
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3.5 px-8 rounded-xl border border-slate-800 transition-all"
              >
                Explore Showcase
              </a>
            </div>
        </div>
    </div>
  );
};

export default Hero;