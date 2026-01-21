import React from 'react';
import { Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="p-2 bg-slate-900 rounded-lg border border-slate-700 group-hover:border-blue-500/50 transition-colors">
            <Sparkles className="w-5 h-5 text-blue-400" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 text-transparent bg-clip-text">
            SVGenius AI
          </h1>
        </a>
        
        <nav className="hidden md:flex gap-8 text-md font-medium text-slate-400">
          <a href="#generate" className="hover:text-blue-400 transition-colors">Generate Icon</a>
          <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
          <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
          <a href="#donate" className="hover:text-blue-400 transition-colors">Donate</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;