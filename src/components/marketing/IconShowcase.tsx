import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight, Wand2, Sparkles, Zap, Heart, Shield, Star, Cloud, Settings, Rocket, Hand, Activity, Image, Music, Video, Palette } from 'lucide-react';
import SectionDecoration from '../ui/SectionDecoration';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const SHOWCASE_ICONS = [
  {
    name: "Animated Rocket",
    svg: (id: string) => `<svg id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-blue-400">
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
            <path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-3 5-3" />
            <path d="M12 15v5s3.03-.55 5-2c2.2-1.62 3-5 3-5" />
            <style>
              @keyframes rocket-pulse-${id} {
                0%, 100% { transform: translateY(0) rotate(0deg); }
                50% { transform: translateY(-4px) rotate(2deg); }
              }
              #${id} { animation: rocket-pulse-${id} 2s infinite ease-in-out; }
            </style>
          </svg>`
  },
  {
    name: "Spinning Gear",
    svg: (id: string) => `<svg id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-slate-400">
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
            <style>
              @keyframes spin-${id} { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
              #${id} { transform-origin: center; animation: spin-${id} 4s linear infinite; }
            </style>
          </svg>`
  },
  {
    name: "Pulse Heart",
    svg: (id: string) => `<svg id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-pink-500">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            <style>
              @keyframes heart-beat-${id} {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.15); }
              }
              #${id} { transform-origin: center; animation: heart-beat-${id} 1.2s infinite cubic-bezier(0.215, 0.61, 0.355, 1); }
            </style>
          </svg>`
  },
  {
    name: "Charging Zap",
    svg: (id: string) => `<svg id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-yellow-400">
            <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
            <style>
              @keyframes zap-flash-${id} {
                0%, 100% { opacity: 1; filter: drop-shadow(0 0 0px #facc15); }
                50% { opacity: 0.8; filter: drop-shadow(0 0 8px #facc15); }
              }
              #${id} { animation: zap-flash-${id} 1.5s infinite; }
            </style>
          </svg>`
  },
  {
    name: "Bouncing Star",
    svg: (id: string) => `<svg id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-indigo-400">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            <style>
              @keyframes star-bounce-${id} {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-6px); }
              }
              #${id} { animation: star-bounce-${id} 1s infinite ease-in-out; }
            </style>
          </svg>`
  },
  {
    name: "Static Diamond",
    svg: (id: string) => `<svg id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-cyan-400">
            <path d="M2.7 10.3 12 21l9.3-10.7" />
            <path d="m12 3-9.3 7.3h18.6L12 3Z" />
            <path d="m7.5 10.3 4.5 9.7 4.5-9.7" />
            <path d="m7.5 10.3 4.5-7.3 4.5 7.3" />
          </svg>`
  },
  {
    name: "Static Shield",
    svg: (id: string) => `<svg id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-emerald-400">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
          </svg>`
  },
  {
    name: "Floating Cloud",
    svg: (id: string) => `<svg id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-slate-300">
            <path d="M17.5 19c3.037 0 5.5-2.463 5.5-5.5 0-2.91-2.26-5.289-5.118-5.485C17.433 4.39 14.508 2 11 2 7.426 2 4.47 4.49 4.053 7.78 1.745 8.52 0 10.725 0 13.3c0 3.148 2.552 5.7 5.7 5.7H17.5Z" />
            <style>
              @keyframes cloud-float-${id} {
                0%, 100% { transform: translateX(0); }
                50% { transform: translateX(5px); }
              }
              #${id} { animation: cloud-float-${id} 3s infinite ease-in-out; }
            </style>
          </svg>`
  },
  {
    name: "Settings Gear",
    svg: (id: string) => `<svg id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-slate-500">
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </svg>`
  },
  {
    name: "Activity Graph",
    svg: (id: string) => `<svg id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-12 h-12 text-orange-400">
            <path id="${id}-path" d="M22 12h-4l-3 9L9 3l-3 9H2" />
            <style>
              @keyframes activity-move-${id} {
                0% { stroke-dashoffset: 60; }
                100% { stroke-dashoffset: 0; }
              }
              #${id}-path { stroke-dasharray: 60; animation: activity-move-${id} 2s infinite linear; }
            </style>
          </svg>`
  }
];

const IconShowcase: React.FC = () => {
  return (
    <section id="showcase" className="py-12 lg:py-20 bg-slate-950 border-b border-slate-800 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 lg:mb-16 space-y-4">
          <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
            See what SVGenius can do
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-md">
            From minimalist geometric icons to complex animated production assets. 
            Describe it, and it's yours in seconds.
          </p>
        </div>

        <div className="relative group px-12">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            autoplay={{ 
              delay: 3000, 
              disableOnInteraction: false,
              pauseOnMouseEnter: true 
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="pb-12"
          >
            {SHOWCASE_ICONS.map((icon, index) => {
              const uniqueId = `showcase-icon-${index}`;
              return (
                <SwiperSlide key={index}>
                  <div className="h-64 bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 p-8 flex flex-col items-center justify-center gap-6 hover:border-slate-700 transition-all duration-300 group/card">
                    <div 
                      className="w-24 h-24 flex items-center justify-center transform group-hover/card:scale-110 transition-transform duration-500"
                      dangerouslySetInnerHTML={{ __html: icon.svg(uniqueId) }}
                    />
                    <span className="text-slate-400 font-medium text-sm border-t border-slate-800/50 pt-4 w-full text-center">
                      {icon.name}
                    </span>
                  </div>
                </SwiperSlide>
              );
            })}

            {/* CTA Slide */}
            <SwiperSlide>
              <div className="h-64 bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl border border-blue-500/30 p-8 flex flex-col items-center justify-center gap-6 text-center hover:border-blue-500/50 transition-all duration-300">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">
                  <Wand2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-white font-bold">Your turn?</h3>
                  <p className="text-slate-400 text-xs px-4">Generate your own custom library today.</p>
                </div>
                <a 
                  href="#generate" 
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold py-2 px-6 rounded-lg transition-colors"
                >
                  Generate Now
                </a>
              </div>
            </SwiperSlide>
          </Swiper>

          {/* Navigation Buttons */}
          <button className="cursor-pointer swiper-button-prev-custom absolute left-[-10px] top-[calc(50%-24px)] -translate-y-1/2 z-10 w-10 h-10 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all shadow-2xl group/nav">
            <ChevronLeft className="w-6 h-6 transition-transform" />
          </button>
          <button className="cursor-pointer swiper-button-next-custom absolute right-[-10px] top-[calc(50%-24px)] -translate-y-1/2 z-10 w-10 h-10 bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all shadow-2xl group/nav">
            <ChevronRight className="w-6 h-6 transition-transform" />
          </button>
        </div>

        <div className="mt-4 lg:mt-8 text-center pb-2">
           <a 
              href="#generate" 
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-4 px-10 rounded-2xl shadow-lg shadow-blue-900/20 transition-all duration-300 active:scale-[0.98] group"
            >
              <span>Generate Your Icons</span>
              <ChevronRight className="w-6 h-6 transition-transform" />
            </a>
        </div>
      </div>
    </section>
  );
};

export default IconShowcase;
