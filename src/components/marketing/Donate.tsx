import React, { useState } from 'react';
import { Heart, QrCode, CreditCard, X, Star, Sparkles, Coffee, Gift, Smile, HandHeart } from 'lucide-react';
import SectionDecoration from '../ui/SectionDecoration';

const Donate: React.FC = () => {
  const [showMomoQr, setShowMomoQr] = useState(false);

  const leftIcons = [
    { Icon: Coffee, size: 28, top: '15%', left: '12%', delay: '0s', color: 'text-orange-500' },
    { Icon: Heart, size: 22, top: '45%', left: '8%', delay: '1.5s', color: 'text-pink-500' },
    { Icon: Star, size: 26, top: '75%', left: '15%', delay: '3s', color: 'text-yellow-400' },
    { Icon: Sparkles, size: 20, top: '10%', left: '20%', delay: '0.5s', color: 'text-blue-400' },
    { Icon: Gift, size: 24, top: '35%', left: '4%', delay: '2s', color: 'text-purple-400' },
    { Icon: Smile, size: 22, top: '65%', left: '22%', delay: '4s', color: 'text-emerald-400' },
  ];

  const rightIcons = [
    { Icon: Gift, size: 30, top: '20%', right: '10%', delay: '0.8s', color: 'text-purple-400' },
    { Icon: Sparkles, size: 24, top: '50%', right: '15%', delay: '2.5s', color: 'text-blue-400' },
    { Icon: Heart, size: 28, top: '80%', right: '8%', delay: '1.2s', color: 'text-pink-500' },
    { Icon: Coffee, size: 22, top: '10%', right: '18%', delay: '3.5s', color: 'text-orange-500' },
    { Icon: Star, size: 26, top: '40%', right: '5%', delay: '1.8s', color: 'text-yellow-400' },
    { Icon: HandHeart, size: 24, top: '70%', right: '12%', delay: '5s', color: 'text-indigo-400' },
  ];

  return (
    <>
      <section id="donate" className="py-14 md:py-20 relative overflow-hidden">
        <SectionDecoration leftIcons={leftIcons} rightIcons={rightIcons} opacity="opacity-15" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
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
                <img 
                  src="/bank-qr.jpg" 
                  alt="Scan this QR code with your bank app" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/bank-qr.jpg'; 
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
    </>
  );
};

export default Donate;
