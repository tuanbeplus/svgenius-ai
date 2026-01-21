import React, { useState, useEffect, useRef } from 'react';
import { Zap, Code2, Sliders, Heart, Coffee, ShieldCheck, X, QrCode, CreditCard } from 'lucide-react';

const LandingSections: React.FC = () => {
  const [showMomoQr, setShowMomoQr] = useState(false);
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
      { threshold: 0.3 } // Trigger when 30% of the element is visible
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
    <div className="w-full bg-slate-950">
      
      {/* Features Section */}
      <section id="features" className="py-14 md:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">Why use SVGenius?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We combine advanced AI models with precision vector tuning to give you assets that are ready for production use immediately.
            </p>
          </div>
          
          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-blue-500/30 transition-colors ${isCardsVisible ? 'animate-flip-in' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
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
            
            <div className={`p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-indigo-500/30 transition-colors ${isCardsVisible ? 'animate-flip-in' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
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

      {/* About Section */}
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
            We leverage the latest Gemini 3 Flash model to understand context and artistic style, bridging the gap between imagination and implementation.
            This tool is free to use and designed to help developers and designers iterate faster.
          </p>
        </div>
      </section>

      {/* Donate Section */}
      <section id="donate" className="py-14 md:py-20 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-10 rounded-3xl shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
            
            <div className="relative z-10">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Heart className="w-10 h-10 text-pink-500 fill-pink-500/20" />
                </div>
                
                <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">Support the Creator</h2>
                <p className="text-slate-400 mb-8 max-w-lg mx-auto">
                    If this tool saved you time or helped you build something amazing, consider supporting the server costs and future development.
                </p>
                <h3 className="text-xl font-500 text-white mb-6">Buy me a coffee &#9749;</h3>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    onClick={() => setShowMomoQr(true)}
                    className="inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-xl transition-all hover:shadow-lg hover:shadow-purple-900/20 transform"
                  >
                      <QrCode className="w-5 h-5" />
                      <span>Donate via QR</span>
                  </button>
                  
                  <a 
                    href="https://www.paypal.com/paypalme/TuanDev/5" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#0070BA] hover:bg-[#005ea6] text-white font-bold py-3 px-8 rounded-xl transition-all hover:shadow-lg hover:shadow-blue-900/20 transform"
                  >
                      <CreditCard className="w-5 h-5" />
                      <span>Donate via PayPal</span>
                  </a>
                </div>
            </div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* Momo QR Modal */}
      {showMomoQr && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full relative overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="bg-purple-600 p-4 flex items-center justify-between">
              <span className="text-white font-bold text-lg">Bank Donation</span>
              <button 
                onClick={() => setShowMomoQr(false)}
                className="p-1 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Body */}
            <div className="p-6 flex flex-col items-center gap-4 bg-white">
              <div className="w-full aspect-square bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden border-2 border-[#A50064]/20">
                {/* 
                  NOTE: Ensure the image file is named 'momo-qr.jpg' and placed in your public/root folder. 
                  If you use a different format (png), update the src below.
                */}
                <img 
                  src="./public/bank-qr.jpg" 
                  alt="Scan this QR code with your bank app" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = './public/bank-qr.jpg'; 
                    (e.target as HTMLImageElement).classList.add('p-8');
                  }}
                />
              </div>
              <p className="text-slate-600 text-sm text-center font-medium">
                Scan QR code with your Bank App to support
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default LandingSections;