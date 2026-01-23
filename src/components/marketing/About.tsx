import React from 'react';
import { ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-14 md:py-20 border-b border-slate-800 bg-slate-900/20 relative overflow-hidden">
      <div className="absolute inset-0 md:bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>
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
