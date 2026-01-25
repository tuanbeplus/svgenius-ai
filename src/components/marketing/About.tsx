import React from 'react';
import { ShieldCheck, Info, Heart, Wand2, Star, Sparkles, Command, Box, Code, Palette, Layers, Activity } from 'lucide-react';
import SectionDecoration from '../ui/SectionDecoration';

const About: React.FC = () => {
  const leftIcons = [
    { Icon: Info, size: 28, top: '25%', left: '12%', delay: '0.8s', color: 'text-blue-500' },
    { Icon: Star, size: 22, top: '70%', left: '8%', delay: '2.5s', color: 'text-yellow-500' },
    { Icon: Command, size: 24, top: '10%', left: '18%', delay: '4s', color: 'text-purple-400' },
    { Icon: Box, size: 20, top: '50%', left: '5%', delay: '1.2s', color: 'text-slate-500' },
    { Icon: Code, size: 26, top: '85%', left: '20%', delay: '3.5s', color: 'text-blue-400' },
    { Icon: Sparkles, size: 18, top: '40%', left: '10%', delay: '0.2s', color: 'text-blue-300' },
  ];

  const rightIcons = [
    { Icon: Heart, size: 26, top: '20%', right: '15%', delay: '1.2s', color: 'text-pink-500' },
    { Icon: Wand2, size: 30, top: '65%', right: '10%', delay: '3.5s', color: 'text-indigo-400' },
    { Icon: Sparkles, size: 22, top: '10%', right: '8%', delay: '2s', color: 'text-yellow-400' },
    { Icon: Palette, size: 28, top: '45%', right: '18%', delay: '1.5s', color: 'text-blue-500' },
    { Icon: Layers, size: 20, top: '80%', right: '12%', delay: '0.5s', color: 'text-emerald-500' },
    { Icon: Activity, size: 24, top: '35%', right: '22%', delay: '2.8s', color: 'text-orange-400' },
  ];
  return (
    <section id="about" className="py-14 md:py-20 border-b border-slate-800 bg-slate-900/20 relative overflow-hidden">
      <div className="absolute inset-0 md:bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>
      <SectionDecoration leftIcons={leftIcons} rightIcons={rightIcons} opacity="opacity-15" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center justify-center p-3 bg-slate-900 rounded-full mb-6 border border-slate-800">
           <ShieldCheck className="w-10 h-10 text-emerald-400" />
        </div>
        <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">About the Project</h2>
        <p className="text-lg text-slate-300 leading-relaxed mb-8">
          SVGenius was born from a simple frustration: finding consistent, high-quality icons for niche topics is hard. 
          Traditional icon sets are great, but they often lack that <i>one specific item</i> you need for your app.
        </p>
        <p className="text-slate-400">
          We leverage the latest Gemini 3 Pro model to understand context and artistic style, bridging the gap between imagination and implementation.
          This tool is free to use and designed to help developers and designers iterate faster.
        </p>
      </div>
    </section>
  );
};

export default About;
