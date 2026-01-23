import React from 'react';
import { ShieldCheck } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-14 md:py-20 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">Pricing</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Start for free, upgrade for power. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div className="p-8 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors flex flex-col">
            <div className="mb-4">
              <span className="text-sm font-medium text-blue-400 bg-blue-400/10 px-3 py-1 rounded-full border border-blue-400/20">Free</span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">$0 <span className="text-lg text-slate-500 font-normal">/ month</span></h3>
            <p className="text-slate-400 mb-6">Perfect for hobbyists and trying it out.</p>
            
            <div className="space-y-4 mb-8 flex-1">
              {[
                "20 generations per day",
                "Standard availability",
                "Public generation queue",
                "Community support"
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-slate-300">
                  <ShieldCheck className="w-5 h-5 text-blue-500/70" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <button className="w-full py-3 px-4 bg-slate-800 text-white rounded-xl font-medium border border-slate-700 cursor-default opacity-80">
              Current Plan
            </button>
          </div>

          {/* Pro Plan */}
          <div className="p-8 bg-gradient-to-b from-slate-900 to-slate-900/50 rounded-2xl border border-indigo-500/30 hover:border-indigo-500/50 transition-colors flex flex-col relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16 group-hover:bg-indigo-500/20 transition-colors"></div>
            
            <div className="mb-4">
              <span className="text-sm font-medium text-indigo-400 bg-indigo-400/10 px-3 py-1 rounded-full border border-indigo-400/20">Pro</span>
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">$X <span className="text-lg text-slate-500 font-normal">/ month</span></h3>
            <p className="text-indigo-200/70 mb-6">For power users and professionals.</p>
            
            <div className="space-y-4 mb-8 flex-1">
              {[
                "Unlimited generations",
                "Fast generation mode",
                "Private history",
                "Priority support",
                "Commercial license"
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3 text-slate-200">
                  <ShieldCheck className="w-5 h-5 text-indigo-400" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <button className="w-full py-3 px-4 bg-indigo-700 hover:bg-indigo-600 text-white rounded-xl font-medium shadow-lg shadow-indigo-900/20 transition-all flex items-center justify-center gap-2">
              Coming Soon...
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
