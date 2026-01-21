import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import IconCard from './components/IconCard';
import LandingSections from './components/LandingSections';
import { IconSettings, IconStyle, GeneratedIcon } from './types';
import { generateIcons } from './services/geminiService';
import { checkRateLimit, incrementUsage, getRemainingRequests, getTimeUntilReset, DAILY_LIMIT } from './services/rateLimitService';
import { Layers } from 'lucide-react';
import Lenis from 'lenis';

const App: React.FC = () => {
  const [settings, setSettings] = useState<IconSettings>({
    prompt: '',
    style: IconStyle.REGULAR,
    size: 48,
    color: '#FFFFFF', 
  });

  const [results, setResults] = useState<GeneratedIcon[]>(() => {
    // Load saved results from localStorage on init
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('svgenius_last_result');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  
  const [favorites, setFavorites] = useState<GeneratedIcon[]>(() => {
    // Load favorites from localStorage
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('svgenius_favorites');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remainingRequests, setRemainingRequests] = useState(DAILY_LIMIT);

  // Update remaining requests on component mount
  useEffect(() => {
    setRemainingRequests(getRemainingRequests());

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Save results to localStorage whenever they change
  useEffect(() => {
    if (results.length > 0) {
      localStorage.setItem('svgenius_last_result', JSON.stringify(results));
    }
  }, [results]);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('svgenius_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleUpdateIcon = (id: string, newSvgContent: string) => {
    setResults(prevResults => prevResults.map(icon => 
      icon.id === id ? { ...icon, svgContent: newSvgContent } : icon
    ));
  };

  const handleToggleFavorite = (icon: GeneratedIcon) => {
    setFavorites(prev => {
      const exists = prev.some(fav => fav.svgContent === icon.svgContent);
      if (exists) {
        return prev.filter(fav => fav.svgContent !== icon.svgContent);
      } else {
        // Create a unique favorite entry
        return [...prev, { ...icon, id: `${icon.id}-fav-${Date.now()}` }];
      }
    });
  };

  const handleGenerate = async () => {
    if (!settings.prompt.trim()) return;

    // Check rate limit before proceeding
    const { allowed, remaining } = checkRateLimit();
    if (!allowed) {
      const resetTime = getTimeUntilReset();
      setError(`Daily limit reached (${DAILY_LIMIT}/${DAILY_LIMIT}). Your limit will reset in ${resetTime}.`);
      return;
    }

    setIsGenerating(true);
    setError(null);
    setResults([]); 

    try {
      const icons = await generateIcons(settings);
      // Add IDs for React keys
      const iconsWithIds = icons.map((icon, index) => ({
        ...icon,
        id: `${Date.now()}-${index}`
      }));
      setResults(iconsWithIds);
      
      // Increment usage after successful generation
      incrementUsage();
      setRemainingRequests(getRemainingRequests());
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate icons. Please check your API key or try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col font-sans selection:bg-blue-500/30">
      <Header />
      <Hero />
      
      {/* Generator Section */}
      <section id="generate" className="w-full bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-8 p-4 sm:p-6 lg:p-8">
            {/* Left Sidebar */}
            <div className="w-full lg:w-80 flex-shrink-0">
                <Sidebar 
                  settings={settings}
                  setSettings={setSettings}
                  onGenerate={handleGenerate}
                  isGenerating={isGenerating}
                />
            </div>

            {/* Right Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Layers className="w-6 h-6 text-indigo-500" />
                    Result
                </h2>
                <div className="flex items-center gap-2">
                  {/* Rate Limit Counter */}
                  <span className="text-xs font-medium px-3 py-1 rounded-full border bg-slate-900 text-slate-400 border-slate-800">
                    Free request used {DAILY_LIMIT - remainingRequests}/{DAILY_LIMIT}
                  </span>
                  {results.length > 0 && (
                    <span className="text-xs font-medium px-3 py-1 bg-slate-900 rounded-full text-slate-500 border border-slate-800">
                      Best Match
                    </span>
                  )}
                </div>
            </div>

            {error && (
                <div className="w-full p-4 mb-6 bg-red-900/20 border border-red-900/50 rounded-lg text-red-200 text-sm flex items-center gap-3">
                <span className="text-red-500 text-xl">!</span>
                {error}
                </div>
            )}

            {/* Initial State */}
            {!isGenerating && results.length === 0 && !error && (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-900/20 min-h-[400px]">
                <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-blue-900/10">
                    <Layers className="w-10 h-10 text-slate-700" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Ready to Create?</h3>
                <p className="text-slate-500 max-w-md">
                    Configure your settings on the left and click "Generate" to see your custom AI-crafted SVG icon.
                </p>
                </div>
            )}

            {/* Loading Skeleton */}
            {isGenerating && (
              <div className="bg-slate-900 rounded-xl border border-slate-800 p-8 flex flex-col gap-4 animate-pulse h-[500px]">
                  <div className="flex-1 bg-slate-800/50 rounded-lg w-full"></div>
                  <div className="h-6 bg-slate-800/50 rounded w-1/4"></div>
                  <div className="h-32 bg-slate-800/50 rounded w-full"></div>
              </div>
            )}

            {/* Results List */}
            {!isGenerating && results.length > 0 && (
              <div className="flex flex-col gap-6">
              {results.map((icon) => (
                  <IconCard 
                    key={icon.id} 
                    icon={icon} 
                    onUpdate={(newContent) => handleUpdateIcon(icon.id, newContent)}
                    isFavorite={favorites.some(fav => fav.svgContent === icon.svgContent)}
                    onToggleFavorite={() => handleToggleFavorite(icon)}
                  />
              ))}
              </div>
            )}
            </div>
        </div>
      </section>

      {/* Landing Page Sections (Features, About, Donate) */}
      <LandingSections />

      <Footer />
    </div>
  );
};

export default App;